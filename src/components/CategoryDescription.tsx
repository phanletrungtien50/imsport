// src/components/CategoryDescription.tsx
import { useState } from "react";

const MOCK_DESCRIPTIONS: Record<string, string> = {
  "giay-chay-bo-nu": "Mô tả dài về Giày chạy bộ nữ... (dùng đoạn dài để demo). ".repeat(30),
  "dong-ho-tai-nghe": "Mô tả cho Đồng hồ - Tai nghe... ".repeat(12),
  default: "Mô tả chung danh mục (short).",
};

export default function CategoryDescription({ slug }: { slug?: string }) {
  const text = slug ? (MOCK_DESCRIPTIONS[slug] || MOCK_DESCRIPTIONS.default) : MOCK_DESCRIPTIONS.default;
  const [expanded, setExpanded] = useState(false);
  const maxHeight = 400;

  return (
    <div>
      <div className="text-xl font-semibold mb-3">Mô tả danh mục</div>
      <div className="relative">
        <div style={{ maxHeight: expanded ? undefined : maxHeight, overflow: "hidden" }} className="prose text-gray-700">
          <p>{text}</p>
        </div>
        {!expanded && (
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        )}
      </div>

      {text.length > 800 && (
        <div className="mt-4">
          <button onClick={() => setExpanded(!expanded)} className="px-4 py-2 border rounded">
            {expanded ? "Thu gọn" : "Đọc thêm"}
          </button>
        </div>
      )}
    </div>
  );
}
