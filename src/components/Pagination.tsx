 type Props = {
  page: number
  totalPages: number
  onChange: (p: number) => void
}

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null

  const pages = [
    Math.max(1, page - 1),
    page,
    Math.min(totalPages, page + 1),
    Math.min(totalPages, page + 2)
  ].filter((v, i, arr) => arr.indexOf(v) === i)

  return (
    <div className="flex items-center gap-2 justify-center mt-10">
      {page > 1 && (
        <button onClick={() => onChange(page - 1)}>←</button>
      )}

      {pages.map(p => (
        <button
          key={p}
          disabled={p === page}
          className={`px-3 py-1 ${
            p === page ? "font-bold underline" : ""
          }`}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}

      {page < totalPages && (
        <button onClick={() => onChange(page + 1)}>→</button>
      )}

      <input
        type="number"
        min={1}
        max={totalPages}
        className="border w-16 text-center ml-3"
        onKeyDown={e => {
          if (e.key === "Enter") {
            const v = Number((e.target as HTMLInputElement).value)
            if (v >= 1 && v <= totalPages) onChange(v)
          }
        }}
      />
    </div>
  )
}
