import api from "@/lib/woocommerce";
import type { Metadata } from "next";

import { ProductsFilter } from "@/components/products/product-filter";
import { ProductSkeleton } from "@/components/products/product-skeleton";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Nuestros Productos | FRÜVETHY",
  description:
    "Frutas liofilizadas FRÜVETHY, listas para disfrutar. Productos naturales y deliciosos.",
};

interface WooProduct {
  id: number;
  name: string;
  price: string;
  images: Array<{
    id: number;
    src: string;
    alt: string;
  }>;
  short_description: string;
  description: string;
  categories: Array<{
    id: number;
    name: string;
  }>;
  slug: string;
}

async function getProducts(): Promise<WooProduct[]> {
  try {
    const response = await api.get("products", {
      per_page: 100,
      status: "publish",
    });
    return response.data || [];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

async function getCategories() {
  try {
    const response = await api.get("products/categories", {
      per_page: 50,
      hide_empty: true,
    });
    return response.data || [];
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

async function ProductsContent() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <ProductsFilter initialProducts={products} initialCategories={categories} />
  );
}

export default function ProductsPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2 text-balance">
            Nuestros Productos
          </h1>
          <p className="text-lg text-muted-foreground">
            Frutas liofilizadas FRÜVETHY, listas para disfrutar
          </p>
        </div>

        {/* Contenido con Suspense */}
        <Suspense
          fallback={
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          }
        >
          <ProductsContent />
        </Suspense>
      </div>
    </main>
  );
}
