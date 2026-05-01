import { useEffect, useState } from "react";
import type { Collection } from "../types/collection";
import type { Product } from "../types/product";
import {
  getCollections,
  getCollectionProducts,
} from "../api/collection.api";
import CollectionProductCard from "./CollectionProductCard";
 
export function CollectionsSection() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [productsByCollection, setProductsByCollection] =
    useState<Record<number, Product[]>>({});

  useEffect(() => {
    async function loadData() {
      try {
        const collectionsData = await getCollections();
        setCollections(collectionsData);

        collectionsData.forEach(async (collection) => {
          const products = await getCollectionProducts(collection.id);

          setProductsByCollection((prev) => ({
            ...prev,
            [collection.id]: products,
          }));
        });
      } catch (err) {
        console.error(err);
      }
    }

    loadData();
  }, []);

  return (
    <section className="bg-white">
      {collections.map((collection) => {
        const products = productsByCollection[collection.id];

        // chưa đủ 6 sp → chưa render
        if (!products || products.length !== 6) return null;

        return (
          <div
            key={collection.id}
            className="max-w-7xl mx-auto px-4 py-12"
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-center mb-8">
              {collection.name}
            </h2>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* ẢNH COLLECTION */}
              <div className="flex justify-center">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="max-w-md object-contain"
                />
              </div>

              {/* 6 SẢN PHẨM */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {products.map((product) => (
                  <CollectionProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
