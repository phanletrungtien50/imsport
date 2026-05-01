import { useParams, useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

import FilterSidebar from "../components/FilterSidebar";
import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination";
import GridHeader from "../components/GridHeader";
import Breadcrumb from "../components/Breadcrumb";

import { useProductGrid } from "../hooks/useProductGrid";
import { getBrands } from "../api/brand.api";
import { getCategoryTree } from "../api/category.api";

import type { Brand } from "../types/brand";
import type { CategoryNode } from "../types/category";
import { findCategoryPath } from "../utils/categoryTree";

export default function ProductGridPage() {
  const { slug } = useParams<{ slug: string }>();
  const [params, setParams] = useSearchParams();

  /* ================= CATEGORY TREE ================= */
  const [categoryTree, setCategoryTree] = useState<CategoryNode[]>([]);

  useEffect(() => {
    getCategoryTree().then(setCategoryTree).catch(console.error);
  }, []);

  const categoryPath = useMemo(
    () => findCategoryPath(categoryTree, slug),
    [categoryTree, slug]
  );

  const title =
    categoryPath.length > 0
      ? categoryPath[categoryPath.length - 1].name.toUpperCase()
      : "SẢN PHẨM";

  /* ================= FILTER FROM URL ================= */
  const selectedSizes = useMemo(
    () => params.get("size")?.split(",") || [],
    [params]
  );

  const selectedBrands = useMemo(
    () => params.get("brand")?.split(",") || [],
    [params]
  );

  const [minPrice, setMinPrice] = useState("0");
  const [maxPrice, setMaxPrice] = useState("20000000");

  useEffect(() => {
    const price = params.get("price");
    if (price?.includes(":")) {
      const [min, max] = price.split(":");
      setMinPrice(min);
      setMaxPrice(max);
    }
  }, [params]);

  /* ================= FILTER ACTIONS ================= */
  const toggleSize = (size: string) => {
    const next = selectedSizes.includes(size)
      ? selectedSizes.filter((s) => s !== size)
      : [...selectedSizes, size];

    next.length ? params.set("size", next.join(",")) : params.delete("size");
    params.delete("page");
    setParams(params);
  };

  const toggleBrand = (brandSlug: string) => {
    const next = selectedBrands.includes(brandSlug)
      ? selectedBrands.filter((b) => b !== brandSlug)
      : [...selectedBrands, brandSlug];

    next.length
      ? params.set("brand", next.join(","))
      : params.delete("brand");

    params.delete("page");
    setParams(params);
  };

  const onApplyFilters = () => {
    if (+minPrice > +maxPrice) return;
    params.set("price", `${minPrice}:${maxPrice}`);
    params.delete("page");
    setParams(params);
  };

  const onNavigate = (categorySlug: string) => {
    window.location.href = `/category/${categorySlug}`;
  };

  /* ================= DATA ================= */
  const [brands, setBrands] = useState<Brand[]>([]);
  useEffect(() => {
    getBrands().then(setBrands).catch(console.error);
  }, []);

  const { products, page, totalPages } = useProductGrid(slug || "");

  /* ================= RENDER ================= */
  return (
    <>
     <div className="container mx-auto mt-4"> 
       {/* Breadcrumb */}
        <Breadcrumb path={categoryPath} />
     </div>
    <div className="container mx-auto flex gap-8">
      
      <FilterSidebar
        slug={slug}
        onNavigate={onNavigate}
        selectedSizes={selectedSizes}
        toggleSize={toggleSize}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        brands={brands}
        selectedBrands={selectedBrands}
        toggleBrand={toggleBrand}
        onApplyFilters={onApplyFilters}
      />

      <div className="flex-1">
      

        {/* Grid Header */}
        <GridHeader title={title} total={products.length} />

        {/* Products */}
        <ProductGrid products={products} />

        {/* Pagination */}
        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={(p) => {
            params.set("page", String(p));
            setParams(params);
          }}
        />
      </div>
    </div>
    </>
  );
}
