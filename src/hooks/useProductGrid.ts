// src/hooks/useProductGrid.ts
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts } from "../api/product.api";
import type { Product } from "../types/product";

export function useProductGrid(categorySlug: string) {
  const [params] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);

      // ✅ CLONE params (KHÔNG mutate params gốc)
      const query = new URLSearchParams(params.toString());

      // ✅ category từ URL param
      if (categorySlug) {
        query.set("category", categorySlug);
      } else {
        query.delete("category");
      }

      // ✅ page (backend chưa paginate nhưng FE vẫn giữ state)
      const currentPage = Number(query.get("page") || 1);
      setPage(currentPage);

      try {
        const data = await getProducts(query); // ✅ ĐÚNG KIỂU
        setProducts(data);
      } catch (err) {
        console.error("Fetch products error", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categorySlug, params]);

  return {
    products,
    page,
    totalPages: 1, // backend chưa paginate
    loading,
  };
}
