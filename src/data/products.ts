// src/data/products.ts
import type { Product } from "../types/product";

/* Example dataset normalized to Product type.
   - Each product.images is ProductImage[] (has url, alt, role, order)
   - brand is object { id?, name, slug? }
   - categories provided as array from top->child
   - attributes includes sizes where appropriate
*/

export const PRODUCT_LIST: Product[] = [
  {
   id: "1",
    slug: "ao-khoac-on-zero",
    name: "Áo Khoác Thể Thao Nữ On Running Women's Zero Jacket",
    shortDescription: "Chống gió, chống nước nhẹ. Phản quang.",
    longDescription: "<p>Áo khoác On Running... (HTML)</p>",
    brand: { id: "on", name: "ON RUNNING", slug: "on-running" },
    sku: "ON-001",
    price: 3490000,
    currency: "VND",
    oldPrice: undefined,
    stockStatus: "in_stock",
    images: [
      { url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80", role: "gallery", order: 1 },
      { url: "https://images.unsplash.com/photo-1523380744952-b7e00e6e2ffa?auto=format&fit=crop&w=900&q=80", role: "gallery", order: 2 },
    ],
    categories: [{ id: "women", name: "Đồ Nữ", slug: "do-nu" }],
    attributes: [{ name: "Kích cỡ", values: ["XS", "S", "M", "L", "XL"] }],
    highlights: ["Chống gió, chống nước nhẹ", "Vải mỏng, thoáng khí", "Phản quang hỗ trợ chạy đêm"],
    badges: ["new"],
    createdAt: new Date().toISOString(),
    isVisible: true,
  },
  {
    id: "5",
    slug: "giay-on-cloudflow",
    name: "Giày Chạy Bộ Nam On Running Cloudflow",
    shortDescription: "Đế Cloud êm, phù hợp road",
    longDescription: "<p>Giày chạy road cao cấp...</p>",
    brand: { id: "on", name: "ON RUNNING", slug: "on-running" },
    sku: "ON-SHOE-001",
    price: 3590000,
    currency: "VND",
    oldPrice: undefined,
    stockStatus: "in_stock",
    images: [
      { url: "https://images.unsplash.com/photo-1526401485004-2fda9f4f7a48?auto=format&fit=crop&w=900&q=80", role: "thumbnail", order: 1 },
      { url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80", role: "gallery", order: 2 },
    ],
    categories: [{ id: "men", name: "Đồ Nam", slug: "do-nam" }],
    attributes: [{ name: "Kích cỡ", values: ["40", "41", "42", "43", "44"] }],
    highlights: ["Đế Cloudfoam êm", "Phù hợp chạy road, tempo"],
    badges: [],
    createdAt: new Date().toISOString(),
    isVisible: true,
  },
  {
    id: "3",
    slug: "bo-tri-zoot-mens-elite-tri-aero",
    name: "Bộ Quần Áo Ba Môn Nam Zoot Men's Elite Tri Aero",
    shortDescription: "Bộ triathlon nam, co giãn 4 chiều",
    longDescription: "<p>Bộ triathlon dành cho nam, hỗ trợ form khi đạp & chạy.</p>",
    brand: { id: "zoot", name: "ZOOT", slug: "zoot" },
    sku: "ZT-TRI-003",
    price: 3990000,
    currency: "VND",
    stockQty: 12,
    stockStatus: "in_stock",
    images: [
      { url: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80", alt: "Zoot mens", role: "gallery", order: 1 },
    ],
    categories: [{ id: "men", name: "Đồ Nam", slug: "do-nam" }, { id: "triathlon", name: "Triathlon", slug: "triathlon" }],
    breadcrumbs: [{ label: "Trang chủ", url: "/" }, { label: "Đồ Nam", url: "/donam" }, { label: "Triathlon", url: "/triathlon" }],
    attributes: [{ name: "Kích cỡ", values: ["M", "L", "XL"] }],
    highlights: ["Vải co giãn 4 chiều", "Hỗ trợ giữ form tốt khi đạp & chạy"],
    badges: ["bestseller"],
    isVisible: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    slug: "zoot-womens-elite-carbon",
    name: "Bộ Quần Áo Ba Môn Nữ Zoot Women's Elite Tri Aero Carbon",
    shortDescription: "Phiên bản carbon tối ưu khí động học",
    longDescription: "<p>Phiên bản cao cấp với chất liệu carbon, tối ưu khí động học.</p>",
    brand: { id: "zoot", name: "ZOOT", slug: "zoot" },
    sku: "ZT-TRI-004",
    price: 4790000,
    oldPrice: 5690000,
    currency: "VND",
    stockQty: 6,
    stockStatus: "in_stock",
    images: [
      { url: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1200&q=80", alt: "Zoot carbon", role: "gallery", order: 1 },
    ],
    categories: [{ id: "women", name: "Đồ Nữ", slug: "do-nu" }, { id: "triathlon", name: "Triathlon", slug: "triathlon" }],
    attributes: [{ name: "Kích cỡ", values: ["S", "M", "L"] }],
    highlights: ["Phiên bản cao cấp với chất liệu carbon", "Tối ưu khí động học"],
    badges: ["limited"],
    isVisible: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "5",
    slug: "giay-on-running-cloudflow",
    name: "Giày Chạy Bộ Nam On Running Cloudflow",
    shortDescription: "Giày road nhẹ, đệm Cloud",
    longDescription: "<p>Đế Cloudfoam êm, phù hợp chạy road, tempo, long-run.</p>",
    brand: { id: "on", name: "ON RUNNING", slug: "on-running" },
    sku: "ON-SHOE-001",
    price: 3590000,
    currency: "VND",
    stockQty: 30,
    stockStatus: "in_stock",
    images: [
      { url: "https://images.unsplash.com/photo-1526401485004-2fda9f4f7a48?auto=format&fit=crop&w=1200&q=80", alt: "Cloudflow", role: "thumbnail", order: 1 },
    ],
    categories: [{ id: "men", name: "Đồ Nam", slug: "do-nam" }, { id: "shoes", name: "Giày", slug: "giay" }],
    breadcrumbs: [{ label: "Trang chủ", url: "/" }, { label: "Đồ Nam", url: "/donam" }, { label: "Giày", url: "/donam/giay" }],
    attributes: [{ name: "Kích cỡ", values: ["40", "41", "42", "43", "44"] }],
    highlights: ["Đế Cloudfoam êm", "Phù hợp chạy road"],
    badges: ["new"],
    isVisible: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "6",
    slug: "hoka-speedgoat-trail",
    name: "Giày Chạy Địa Hình Nữ Hoka Speedgoat",
    shortDescription: "Giày trail với đế bám tốt",
    longDescription: "<p>Đế bám tốt trên địa hình ướt/đá, đệm dày nhưng ổn định.</p>",
    brand: { id: "hoka", name: "HOKA", slug: "hoka" },
    sku: "HK-TRAIL-001",
    price: 3890000,
    oldPrice: 4490000,
    currency: "VND",
    stockQty: 8,
    stockStatus: "in_stock",
    images: [
      { url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80", alt: "Hoka Speedgoat", role: "gallery", order: 1 },
    ],
    categories: [{ id: "women", name: "Đồ Nữ", slug: "do-nu" }, { id: "shoes", name: "Giày", slug: "giay" }],
    attributes: [{ name: "Kích cỡ", values: ["37", "38", "39", "40"] }],
    highlights: ["Đế bám tốt trên địa hình ướt/đá", "Đệm dày nhưng ổn định"],
    badges: ["sale"],
    isVisible: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "7",
    slug: "quan-soar-race-shorts",
    name: "Quần Chạy Bộ Nam Soar Race Shorts",
    shortDescription: "Quần chạy nhẹ, thoáng khí",
    longDescription: "<p>Quần chạy race, siêu nhẹ, thoáng khí.</p>",
    brand: { id: "soar", name: "SOAR", slug: "soar" },
    sku: "SR-SHORT-001",
    price: 1590000,
    currency: "VND",
    stockQty: 25,
    stockStatus: "in_stock",
    images: [
      { url: "https://images.unsplash.com/photo-1535131749006-b7f58c990c19?auto=format&fit=crop&w=1200&q=80", alt: "Soar shorts", role: "gallery", order: 1 },
    ],
    categories: [{ id: "men", name: "Đồ Nam", slug: "do-nam" }, { id: "shorts", name: "Quần", slug: "quan" }],
    attributes: [{ name: "Kích cỡ", values: ["S", "M", "L", "XL"] }],
    highlights: ["Cực nhẹ, thoáng khí", "Phù hợp chạy race"],
    isVisible: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "8",
    slug: "imsports-logo-tee",
    name: "Áo Thun Chạy Bộ Nữ IMSports Logo Tee",
    shortDescription: "Áo thun daily chạy bộ IMSports",
    longDescription: "<p>Áo logo IMSports, vải mềm khô nhanh.</p>",
    brand: { id: "imsports", name: "IMSPORTS", slug: "imsports" },
    sku: "IM-TEE-001",
    price: 890000,
    oldPrice: 1190000,
    currency: "VND",
    stockQty: 40,
    stockStatus: "in_stock",
    images: [
      { url: "https://images.unsplash.com/photo-1520451644838-906a72aa7c86?auto=format&fit=crop&w=1200&q=80", alt: "IMSports tee", role: "thumbnail", order: 1 },
    ],
    categories: [{ id: "women", name: "Đồ Nữ", slug: "do-nu" }, { id: "tees", name: "Áo thun", slug: "ao-thun" }],
    attributes: [{ name: "Kích cỡ", values: ["XS", "S", "M", "L"] }],
    highlights: ["Áo logo IMSports, phù hợp daily wear", "Vải mềm, khô nhanh"],
    badges: ["sale"],
    isVisible: true,
    createdAt: new Date().toISOString(),
  },
];

export function getProductById(id: string) {
  return PRODUCT_LIST.find((p) => p.id === id);
}

export function getProductBySlug(slug: string) {
  return PRODUCT_LIST.find((p) => p.slug === slug);
}

/* Collections (unchanged format but referencing slugs/ids above) */
export type Collection = {
  id: string;
  name: string;
  imageUrl: string;
  productIds: string[]; // pick from product id
};

export const COLLECTIONS: Collection[] = [
  { id: "men", name: "Đồ Nam", imageUrl: PRODUCT_LIST[2].images?.[0]?.url || "", productIds: ["3", "5", "7", "6", "4", "8"] },
  { id: "women", name: "Đồ Nữ", imageUrl: PRODUCT_LIST[2].images?.[0]?.url || "", productIds: ["1", "2", "4", "6", "8", "5"] },
  { id: "watch-audio", name: "Đồng Hồ - Tai Nghe", imageUrl: PRODUCT_LIST[2].images?.[0]?.url || "", productIds: ["5", "6", "1", "2", "3", "4"] },
];

export function getProductsForCollection(collection: Collection) {
  return collection.productIds.map((id) => getProductById(id)).filter((p): p is Product => Boolean(p));
}
