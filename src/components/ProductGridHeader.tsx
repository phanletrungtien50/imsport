// src/components/ProductGridHeader.tsx
type Props = {
  title: string
  total: number
  sort: string
  onSortChange: (v: string) => void
}

export default function ProductGridHeader({
  title,
  total,
  sort,
  onSortChange
}: Props) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
      <h1 className="text-xl font-semibold">
        {title} <span className="text-sm font-normal">({total} Sản phẩm)</span>
      </h1>

      <select
        value={sort}
        onChange={e => onSortChange(e.target.value)}
        className="mt-3 md:mt-0 border px-3 py-2 w-fit"
      >
        <option value="newest">Sản phẩm mới nhất</option>
        <option value="price_desc">Giá giảm dần</option>
        <option value="price_asc">Giá tăng dần</option>
        <option value="discount">Giảm giá</option>
      </select>
    </div>
  )
}
