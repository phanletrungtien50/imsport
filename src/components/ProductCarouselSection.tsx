// src/components/ProductCarouselSection.tsx
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "../types/product";

type Props = {
  title: string;
  fetcher: () => Promise<Product[]>;
};

export default function ProductCarouselSection({ title, fetcher }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [itemsPerView, setItemsPerView] = useState(4);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    fetcher()
      .then((data) => setProducts(data))
      .catch(console.error);
  }, [fetcher]);

  useEffect(() => {
    const update = () => {
      setItemsPerView(window.innerWidth < 768 ? 2 : 4);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (!products.length) return null;

  const total = products.length;

  const visible = Array.from(
    { length: Math.min(itemsPerView, total) },
    (_, i) => products[(startIndex + i) % total]
  );

  return (
    <section className="max-w-7xl mx-auto px-4 py-14">
      <h2 className="text-2xl md:text-3xl font-semibold text-center mb-10 uppercase">
        {title}
      </h2>

      <div className="relative">
        {/* PREV */}
        {total > itemsPerView && (
          <button
            onClick={() =>
              setStartIndex((i) => (i - itemsPerView + total) % total)
            }
            className="hidden md:flex absolute -left-12 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-orange-500 text-white text-2xl items-center justify-center hover:bg-orange-600"
          >
            ‹
          </button>
        )}

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {/* NEXT */}
        {total > itemsPerView && (
          <button
            onClick={() =>
              setStartIndex((i) => (i + itemsPerView) % total)
            }
            className="hidden md:flex absolute -right-12 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-orange-500 text-white text-2xl items-center justify-center hover:bg-orange-600"
          >
            ›
          </button>
        )}
      </div>
    </section>
  );
}
