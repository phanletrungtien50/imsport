import { Link } from "react-router-dom";
import type { CategoryNode } from "../types/category";

type Props = {
  path: CategoryNode[];
};

export default function Breadcrumb({ path }: Props) {
  if (!path.length) return null;

  return (
    <nav className="mb-4">
      <ol className="flex items-center gap-2 text-sm text-gray-600">
        {/* Home */}
        <li>
          <Link to="/" className="hover:text-orange-600 hover:underline">
            Trang chủ
          </Link>
        </li>

        {path.map((cat, idx) => {
          const isLast = idx === path.length - 1;

          return (
            <li key={cat.id} className="flex items-center gap-2">
              <span className="text-gray-400">/</span>

              {isLast ? (
                <span className="text-gray-900 font-medium">
                  {cat.name}
                </span>
              ) : (
                <Link
                  to={`/category/${cat.slug}`}
                  className="hover:text-orange-600 hover:underline"
                >
                  {cat.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
