import { ENV } from "../config/env";
import { http } from "./http";
import type { Product } from "../types/product";

export function getProducts(params: URLSearchParams): Promise<Product[]> {
  return http(`${ENV.API_BASE_URL}/api/products/?${params.toString()}`);
}

export function getNewProducts(): Promise<Product[]> {
  return http(`${ENV.API_BASE_URL}/api/products/new/`);
}

export function getSaleProducts(): Promise<Product[]> {
  return http(`${ENV.API_BASE_URL}/api/products/sale/`);
}

// ✅ QUAN TRỌNG: DÙNG SLUG
export function getProductDetail(slug: string): Promise<Product> {
  return http(`${ENV.API_BASE_URL}/api/products/${slug}/`);
}

export async function getRelatedProducts(
  categorySlug: string,
  excludeId: number
): Promise<Product[]> {
  const res = await fetch(
    `${ENV.API_BASE_URL}/api/products/?category=${categorySlug}`
  );
  const data = await res.json();
  return data.filter((p: Product) => p.id !== excludeId);
}


