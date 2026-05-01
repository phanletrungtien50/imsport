// src/components/Header.tsx
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  FiMenu,
  FiSearch,
  FiUser,
  FiShoppingCart,
} from "react-icons/fi";
import Logo from "../assets/icon.png";
import { useCart } from "../context/CartContext";

type HeaderProps = {
  onToggleMobileMenu: () => void;
};

export default function Header({ onToggleMobileMenu }: HeaderProps) {
  const [searchText, setSearchText] = useState("");
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [currentLang, setCurrentLang] = useState<"vi" | "en">("vi");

  const { state } = useCart();
  const cartCount = state.lines.reduce((s, l) => s + (l.qty ?? 0), 0);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: search
  };

  return (
    <header className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* ================= DESKTOP ================= */}
        <div className="hidden lg:flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={Logo} alt="IMSPORTS" className="h-10" />
          </Link>

          {/* Right */}
          <div className="flex items-center gap-6">
            {/* Search */}
            <form
              onSubmit={handleSearchSubmit}
              className="relative w-[420px]"
            >
              <input
                type="text"
                placeholder="Tìm..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full h-11 pl-5 pr-12 rounded-full border text-sm outline-none"
              />
              <button
                type="submit"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-orange-500 cursor-pointer"
              >
                <FiSearch className="text-lg" />
              </button>
            </form>

            {/* Account */}
            <button className="cursor-pointer hover:text-orange-500 transition">
              <FiUser className="text-xl" />
            </button>

            {/* Cart */}
            <Link
              to="/giohang"
              className="relative cursor-pointer hover:text-orange-500 transition"
            >
              <FiShoppingCart className="text-xl" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] min-w-[18px] h-[18px] rounded-full leading-[18px] text-center px-[3px]">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Language */}
            <div className="flex items-center gap-2 text-sm">
              <button
                onClick={() => setCurrentLang("vi")}
                className={`cursor-pointer ${currentLang === "vi" ? "font-semibold" : ""
                  }`}
              >
                VN
              </button>
              <span className="text-gray-300">|</span>
              <button
                onClick={() => setCurrentLang("en")}
                className={`cursor-pointer ${currentLang === "en" ? "font-semibold" : ""
                  }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        {/* ================= MOBILE ================= */}
        <div className="flex lg:hidden items-center justify-between h-14">
          {/* Menu */}
          <button
            onClick={onToggleMobileMenu}
            className="text-2xl cursor-pointer"
          >
            <FiMenu />
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={Logo} alt="IMSPORTS" className="h-8" />
          </Link>

          {/* Right */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="text-xl cursor-pointer"
            >
              <FiSearch />
            </button>

            {/* Cart */}
            <Link
              to="/giohang"
              className="relative text-xl cursor-pointer"
            >
              <FiShoppingCart />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] min-w-[16px] h-[16px] rounded-full leading-[16px] text-center px-[2px]">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Language */}
            <div className="flex items-center gap-1 text-xs">
              <button
                onClick={() => setCurrentLang("vi")}
                className={`cursor-pointer ${currentLang === "vi" ? "font-semibold" : ""
                  }`}
              >
                VI
              </button>
              <span className="text-gray-300">|</span>
              <button
                onClick={() => setCurrentLang("en")}
                className={`cursor-pointer ${currentLang === "en" ? "font-semibold" : ""
                  }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Box */}
      {showMobileSearch && (
        <div className="lg:hidden px-4 pb-3">
          <form onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Tìm..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full border rounded-full px-4 py-2 text-sm outline-none"
            />
          </form>
        </div>
      )}
    </header>
  );
}
