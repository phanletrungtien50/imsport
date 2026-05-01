export type ProductImage = {
  url: string;
  alt?: string;
  role?: string;
  order?: number;
};

export type ProductAttribute = {
  name: string;
  values: string[];
};

export type Product = {
  id: number | string; // ✅ fix lỗi number vs string
  slug: string;
  name: string;

  price: number;
  currency?: string;

  // backend style
  original_price?: number | null;
  thumbnail?: string | null;

  // frontend đang dùng
  oldPrice?: number;
  shortDescription?: string;
  longDescription?: string;

  brand?: {
    id: number | string;
    name: string;
    slug: string;
  };

  categories?: {
    id: number | string;
    name: string;
    slug: string;
  }[];
  variants?: {
    id: number;
    sku: string;
    size?: string | null;
    stock_quantity: number;
    in_stock: boolean;
  }[];
  // ✅ thêm để hết lỗi
  images?: ProductImage[];
  attributes?: ProductAttribute[];
  highlights?: string[];
  badges?: string[];
  breadcrumbs?: any[];

  stockQty?: number;
  stockStatus?: string;
  sku?: string;
  createdAt?: string;
  isVisible?: boolean;
};
