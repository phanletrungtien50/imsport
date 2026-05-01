import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiChevronRight, FiChevronLeft, FiX } from "react-icons/fi";
import type { CategoryNode } from "../types/category";
import { getCategoryTree } from "../api/category.api";

type MainMenuProps = {
  isMobileOpen: boolean;
  onCloseMobile: () => void;
};

export default function MainMenu({ isMobileOpen, onCloseMobile }: MainMenuProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const [categories, setCategories] = useState<CategoryNode[]>([]);

  // mobile submenu
  const [activeParent, setActiveParent] = useState<CategoryNode | null>(null);

  useEffect(() => {
    getCategoryTree().then(setCategories).catch(console.error);
  }, []);
  const go = (slug: string) => {
    navigate(`/category/${slug}`);
    onCloseMobile();
    setActiveParent(null);
  };
  const isActive = (slug: string) =>
    location.pathname.startsWith(`/category/${slug}`);

  /* ================= DESKTOP ================= */
  const DesktopMenu = () => (
    <nav className="hidden lg:block bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <ul className="flex items-center gap-8 h-12 text-sm">
          {categories.map((cat) => (
            <li key={cat.id} className="relative">
              {/* wrapper hover */}
              <div className="group">
                {/* menu cha */}
                <button
                  onClick={() => go(cat.slug)}
                  className={`flex items-center gap-1 h-12 cursor-pointer ${isActive(cat.slug)
                      ? "text-orange-600 font-semibold"
                      : "hover:text-orange-600"
                    }`}
                >
                  {cat.name}
                  {cat.children.length > 0 && (
                    <FiChevronRight className="text-xs rotate-90" />
                  )}
                </button>

                {/* submenu */}
                {cat.children.length > 0 && (
                  <div
                    className="
          absolute left-0 top-full
          mt-0
          hidden
          min-w-[220px]
          bg-white
          border
          shadow-lg
          z-30
          group-hover:block
        "
                  >
                    <ul className="py-2">
                      {cat.children.map((sub) => (
                        <li key={sub.id}>
                          <button
                            onClick={() => go(sub.slug)}
                            className={`block w-full text-left px-4 py-2 text-sm ${isActive(sub.slug)
                                ? "bg-gray-100 font-semibold"
                                : "hover:bg-gray-100"
                              }`}
                          >
                            {sub.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </li>

          ))}
        </ul>
      </div>
    </nav>
  );

  /* ================= MOBILE ================= */
  const MobileMenu = () => (
    <div
      className={`lg:hidden fixed inset-0 z-40 transition-opacity ${isMobileOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
        }`}
    >
      <div className="absolute inset-0 bg-black/40" onClick={onCloseMobile} />

      <div
        className={`absolute top-0 left-0 h-full w-72 bg-white shadow-xl transition-transform duration-300 ${isMobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between h-12 px-4">
          <span className="font-semibold text-sm">Menu</span>
          <button onClick={onCloseMobile}>
            <FiX />
          </button>
        </div>

        <div className="relative h-[calc(100%-3rem)] overflow-hidden">
          {/* level 1 */}
          <div
            className={`absolute inset-0 px-4 py-3 transition-transform ${activeParent ? "-translate-x-full" : "translate-x-0"
              }`}
          >
            {categories.map((cat) => (
              <div key={cat.id} className="flex items-center justify-between">
                <button
                  onClick={() => go(cat.slug)}
                  className={`text-left py-2 flex-1 ${isActive(cat.slug) ? "font-semibold text-orange-600" : ""
                    }`}
                >
                  {cat.name}
                </button>

                {cat.children.length > 0 && (
                  <button onClick={() => setActiveParent(cat)}>
                    <FiChevronRight />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* level 2 */}
          <div
            className={`absolute inset-0 px-4 py-3 transition-transform ${activeParent ? "translate-x-0" : "translate-x-full"
              }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <button onClick={() => setActiveParent(null)}>
                <FiChevronLeft />
              </button>
              <span className="font-semibold text-sm">
                {activeParent?.name}
              </span>
            </div>

            {activeParent?.children.map((sub) => (
              <button
                key={sub.id}
                onClick={() => go(sub.slug)}
                className={`block w-full text-left py-2 ${isActive(sub.slug) ? "font-semibold text-orange-600" : ""
                  }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <DesktopMenu />
      <MobileMenu />
    </>
  );
}
