// src/components/GridHeader.tsx
import { useSearchParams } from "react-router-dom";

type Props = {
  title: string;
  total: number;
};

export default function GridHeader({ title, total }: Props) {
  const [params, setParams] = useSearchParams();

  const sort = params.get("sort") || "";

  const onChangeSort = (value: string) => {
    value ? params.set("sort", value) : params.delete("sort");
    params.delete("page");
    setParams(params);
  };

  return (
    <div className="mb-6">
      {/* DESKTOP */}
      <div className="hidden md:flex items-center justify-between">
        <h1 className="text-xl font-semibold uppercase">
          {title}
          <span className="ml-2 text-sm font-normal text-gray-600">
            ({total} Sản phẩm)
          </span>
        </h1>

        <select
          value={sort}
          onChange={(e) => onChangeSort(e.target.value)}
          className="border px-3 py-2 text-sm outline-none cursor-pointer"
        >
          <option value="">-- Sắp xếp theo --</option>
          <option value="newest">Sản phẩm mới nhất</option>
          <option value="price_desc">Giá giảm dần</option>
          <option value="price_asc">Giá tăng dần</option>
          <option value="discount">Giảm giá</option>
        </select>
      </div>

      {/* MOBILE */}
      <div className="md:hidden">
        <h1 className="text-lg font-semibold uppercase mb-2">
          {title}
          <span className="ml-2 text-sm font-normal text-gray-600">
            ({total})
          </span>
        </h1>

        <select
          value={sort}
          onChange={(e) => onChangeSort(e.target.value)}
          className="w-full border px-3 py-2 text-sm outline-none cursor-pointer"
        >
          <option value="">-- Sắp xếp theo --</option>
          <option value="newest">Sản phẩm mới nhất</option>
          <option value="price_desc">Giá giảm dần</option>
          <option value="price_asc">Giá tăng dần</option>
          <option value="discount">Giảm giá</option>
        </select>
      </div>

      <hr className="mt-4 border-gray-200" />
    </div>
  );
}
