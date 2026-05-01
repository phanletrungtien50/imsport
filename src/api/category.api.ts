import { ENV } from "../config/env";
import type { CategoryNode } from "../types/category";

export async function getCategoryTree(): Promise<CategoryNode[]> {
  const res = await fetch(`${ENV.API_BASE_URL}/api/categories/tree`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}