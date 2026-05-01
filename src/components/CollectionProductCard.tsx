import { Link } from "react-router-dom";
import type { Product } from "../types/product";
import { ENV } from "../config/env";
import { calcDiscountPercent } from "../utils/product";

type Props = {
  product: Product;
};

export default function CollectionProductCard({ product }: Props) {
  /* ================= FIX PRICE ================= */
  const price = Number(product.price) || 0;

  const originalPrice =
    product.original_price != null
      ? Number(product.original_price)
      : null;

  const hasSale =
    originalPrice !== null && originalPrice > price;

  const discountPercent = calcDiscountPercent(
    price,
    originalPrice
  );

  /* ================= IMAGE ================= */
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
      {/* IMAGE */}
      <div className="relative overflow-hidden bg-white">
        {/* SALE BADGE */}
        {hasSale && (
          <span className="absolute top-2 left-2 z-10 bg-purple-600 text-white text-[10px] px-2 py-1 rounded">
            -{discountPercent}%
          </span>
        )}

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
        {/* BRAND */}
        <div className="text-[10px] uppercase text-orange-500 mb-1">
          {product.brand?.name || "IMSPORT"}
        </div>

        {/* NAME */}
        <h4 className="text-sm font-medium line-clamp-2 min-h-[40px]">
          {product.name}
        </h4>

        {/* PRICE */}
        <div className="mt-1 flex flex-col items-center gap-0.5">
          {hasSale && (
            <span className="text-xs line-through text-gray-400">
              {originalPrice!.toLocaleString("vi-VN")}₫
            </span>
          )}

          <span className="text-orange-600 font-semibold">
            {price.toLocaleString("vi-VN")}₫
          </span>
        </div>

        {/* CTA */}
        <p className="mt-1 text-xs text-gray-500 group-hover:text-orange-600 transition">
          Thêm vào giỏ hàng
        </p>
      </div>
    </Link>
  );
}
