import { useState } from "react";
import { Link } from "react-router-dom";
import { FiEye, FiSearch } from "react-icons/fi";
import type { Product } from "../types/product";
import { calcDiscountPercent } from "../utils/product";
import ProductQuickViewModal from "./ProductQuickViewModal";
import { getProductDetail } from "../api/product.api";

export default function ProductGridCard({ product }: { product: Product }) {
  const discountPercent = calcDiscountPercent(
    product.price,
    product.original_price
  );

  const [openQuickView, setOpenQuickView] = useState(false);
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  const handleQuickView = async () => {
    try {
      setLoading(true);
      const detail = await getProductDetail(product.slug);
      setQuickProduct(detail);
      setOpenQuickView(true);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="group relative text-center">
        {/* ===== BADGE GIẢM GIÁ ===== */}
        {discountPercent > 0 && (
          <span className="absolute top-2 left-2 z-10 bg-purple-600 text-white text-xs px-2 py-1 rounded">
            -{discountPercent}%
          </span>
        )}

        {/* ===== IMAGE ===== */}
        <div className="relative overflow-hidden">
          <img
            src={product.thumbnail || "/placeholder.png"}
            alt={product.name}
            className="w-full transition-transform duration-300 group-hover:scale-105"
          />

          {/* ===== HOVER ICONS (DESKTOP) ===== */}
          <div className="absolute inset-0 hidden lg:flex items-center justify-center gap-3 bg-black/30 opacity-0 group-hover:opacity-100 transition">
            {/* QUICK VIEW */}
            <button
              onClick={handleQuickView}
              className="group/icon relative w-10 h-10 rounded-full bg-white flex items-center justify-center cursor-pointer hover:bg-orange-500 transition"
            >
              <FiSearch className="text-black group-hover/icon:text-white" />
              <span className="absolute -bottom-7 text-xs text-white opacity-0 group-hover/icon:opacity-100 transition">
                Xem nhanh
              </span>
            </button>

            {/* DETAIL */}
            <Link
              to={`/products/${product.slug}`}
              className="group/icon relative w-10 h-10 rounded-full bg-white flex items-center justify-center cursor-pointer hover:bg-orange-500 transition"
            >
              <FiEye className="text-black group-hover/icon:text-white" />
              <span className="absolute -bottom-7 text-xs text-white opacity-0 group-hover/icon:opacity-100 transition">
                Xem chi tiết
              </span>
            </Link>
          </div>
        </div>

        {/* ===== INFO ===== */}
        <Link to={`/products/${product.slug}`}>
          <p className="mt-3 text-sm font-medium line-clamp-2 min-h-[40px]">
            {product.name}
          </p>
        </Link>

        <div className="mt-1">
          {product.original_price && (
            <span className="block text-sm text-gray-400 line-through">
              {product.original_price.toLocaleString("vi-VN")}₫
            </span>
          )}
          <span className="text-orange-600 font-semibold">
            {product.price.toLocaleString("vi-VN")}₫
          </span>
        </div>
      </div>

      {/* ===== QUICK VIEW MODAL ===== */}
      {openQuickView && quickProduct && (
        <ProductQuickViewModal
          product={quickProduct}
          onClose={() => {
            setOpenQuickView(false);
            setQuickProduct(null);
          }}
        />
      )}

      {/* ===== LOADING ===== */}
      {loading && (
        <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center text-white">
          Đang tải...
        </div>
      )}
    </>
  );
}
