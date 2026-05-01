import { http } from "./http";
import { ENV } from "../config/env";
 import type { Product } from "../types/product";
import type { Collection } from "../types/collection";

export function getCollections(): Promise<Collection[]> {
  return http(`${ENV.API_BASE_URL}/api/collections/`);
}

export function getCollectionProducts(id: number): Promise<Product[]> {
  return http(`${ENV.API_BASE_URL}/api/collections/${id}/products/`);
}
