import type { CategoryNode } from "../types/category";

/**
 * Trả về đường dẫn category từ root → slug
 * Ví dụ: [Đồ Nam, Giày chạy bộ]
 */
export function findCategoryPath(
  tree: CategoryNode[],
  slug?: string
): CategoryNode[] {
  if (!slug) return [];

  for (const node of tree) {
    if (node.slug === slug) return [node];

    if (node.children?.length) {
      const childPath = findCategoryPath(node.children, slug);
      if (childPath.length) return [node, ...childPath];
    }
  }
  return [];
}
