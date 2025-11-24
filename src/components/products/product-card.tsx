"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useCart } from "@/lib/cart-context";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { WooProduct } from "../ProductsSection";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

interface ProductCardProps {
  product: WooProduct;
}

export function ProductCard({ product }: Readonly<ProductCardProps>) {
  const { addToCart } = useCart();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const imageUrl = product.images?.[0]?.src || "/generic-product-display.png";
  const imageAlt = product.images?.[0]?.alt || product.name || "Producto";
  const description =
    product.short_description || product.description || "Producto FRÜVETHY";
  const category = product.categories?.[0]?.name || "Producto";
  const price = Number.parseFloat(product.price || "0");

  // Limpia HTML tags si existen
  const cleanDescription = description
    .replace(/<[^>]*>/g, "")
    .substring(0, 100)
    .concat("...");

  return (
    <Dialog key={product.id}>
      <DialogTrigger asChild>
        <Card className="cursor-pointer group overflow-hidden bg-card text-card-foreground rounded-xl shadow-sm border border-border hover:shadow-md transition-shadow">
          {/* Imagen */}
          <div className="relative overflow-hidden bg-muted h-64">
            <Image
              src={imageUrl || "/placeholder.svg"}
              alt={imageAlt}
              width={800}
              height={800}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>

          {/* Contenido */}
          <CardContent className="p-4 space-y-3">
            {/* Categoría */}
            {category && (
              <Badge variant="secondary" className="w-fit">
                {category}
              </Badge>
            )}

            {/* Nombre */}
            <h3 className="font-semibold text-lg line-clamp-2 leading-tight">
              {product.name}
            </h3>

            {/* Descripción */}
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {cleanDescription}
            </p>

            {/* Precio */}
            <div className="text-2xl font-bold text-primary">
              ${price.toFixed(2)} MXN
            </div>
          </CardContent>

          {/* Botón */}
          <CardFooter className="p-4 pt-0">
            <Button
              onClick={() => {
                setIsAddingToCart(true);
                addToCart(
                  {
                    productId: product.id,
                    name: product.name,
                    price: Number(product.price),
                    imageUrl: imageUrl,
                  },
                  1
                );
                setIsAddingToCart(false);
              }}
              disabled={isAddingToCart}
              className="w-full bg-primary text-primary-foreground hover:opacity-90 cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              {isAddingToCart ? "Agregando..." : "Agregar al carrito"}
            </Button>
          </CardFooter>
        </Card>
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-foreground">
            {product.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="aspect-video overflow-hidden rounded-lg">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1280}
              height={720}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-primary/10 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Precio</p>
              <p className="text-2xl font-bold text-primary">
                ${price.toFixed(2)} MXN
              </p>
            </div>
            {/* Si luego guardas peso/contenido en atributos,
                          aquí puedes mapearlo. Por ahora un placeholder. */}
            <div className="bg-secondary/10 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Contenido</p>
              <p className="text-2xl font-bold text-secondary">
                {/* aquí luego puedes leer de product.attributes */}
                100g aprox.
              </p>
            </div>
          </div>

          {/* Aquí usamos directamente el HTML que ya pusiste en WooCommerce */}
          <div
            className="prose prose-sm md:prose-base max-w-none"
            dangerouslySetInnerHTML={{
              __html: product.description,
            }}
          />

          <Button
            size="lg"
            className="w-full text-lg cursor-pointer"
            onClick={() =>
              addToCart(
                {
                  productId: product.id,
                  name: product.name,
                  price: Number(product.price),
                  imageUrl: imageUrl,
                },
                1
              )
            }
          >
            Agregar al carrito
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
