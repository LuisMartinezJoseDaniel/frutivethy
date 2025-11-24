"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ProductCard } from "./products/product-card";

export interface WooProduct {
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
const ProductsSection = () => {
  const [products, setProducts] = useState<WooProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) {
          console.error("Error fetching products");
          return;
        }
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section id="productos" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <p className="text-center text-muted-foreground">
            Cargando productos...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="productos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Nuestros productos
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Descubre nuestra línea completa de alimentos liofilizados: snacks
            saludables, tisanas, granolas, sales infusionadas y más
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {products.map((product) => {
            return <ProductCard key={product.id} product={product} />;
          })}
        </div>

        <div className="text-center">
          <Link
            href={"/productos"}
            className="text-lg px-10 py-6 rounded-full shadow-lg bg-primary text-primary-foreground font-semibold hover:shadow-xl transition-shadow"
          >
            Ver catálogo completo
          </Link>
        </div>

        <div className="mt-20 bg-card rounded-3xl p-8 md:p-12 shadow-lg max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-6 text-foreground">
            ¿Por qué elegir nuestros productos?
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">🌱</div>
              <h4 className="font-bold text-lg mb-2 text-card-foreground">
                100% naturales
              </h4>
              <p className="text-muted-foreground">
                Solo frutas y verduras, sin aditivos ni conservadores
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">💪</div>
              <h4 className="font-bold text-lg mb-2 text-card-foreground">
                Más del 95% de nutrientes
              </h4>
              <p className="text-muted-foreground">
                La liofilización preserva vitaminas y minerales
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🍯</div>
              <h4 className="font-bold text-lg mb-2 text-card-foreground">
                Sin azúcar añadida
              </h4>
              <p className="text-muted-foreground">
                La dulzura viene naturalmente de las frutas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
