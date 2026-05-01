// src/data/categories.ts
export type Category = {
  label: string;
  slug: string;
  children?: Category[];
  rules?: { type: "brand" | "tag" | "category" | "subcategory"; value: string }[];
};

export const CATEGORIES: Category[] = [
  {
    label: "Đồ Nam",
    slug: "donam",
    children: [
      { label: "Áo", slug: "ao-nam", rules: [{ type: "subcategory", value: "ao-nam" }] },
      { label: "Quần", slug: "quan-nam", rules: [{ type: "subcategory", value: "quan-nam" }] },
      { label: "Giày chạy bộ", slug: "giay-chay-bo-nam", rules: [{ type: "subcategory", value: "giay-chay-bo" }, { type: "category", value: "men" }] },
      { label: "Giày địa hình", slug: "giay-dia-hinh-nam", rules: [{ type: "tag", value: "trail" }, { type: "category", value: "men" }] },
    ],
  },
  {
    label: "Đồ Nữ",
    slug: "donu",
    children: [
      { label: "Áo", slug: "ao-nu", rules: [{ type: "subcategory", value: "ao-nu" }] },
      { label: "Giày chạy bộ", slug: "giay-chay-bo-nu", rules: [{ type: "subcategory", value: "giay-chay-bo" }, { type: "category", value: "women" }] },
    ],
  },
  {
    label: "Đồng Hồ - Tai Nghe",
    slug: "dong-ho-tai-nghe",
    children: [
      { label: "Đồng hồ Suunto", slug: "dong-ho-suunto", rules: [{ type: "brand", value: "SUUNTO" }] },
      { label: "Đồng hồ Garmin", slug: "dong-ho-garmin", rules: [{ type: "brand", value: "GARMIN" }] },
      { label: "Tai nghe thể thao", slug: "tai-nghe-the-thao", rules: [{ type: "tag", value: "earbuds" }] },
    ],
  },
  { label: "Sale", slug: "sale", rules: [{ type: "tag", value: "sale" }] },
];

export function findCategoryBySlug(slug?: string): Category | null {
  if (!slug) return null;
  const stack = [...CATEGORIES];
  while (stack.length) {
    const c = stack.shift()!;
    if (c.slug === slug) return c;
    if (c.children) stack.push(...c.children);
  }
  return null;
}

/**
 * Lấy tất cả rules từ category và descendants.
 */
function collectRules(cat: Category): { type: "brand" | "tag" | "category" | "subcategory"; value: string }[] {
  const out: { type: "brand" | "tag" | "category" | "subcategory"; value: string }[] = [];
  if (cat.rules) out.push(...cat.rules);
  if (cat.children) {
    for (const ch of cat.children) {
      out.push(...collectRules(ch));
    }
  }
  return out;
}

/**
 * Lọc products theo category slug.
 * products: mảng Product (bắt buộc có các fields: brand?:string, tags?:string[], category?:string, subcategory?:string)
 *
 * Nếu category có nhiều rule thì sản phẩm khớp với *ít nhất 1* rule sẽ được include (OR logic).
 */
export function getProductsForCategory<T extends { brand?: string; tags?: string[]; category?: string; subcategory?: string }>(
  products: T[],
  slug?: string
): T[] {
  if (!slug) return products;

  const cat = findCategoryBySlug(slug);
  if (!cat) return products;

  const rules = collectRules(cat);
  // nếu không có rule (ví dụ category root không có rule), trả lại products (hoặc bạn có thể quyết định trả rỗng)
  if (!rules || rules.length === 0) return products;

  return products.filter((p) => {
    // nếu bất kỳ rule nào match => include
    return rules.some((r) => {
      if (r.type === "brand") {
        return p.brand?.toLowerCase() === r.value.toLowerCase();
      }
      if (r.type === "tag") {
        return !!p.tags && p.tags.some((t) => t.toLowerCase() === r.value.toLowerCase());
      }
      if (r.type === "category") {
        return p.category?.toLowerCase() === r.value.toLowerCase();
      }
      if (r.type === "subcategory") {
        return p.subcategory?.toLowerCase() === r.value.toLowerCase();
      }
      return false;
    });
  });
}
