import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBrands } from "../api";
import type { Brand } from "../types/brand";

const VISIBLE = 6;
const ITEM_WIDTH = 140 + 40; // width + gap (px)
const AUTO_DELAY = 3000;
const ANIM_DURATION = 700;

export default function BrandBanner() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [transition, setTransition] = useState(true);

  const navigate = useNavigate();

  /* ================= FETCH ================= */
  useEffect(() => {
    getBrands().then(setBrands).catch(() => setBrands([]));
  }, []);

  /* ================= DUPLICATE ================= */
  const loopBrands = useMemo(() => {
    return brands.length ? [...brands, ...brands] : [];
  }, [brands]);

  /* ================= AUTO SLIDE ================= */
  useEffect(() => {
    if (hover || brands.length <= VISIBLE) return;

    const timer = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, AUTO_DELAY);

    return () => clearInterval(timer);
  }, [hover, brands.length]);

  /* ================= RESET MƯỢT – KHÔNG KHOẢNG TRẮNG ================= */
  useEffect(() => {
    if (index === brands.length) {
      const t1 = setTimeout(() => {
        setTransition(false);
        setIndex(0);
      }, ANIM_DURATION);

      const t2 = setTimeout(() => {
        setTransition(true);
      }, ANIM_DURATION + 20);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [index, brands.length]);

  if (!brands.length) return null;

  return (
    <section
      className="w-full bg-white border-t"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="max-w-7xl mx-auto px-4 py-8 overflow-hidden">
        <div
          className={`flex items-center gap-10 ${
            transition ? "transition-transform duration-700 ease-in-out" : ""
          }`}
          style={{
            transform: `translateX(-${index * ITEM_WIDTH}px)`,
          }}
        >
          {loopBrands.map((brand, i) => (
            <button
              key={`${brand.id}-${i}`}
              onClick={() => navigate(`/brand/${brand.slug}`)}
              className="flex-shrink-0 w-[140px] h-[80px] flex items-center justify-center"
            >
              <img
                src={brand.logo || "/placeholder-brand.png"}
                alt={brand.name}
                className="max-h-12 opacity-60 hover:opacity-100 transition-opacity"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
