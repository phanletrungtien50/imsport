 import { ENV } from "../config/env";
import type { Brand } from "../types/brand";
import { http } from "./http";
 
export function getBrands(): Promise<Brand[]> {
  return http<Brand[]>(`${ENV.API_BASE_URL}/api/brands/`);
}
