// src/pages/CartPage.tsx
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useMemo } from "react";
import { BsTrash } from "react-icons/bs";

export default function CartPage() {
  const { state, removeItem, updateQty } = useCart();
  const navigate = useNavigate();

  const total = useMemo(
    () => state.lines.reduce((s, l) => s + l.price * l.qty, 0),
    [state.lines]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-xs text-gray-500 mb-6">
        <Link to="/" className="hover:underline">
          Trang chủ
        </Link>{" "}
        / <span className="text-gray-700">Giỏ hàng</span>
      </div>

      <h1 className="text-3xl font-semibold mb-6">GIỎ HÀNG</h1>

      {/* table header desktop (removed border-t & border-b) */}
      <div className="hidden md:grid grid-cols-[200px_1fr_140px_160px_160px_80px] items-center gap-4 py-4 text-sm text-gray-600">
        <div className="text-center">Hình ảnh</div>
        <div className="text-center">Tên sản phẩm</div>
        <div className="text-center">Đơn giá</div>
        <div className="text-center">Số lượng</div>
        <div className="text-center">Thành tiền</div>
        <div className="text-center">Xóa</div>
      </div>

      {/* lines (removed border-b) */}
      <div className="space-y-6 mt-6">
        {state.lines.map((line) => (
          <div
            key={line.lineId}
            className="grid md:grid-cols-[200px_1fr_140px_160px_160px_80px] gap-4 items-center pb-6"
          >
            {/* image */}
            <div className="flex items-center justify-center">
              <img
                src={line.image}
                alt={line.name}
                className="w-28 h-28 object-contain"
              />
            </div>

            {/* name */}
            <div>
              <div className="font-semibold">{line.name}</div>
              {line.attributes && Object.keys(line.attributes).length > 0 && (
                <div className="text-sm text-gray-500 mt-1">
                  {Object.entries(line.attributes)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join(" / ")}
                </div>
              )}
            </div>

            {/* price */}
            <div className="text-center text-sm text-gray-700">
              {line.price.toLocaleString("vi-VN")} VND
            </div>

            {/* qty with +/- */}
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() =>
                  updateQty(line.lineId, Math.max(1, line.qty - 1))
                }
                className="w-8 h-8 rounded-md border"
              >
                -
              </button>
              <input
                type="number"
                min={1}
                value={line.qty}
                onChange={(e) => {
                  const v = parseInt(e.target.value || "1", 10);
                  updateQty(
                    line.lineId,
                    Math.max(1, Number.isFinite(v) ? v : 1)
                  );
                }}
                className="w-16 text-center border rounded-md px-2 py-1"
              />
              <button
                type="button"
                onClick={() => updateQty(line.lineId, line.qty + 1)}
                className="w-8 h-8 rounded-md border"
              >
                +
              </button>
            </div>

            {/* line total */}
            <div className="text-center font-semibold text-gray-800">
              {(line.price * line.qty).toLocaleString("vi-VN")} VND
            </div>

            {/* remove */}
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={() => removeItem(line.lineId)}
                title="Xóa"
                className="text-gray-600 hover:text-red-600"
              >
                <BsTrash />
              </button>
            </div>
          </div>
        ))}

        {/* empty state */}
        {state.lines.length === 0 && (
          <div className="py-8 text-center text-gray-600">
            Giỏ hàng của bạn đang trống.{" "}
            <Link to="/" className="text-blue-600 hover:underline">
              Tiếp tục mua sắm
            </Link>
          </div>
        )}
      </div>

      {/* footer area with totals and actions */}
      <div className="mt-8 flex flex-col md:flex-row items-center md:justify-end gap-4">
        <div className="text-sm md:order-1 md:text-right">
          <div className="inline-block mr-4">Tổng tiền:</div>
          <span className="text-lg font-semibold text-purple-700">
            {total.toLocaleString("vi-VN")} VND
          </span>
        </div>

        <div className="flex gap-4 md:order-2">
          <button
            type="button"
            title="Tiếp tục mua hàng"
            onClick={() => navigate("/")}
            className="px-6 py-3 rounded-full bg-gray-200 text-black hover:shadow-md"
          >
            Tiếp tục mua hàng
          </button>

          <button
            type="button"
            title="Tiến hành đặt hàng"
            onClick={() => navigate("/checkout")}
            className="px-6 py-3 rounded-full bg-purple-600 text-white hover:bg-purple-700"
          >
            Đặt hàng
          </button>
        </div>
      </div>

      {/* Mobile sticky bottom actions */}
      <div className="md:hidden fixed left-0 right-0 bottom-0 p-4 bg-white border-t flex gap-3">
        <button
          onClick={() => navigate("/")}
          className="flex-1 py-3 rounded-full bg-gray-200 text-black"
        >
          Tiếp tục mua hàng
        </button>
        <button
          onClick={() => navigate("/checkout")}
          className="flex-1 py-3 rounded-full bg-purple-600 text-white"
        >
          Tiến hành thanh toán
        </button>
      </div>
    </div>
  );
}
