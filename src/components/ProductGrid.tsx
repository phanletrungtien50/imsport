// src/components/ProductGrid.tsx
import ProductGridCard from "./ProductGridCard"
import type { Product } from "../types/product"

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {products.map(p => (
        <ProductGridCard key={p.id} product={p} />
      ))}
    </div>
  )
}
