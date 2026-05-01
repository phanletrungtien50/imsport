// src/components/CartIcon.tsx
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { HiOutlineShoppingBag } from "react-icons/hi";

export default function CartIcon() {
  const { state } = useCart();
  const count = state.lines.length;
  return (
    <Link to="/giohang" className="relative inline-flex items-center">
      <HiOutlineShoppingBag className="w-6 h-6" />
      {count > 0 && (
        <span
          className="absolute -top-2 -right-2 inline-flex items-center justify-center text-xs font-semibold rounded-full bg-red-600 text-white w-5 h-5"
          aria-live="polite"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
