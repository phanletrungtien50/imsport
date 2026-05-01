import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiChevronUp,
  FiStar,
  FiPercent,
  FiShoppingCart,
} from "react-icons/fi";

export default function BackToTopButton() {
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollBtn(window.scrollY > 300);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* ================= BUTTON SCROLL TO TOP (MOBILE + DESKTOP) ================= */}
      {showScrollBtn && (
        <button
          onClick={scrollToTop}
          className="
            fixed z-50
            bottom-24 right-4
            w-11 h-11 rounded-full
            bg-gray-700 bg-opacity-[0.84]
            text-white
            flex items-center justify-center
            shadow-lg
            hover:bg-gray-800
            transition
            cursor-pointer
          "
          aria-label="Back to top"
        >
          <FiChevronUp size={20} />
        </button>
      )}

      {/* ================= MOBILE BOTTOM PANEL ================= */}
      <div
        className="
          fixed bottom-0 left-0 right-0 z-40
          bg-gray-700 bg-opacity-[0.84]
          border-t border-white/20
          md:hidden
        "
      >
        <div className="flex justify-around items-center h-16 text-white">
          <Link to="/new" className="flex flex-col items-center text-xs">
            <FiStar size={20} />
            <span className="mt-1">Hàng mới</span>
          </Link>

          <Link to="/sale" className="flex flex-col items-center text-xs">
            <FiPercent size={20} />
            <span className="mt-1">Khuyến mãi</span>
          </Link>

          <Link to="/cart" className="flex flex-col items-center text-xs">
            <FiShoppingCart size={20} />
            <span className="mt-1">Giỏ hàng</span>
          </Link>
        </div>
      </div>
    </>
  );
}
