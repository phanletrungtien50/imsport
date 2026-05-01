// src/components/FilterSidebar.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES } from "../data/categories";
import { FiChevronDown, FiX } from "react-icons/fi";
import type { Brand } from "../types/brand";

export type FilterSidebarProps = {
  slug?: string | null;
  onNavigate: (slug: string) => void;

  /* SIZE */
  selectedSizes: string[];
  toggleSize: (s: string) => void;

  /* PRICE */
  minPrice: string;
  setMinPrice: React.Dispatch<React.SetStateAction<string>>;
  maxPrice: string;
  setMaxPrice: React.Dispatch<React.SetStateAction<string>>;

  /* BRAND ✅ */
  brands: Brand[];
  selectedBrands: string[];          // slug[]
  toggleBrand: (slug: string) => void;

  onApplyFilters: () => void;

  mobileOpen?: boolean;
  onCloseMobile?: () => void;
};

export default function FilterSidebar(props: FilterSidebarProps) {
  const {
    slug,
    onNavigate,

    selectedSizes,
    toggleSize,

    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,

    // ✅ BẮT BUỘC
    brands,
    selectedBrands,
    toggleBrand,

    onApplyFilters,
    mobileOpen = false,
    onCloseMobile,
  } = props;

  // --- category open state based on slug ---
  const [openParents, setOpenParents] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const initial: Record<string, boolean> = {};
    if (slug) {
      for (const c of CATEGORIES) {
        if (c.children && c.children.some((ch) => ch.slug === slug)) initial[c.slug] = true;
      }
    }
    setOpenParents(initial);
  }, [slug]);

  const toggleParent = (s: string) => setOpenParents((prev) => ({ ...prev, [s]: !prev[s] }));

  // collapse states for blocks
  const [catOpen, setCatOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);
  const [sizeOpen, setSizeOpen] = useState(true);
  const [brandOpen, setBrandOpen] = useState(true);

  // slider config
  const MIN = 0;
  const MAX = 20000000;
  const STEP = 10000;
  // increased gap to avoid overlapping thumbs; adjust if needed
  const MIN_GAP = STEP * 3;

  // refs for track + handles
  const trackRef = useRef<HTMLDivElement | null>(null);
  const minHandleRef = useRef<HTMLDivElement | null>(null);
  const maxHandleRef = useRef<HTMLDivElement | null>(null);

  // active handle for z-index and pointer logic
  const [activeHandle, setActiveHandle] = useState<"min" | "max" | null>(null);

  const currentMin = useMemo(() => {
    const n = Number(minPrice);
    if (Number.isFinite(n)) return Math.max(MIN, Math.min(MAX, Math.floor(n / STEP) * STEP));
    return MIN;
  }, [minPrice]);

  const currentMax = useMemo(() => {
    const n = Number(maxPrice);
    if (Number.isFinite(n)) return Math.max(MIN, Math.min(MAX, Math.ceil(n / STEP) * STEP));
    return MAX;
  }, [maxPrice]);

  const clampMin = (v: number) => Math.max(MIN, Math.min(v, Math.max(MIN, currentMax - MIN_GAP)));
  const clampMax = (v: number) => Math.min(MAX, Math.max(v, Math.min(MAX, currentMin + MIN_GAP)));

  // swap-on-cross behavior
  const handleRangeMin = (value: number) => {
    if (value > currentMax) {
      const prevMax = currentMax;
      setMinPrice(String(prevMax));
      setMaxPrice(String(value));
      setActiveHandle("max");
    } else {
      const newMin = clampMin(value);
      setMinPrice(String(newMin));
    }
  };

  const handleRangeMax = (value: number) => {
    if (value < currentMin) {
      const prevMin = currentMin;
      setMaxPrice(String(prevMin));
      setMinPrice(String(value));
      setActiveHandle("min");
    } else {
      const newMax = clampMax(value);
      setMaxPrice(String(newMax));
    }
  };

  // numeric inputs with crossing support
  const handleInputMin = (raw: string) => {
    const n = Number(raw);
    if (Number.isNaN(n)) {
      setMinPrice(String(MIN));
      return;
    }
    const v = Math.round(n / STEP) * STEP;
    if (v > currentMax) {
      setMinPrice(String(currentMax));
      setMaxPrice(String(v));
      setActiveHandle("max");
    } else {
      setMinPrice(String(clampMin(v)));
    }
  };

  const handleInputMax = (raw: string) => {
    const n = Number(raw);
    if (Number.isNaN(n)) {
      setMaxPrice(String(MAX));
      return;
    }
    const v = Math.round(n / STEP) * STEP;
    if (v < currentMin) {
      setMaxPrice(String(currentMin));
      setMinPrice(String(v));
      setActiveHandle("min");
    } else {
      setMaxPrice(String(clampMax(v)));
    }
  };

  const leftPct = ((currentMin - MIN) / (MAX - MIN)) * 100;
  const rightPct = 100 - ((currentMax - MIN) / (MAX - MIN)) * 100;
  const fmt = (v: number) => v.toLocaleString("vi-VN");

  const handlesClose = currentMax - currentMin <= MIN_GAP * 1.2;

  // helpers to convert clientX -> value
  const clientXToValue = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return MIN;
    const rect = track.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(1, x / rect.width));
    const raw = MIN + pct * (MAX - MIN);
    return Math.round(raw / STEP) * STEP;
  };

  // pointer drag handlers for custom handles
  const startDrag = (handle: "min" | "max", pointerId: number | undefined) => (startEv: PointerEvent) => {
    setActiveHandle(handle);
    const onMove = (ev: PointerEvent) => {
      const v = clientXToValue(ev.clientX);
      if (handle === "min") handleRangeMin(v);
      else handleRangeMax(v);
    };
    const onUp = (ev: PointerEvent) => {
      setActiveHandle(null);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  // attach pointerstart from React onPointerDown to call setPointerCapture and add window listeners
  const handlePointerDownOnHandle = (handle: "min" | "max") => (e: React.PointerEvent) => {
    const el = (handle === "min" ? minHandleRef.current : maxHandleRef.current);
    try {
      el?.setPointerCapture?.(e.pointerId);
    } catch { }

    setActiveHandle(handle);

    const onMove = (ev: PointerEvent) => {
      const v = clientXToValue(ev.clientX);
      if (handle === "min") handleRangeMin(v);
      else handleRangeMax(v);
    };
    const onUp = (ev: PointerEvent) => {
      try { el?.releasePointerCapture?.(e.pointerId); } catch { }
      setActiveHandle(null);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  // track click to move nearest handle
  const handleTrackPointerDown = (e: React.PointerEvent) => {
    const v = clientXToValue(e.clientX);
    const distToMin = Math.abs(v - currentMin);
    const distToMax = Math.abs(v - currentMax);
    if (distToMin <= distToMax) {
      handleRangeMin(v);
      setActiveHandle("min");
    } else {
      handleRangeMax(v);
      setActiveHandle("max");
    }
  };

  return (
    <>
      <style>{`
        .filter-range-track { height: 6px; }
        .filter-handle { width: 14px; height: 18px; border-radius: 3px; background:#fff; border:1px solid #111827; box-shadow:0 1px 2px rgba(0,0,0,0.08); }
        .filter-handle:hover { transform: scale(1.05); }
        .filter-number { width:100%; border:1px solid #e5e7eb; padding:10px 12px; border-radius:4px; box-sizing:border-box; font-size:14px }
      `}</style>

      <aside className="hidden lg:block w-72 bg-white rounded border p-6">
        {/* CATEGORIES */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold tracking-wide uppercase">
              Danh mục
            </h3>
            <button onClick={() => setCatOpen(!catOpen)}>
              <FiChevronDown
                className={`text-gray-500 transition ${catOpen ? "rotate-180" : ""
                  }`}
              />
            </button>
          </div>

          {catOpen && (
            <div className="space-y-2 text-sm">
              {CATEGORIES.map((cat) => {
                const hasChild = !!cat.children?.length;
                const open = openParents[cat.slug];
                const active =
                  slug === cat.slug ||
                  cat.children?.some((c) => c.slug === slug);

                return (
                  <div key={cat.slug}>
                    {/* parent */}
                    <button
                      onClick={() =>
                        hasChild ? toggleParent(cat.slug) : onNavigate(cat.slug)
                      }
                      className={`w-full flex items-center justify-between text-left py-1
                  ${active ? "font-semibold text-black" : "text-gray-700"}
                `}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-xs">
                          {hasChild ? (open ? "▾" : "▸") : "▸"}
                        </span>
                        {cat.label}
                      </span>
                    </button>

                    {/* children */}
                    {hasChild && open && (
                      <div className="ml-5 mt-1 space-y-1">
                        {cat.children!.map((ch) => (
                          <button
                            key={ch.slug}
                            onClick={() => onNavigate(ch.slug)}
                            className={`block text-left w-full py-1 text-sm
                        ${slug === ch.slug
                                ? "font-semibold text-black"
                                : "text-gray-600"
                              }
                      `}
                          >
                            {ch.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <hr className="my-4" />

        {/* PRICE */}
        <div className="pb-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-base font-bold tracking-wide">GIÁ</h4>
            <button
              type="button"
              onClick={() => setPriceOpen((v) => !v)}
              aria-expanded={priceOpen}
              className="p-1 ml-2 cursor-pointer"
            >
              <FiChevronDown className={`transition-transform duration-200 text-gray-400 ${priceOpen ? "rotate-180" : "rotate-0"}`} />
            </button>
          </div>

          {priceOpen && (
            <div className="mb-2">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                <div>{fmt(currentMin)} ₫</div>
                <div>{fmt(currentMax)} ₫</div>
              </div>

              {/* custom track + handles (desktop) */}
              <div
                ref={trackRef}
                className="relative h-8 my-3"
                onPointerDown={handleTrackPointerDown}
                role="presentation"
              >
                <div className="absolute left-0 right-0 top-3 h-1 bg-gray-300 rounded filter-range-track" />
                <div className="absolute top-3 h-1 bg-gray-900 rounded" style={{ left: `${leftPct}%`, right: `${rightPct}%` }} />

                {/* min handle */}
                <div
                  ref={minHandleRef}
                  role="slider"
                  aria-label="Giá tối thiểu"
                  tabIndex={0}
                  onPointerDown={handlePointerDownOnHandle("min")}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") handleRangeMin(Math.max(MIN, currentMin - STEP));
                    if (e.key === "ArrowRight") handleRangeMin(Math.min(MAX, currentMin + STEP));
                  }}
                  className="absolute top-0 h-8 flex items-center justify-center cursor-pointer"
                  style={{ left: `calc(${leftPct}% - 8px)`, zIndex: activeHandle === "min" ? 9999 : 10 }}
                >
                  <div className="filter-handle" />
                </div>

                {/* max handle */}
                <div
                  ref={maxHandleRef}
                  role="slider"
                  aria-label="Giá tối đa"
                  tabIndex={0}
                  onPointerDown={handlePointerDownOnHandle("max")}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") handleRangeMax(Math.max(MIN, currentMax - STEP));
                    if (e.key === "ArrowRight") handleRangeMax(Math.min(MAX, currentMax + STEP));
                  }}
                  className="absolute top-0 h-8 flex items-center justify-center cursor-pointer"
                  style={{ left: `calc(${100 - rightPct}% - 8px)`, zIndex: activeHandle === "max" ? 9999 : 11 }}
                >
                  <div className="filter-handle" />
                </div>
              </div>

              <div className="mb-2">
                <label className="text-xs text-gray-500">Từ</label>
                <input
                  type="number"
                  value={String(currentMin)}
                  onChange={(e) => handleInputMin(e.target.value)}
                  className="w-full border px-3 py-2 mb-2 rounded text-sm"
                  min={MIN}
                  max={MAX}
                />

                <label className="text-xs text-gray-500">Đến</label>
                <input
                  type="number"
                  value={String(currentMax)}
                  onChange={(e) => handleInputMax(e.target.value)}
                  className="w-full border px-3 py-2 rounded text-sm"
                  min={MIN}
                  max={MAX}
                />
              </div>

              <button
                onClick={onApplyFilters}
                className="w-full bg-white text-black py-3 text-sm font-semibold tracking-wide hover:bg-black hover:text-white cursor-pointer transition"
              >
                <span className="font-semibold">SEARCH</span>
              </button>
            </div>
          )}
        </div>

  <hr className="my-4" />

        {/* SIZES */}
        <div className="pb-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-base font-bold tracking-wide">KÍCH CỠ</h4>
            <button type="button" onClick={() => setSizeOpen((v) => !v)} aria-expanded={sizeOpen} className="p-1 ml-2 cursor-pointer">
              <FiChevronDown className={`transition-transform duration-200 text-gray-400 ${sizeOpen ? "rotate-180" : "rotate-0"}`} />
            </button>
          </div>

          {sizeOpen && (
            <div className="grid grid-cols-2 gap-3">
              {["95", "38", "38 2/3", "39 1/3", "40", "40 2/3", "40.5", "41"].map((s) => {
                const sel = selectedSizes.includes(s);
                return (
                  <button
                    key={s}
                    onClick={() => toggleSize(s)}
                    aria-pressed={sel}
                    title={s}
                    className={`py-3 border-2 rounded text-sm font-semibold transition-colors cursor-pointer ${sel ? "bg-purple-600 text-white border-black" : "bg-white text-gray-800 border-black hover:bg-purple-600 hover:text-white"}`}
                    style={{ boxShadow: "none" }}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          )}
        </div>

  <hr className="my-4" />

        {/* BRAND */}
        <div className="pb-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-base font-bold tracking-wide">THƯƠNG HIỆU</h4>
            <button type="button" onClick={() => setBrandOpen((v) => !v)} aria-expanded={brandOpen} className="p-1 ml-2 cursor-pointer">
              <FiChevronDown className={`transition-transform duration-200 text-gray-400 ${brandOpen ? "rotate-180" : "rotate-0"}`} />
            </button>
          </div>

          {brandOpen && (
            <div className="flex flex-col gap-3 text-sm">
              {brands.map((b) => {
                return (
                  <button
                    key={b.id}
                    onClick={() => toggleBrand(b.slug)}
                    aria-pressed={selectedBrands.includes(b.slug)}
                    className={`text-left px-2 py-2 transition-colors cursor-pointer
            ${selectedBrands.includes(b.slug)
                        ? "bg-purple-600 text-white"
                        : "text-gray-700 hover:text-purple-600"}
          `}
                  >
                    {b.name}
                  </button>
                );
              })}
            </div>
          )}

        </div>
      </aside>

      {/* MOBILE panel */}
      {mobileOpen && onCloseMobile && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={onCloseMobile} />
          <div className="absolute right-0 top-0 h-full w-72 bg-white p-4 z-60">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Bộ Lọc</h3>
              <button onClick={onCloseMobile} aria-label="Đóng"><FiX size={20} /></button>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold mb-2">GIÁ</h4>
                <button onClick={() => setPriceOpen((v) => !v)} className="p-1"><FiChevronDown className={`transition-transform duration-200 ${priceOpen ? "rotate-180 text-gray-400" : "rotate-0 text-gray-400"}`} /></button>
              </div>

              {priceOpen && (
                <>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                    <div>{fmt(currentMin)} ₫</div>
                    <div>{fmt(currentMax)} ₫</div>
                  </div>

                  {/* mobile: same custom track + handles */}
                  <div
                    ref={trackRef}
                    className="relative h-8 mb-3"
                    onPointerDown={handleTrackPointerDown}
                    role="presentation"
                  >
                    <div className="absolute left-0 right-0 top-3 h-1 bg-gray-300 rounded filter-range-track" />
                    <div className="absolute top-3 h-1 bg-gray-900 rounded" style={{ left: `${leftPct}%`, right: `${rightPct}%` }} />

                    <div
                      ref={minHandleRef}
                      role="slider"
                      aria-label="Giá tối thiểu"
                      tabIndex={0}
                      onPointerDown={handlePointerDownOnHandle("min")}
                      className="absolute top-0 h-8 flex items-center justify-center cursor-pointer"
                      style={{ left: `calc(${leftPct}% - 8px)`, zIndex: activeHandle === "min" ? 9999 : 10 }}
                    >
                      <div className="filter-handle" />
                    </div>

                    <div
                      ref={maxHandleRef}
                      role="slider"
                      aria-label="Giá tối đa"
                      tabIndex={0}
                      onPointerDown={handlePointerDownOnHandle("max")}
                      className="absolute top-0 h-8 flex items-center justify-center cursor-pointer"
                      style={{ left: `calc(${100 - rightPct}% - 8px)`, zIndex: activeHandle === "max" ? 9999 : 11 }}
                    >
                      <div className="filter-handle" />
                    </div>
                  </div>

                  <input type="number" className="w-full border px-3 py-2 mb-2 rounded text-sm" placeholder="min" value={String(currentMin)} onChange={(e) => handleInputMin(e.target.value)} />
                  <input type="number" className="w-full border px-3 py-2 rounded text-sm" placeholder="max" value={String(currentMax)} onChange={(e) => handleInputMax(e.target.value)} />

                  <button onClick={() => { onApplyFilters(); onCloseMobile && onCloseMobile(); }} className="w-full bg-white text-black py-3 mt-2 text-sm font-semibold tracking-wide hover:bg-black hover:text-white cursor-pointer transition">
                    <span className="font-semibold">SEARCH</span>
                  </button>
                </>
              )}
            </div>

            {/* sizes */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold mb-2">KÍCH CỠ</h4>
                <button onClick={() => setSizeOpen((v) => !v)} className="p-1"><FiChevronDown className={`transition-transform duration-200 ${sizeOpen ? "rotate-180 text-gray-400" : "rotate-0 text-gray-400"}`} /></button>
              </div>

              {sizeOpen && (
                <div className="grid grid-cols-2 gap-3">
                  {["95", "38", "38 2/3", "39 1/3", "40", "40 2/3", "40.5", "41"].map((s) => (
                    <button key={s} onClick={() => toggleSize(s)} aria-pressed={selectedSizes.includes(s)} className={`py-3 border-2 rounded text-sm font-semibold cursor-pointer ${selectedSizes.includes(s) ? "bg-purple-600 text-white border-black" : "bg-white text-gray-800 border-black hover:bg-purple-600 hover:text-white"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* brand */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold mb-2">THƯƠNG HIỆU</h4>
                <button onClick={() => setBrandOpen((v) => !v)} className="p-1"><FiChevronDown className={`transition-transform duration-200 ${brandOpen ? "rotate-180 text-gray-400" : "rotate-0 text-gray-400"}`} /></button>
              </div>

              {brandOpen && (
                <div className="flex flex-col gap-3 text-sm">
                  {brands.map((b) => {
                    const selected = selectedBrands.includes(b.slug);

                    return (
                      <button
                        key={b.id}
                        onClick={() => toggleBrand(b.slug)}
                        aria-pressed={selected}
                        className={`text-left px-2 py-2 transition-colors cursor-pointer
            ${selected
                            ? "bg-purple-600 text-white"
                            : "text-gray-700 hover:text-purple-600"}`}
                      >
                        {b.name}
                      </button>
                    );
                  })}
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </>
  );
}
