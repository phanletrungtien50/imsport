import { Link } from "react-router-dom";
import type { Product } from "../types/product";
import { ENV } from "../config/env";
import { calcDiscountPercent } from "../utils/product";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  // ✅ FIX PRICE
  const price = Number(product.price) || 0;
  const originalPrice =
    product.original_price != null
      ? Number(product.original_price)
      : null;

  const discountPercent = calcDiscountPercent(
    price,
    originalPrice
  );

  const thumbnail =
    product.thumbnail
      ? product.thumbnail.startsWith("http")
        ? product.thumbnail
        : `${ENV.API_BASE_URL}${product.thumbnail}`
      : "/images/placeholder-product.png";

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block text-center"
    >
      <div className="relative overflow-hidden bg-white">
        {/* BADGE SALE */}
        {discountPercent > 0 && (
          <span className="absolute top-2 left-2 z-10 bg-purple-600 text-white text-xs px-2 py-1">
            -{discountPercent}%
          </span>
        )}

        {/* IMAGE */}
        <div className="aspect-square bg-gray-50 flex items-center justify-center overflow-hidden">
          <img
            src={thumbnail}
            alt={product.name}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </div>

      {/* INFO */}
      <div className="mt-3 px-1">
        <h4 className="text-sm font-medium line-clamp-2 min-h-[40px]">
          {product.name}
        </h4>

        <div className="mt-1 flex flex-col items-center gap-0.5">
          {originalPrice && originalPrice > price && (
            <span className="text-xs text-gray-400 line-through">
              {originalPrice.toLocaleString("vi-VN")}₫
            </span>
          )}

          <span className="text-orange-600 font-semibold">
            {price.toLocaleString("vi-VN")}₫
          </span>
        </div>
      </div>
    </Link>
  );
}
