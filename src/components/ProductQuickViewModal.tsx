import { useState, type ChangeEvent } from "react";
import { FiX } from "react-icons/fi";
import type { Product } from "../types/product";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

type Props = {
  product: Product;
  onClose: () => void;
};

export default function ProductQuickViewModal({ product, onClose }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const { addToCart } = useCart();
  const navigate = useNavigate();

  /* ================= IMAGE ================= */
  const image = product.thumbnail
    ? product.thumbnail.startsWith("http")
      ? product.thumbnail
      : `${import.meta.env.VITE_API_BASE_URL.replace(/\/$/, "")}/${product.thumbnail.replace(/^\//, "")}`
    : "/placeholder.png";

  /* ================= QTY ================= */
  const handleQtyChange = (e: ChangeEvent<HTMLInputElement>) => {
    const n = parseInt(e.target.value, 10);
    setQuantity(Number.isNaN(n) || n <= 0 ? 1 : n);
  };

  /* ================= ADD TO CART ================= */
  const handleAdd = () => {
    if (!selectedSize) return;

    addToCart({
      productId: product.id,
      name: product.name,
      image,
      price: product.price,
      oldPrice: product.original_price || undefined,
      qty: quantity,
      attributes: {
        size: selectedSize,
      },
    });

    onClose();
    navigate("/giohang");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white rounded-md shadow-xl p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-purple-600 hover:text-purple-800 text-xl cursor-pointer"
          aria-label="Đóng"
        >
          <FiX />
        </button>

        <div className="flex flex-col md:flex-row gap-10">
          {/* IMAGE */}
          <div className="md:w-1/2 flex items-center justify-center">
            <img
              src={image}
              alt={product.name}
              className="max-h-[420px] object-contain"
            />
          </div>

          {/* INFO */}
          <div className="md:w-1/2">
            {/* NAME */}
            <h2 className="text-2xl font-semibold mb-3 leading-snug">
              {product.name}
            </h2>

            {/* META */}
            <div className="text-sm text-gray-600 mb-4">
              {product.id && (
                <span>
                  Mã SP:{" "}
                  <span className="font-medium text-gray-800">
                    {product.id}
                  </span>
                </span>
              )}
              {product.brand && (
                <>
                  <span className="mx-2">|</span>
                  <span>
                    Thương hiệu:{" "}
                    <span className="font-medium text-gray-800">
                      {product.brand.name}
                    </span>
                  </span>
                </>
              )}
            </div>

            {/* PRICE */}
            <div className="text-2xl font-semibold text-gray-800 mb-4">
              {product.price.toLocaleString("vi-VN")} VND
            </div>

            <hr className="my-6" />

            {/* SIZE */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm mb-2 font-medium">
                  Size:
                </label>

                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => {
                    const isSelected = selectedSize === v.size;

                    return (
                      <button
                        key={v.id}
                        type="button"
                        disabled={!v.in_stock}
                        onClick={() =>
                          setSelectedSize((prev) =>
                            prev === v.size ? null : v.size
                          )
                        }
                        className={`
                          px-4 py-2 border rounded text-sm transition
                          ${
                            !v.in_stock
                              ? "border-gray-300 text-gray-400 line-through cursor-not-allowed"
                              : `
                                  cursor-pointer
                                  ${
                                    isSelected
                                      ? "border-purple-600 bg-purple-600 text-white"
                                      : "border-gray-400 hover:border-purple-600 hover:bg-purple-50"
                                  }
                                `
                          }
                        `}
                      >
                        {v.size}
                      </button>
                    );
                  })}
                </div>

                {!selectedSize && (
                  <p className="text-sm text-red-500 mt-2">
                    Vui lòng chọn size
                  </p>
                )}
              </div>
            )}

            {/* QTY + ADD */}
            <div className="mb-6 flex items-end gap-4">
              {/* QTY */}
              <div>
                <label className="block text-sm mb-2">Số lượng:</label>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={handleQtyChange}
                  className="w-28 border border-gray-300 rounded-full px-4 py-2 text-center outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              {/* ADD TO CART */}
              <button
                onClick={handleAdd}
                disabled={!selectedSize}
                className={`
                  h-[44px] font-semibold px-8 rounded-full transition
                  ${
                    selectedSize
                      ? "bg-purple-600 hover:bg-purple-700 text-white cursor-pointer"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }
                `}
              >
                THÊM VÀO GIỎ HÀNG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
