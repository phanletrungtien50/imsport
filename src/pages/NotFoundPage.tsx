// src/pages/NotFoundPage.tsx
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center">
      <h1 className="text-3xl font-bold mb-4">404 - Không tìm thấy trang</h1>
      <p className="mb-6">Trang bạn truy cập không tồn tại.</p>
      <Link
        to="/"
        className="px-4 py-2 border rounded hover:bg-gray-100 inline-block"
      >
        Về trang chủ
      </Link>
    </div>
  );
}
