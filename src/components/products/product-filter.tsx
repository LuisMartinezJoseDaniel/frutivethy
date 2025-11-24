"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { ProductCard } from "./product-card";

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

interface WooCategory {
  id: number;
  name: string;
}

interface ProductsFilterProps {
  initialProducts: WooProduct[];
  initialCategories: WooCategory[];
}

type SortOption = "newest" | "price-asc" | "price-desc";

export function ProductsFilter({
  initialProducts,
  initialCategories,
}: Readonly<ProductsFilterProps>) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const filteredProducts = useMemo(() => {
    let result = initialProducts;

    // Filtro por búsqueda
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.short_description?.toLowerCase().includes(query)
      );
    }

    // Filtro por categoría
    if (selectedCategory !== "all") {
      const categoryId = Number.parseInt(selectedCategory, 10);
      result = result.filter((product) =>
        product.categories?.some((cat) => cat.id === categoryId)
      );
    }

    // Filtro por rango de precio
    result = result.filter((product) => {
      const price = Number.parseFloat(product.price || "0");
      return price >= minPrice && price <= maxPrice;
    });

    // Ordenamiento
    const sorted = [...result];
    switch (sortBy) {
      case "price-asc":
        sorted.sort(
          (a, b) =>
            Number.parseFloat(a.price || "0") -
            Number.parseFloat(b.price || "0")
        );
        break;
      case "price-desc":
        sorted.sort(
          (a, b) =>
            Number.parseFloat(b.price || "0") -
            Number.parseFloat(a.price || "0")
        );
        break;
      case "newest":
      default:
        sorted.sort((a, b) => b.id - a.id);
    }

    return sorted;
  }, [
    initialProducts,
    searchQuery,
    selectedCategory,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  const handleClearFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedCategory("all");
    setMinPrice(0);
    setMaxPrice(1000);
    setSortBy("newest");
  }, []);

  const hasActiveFilters =
    searchQuery ||
    selectedCategory !== "all" ||
    minPrice > 0 ||
    maxPrice < 1000 ||
    sortBy !== "newest";

  return (
    <div className="space-y-8">
      {/* Filtros Panel */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-6">
        <h2 className="text-xl font-semibold">Filtrar Productos</h2>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {/* Búsqueda */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Buscar</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Nombre del producto..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Categoría */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Categoría</label>
            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorías</SelectItem>
                {initialCategories.map((category) => (
                  <SelectItem key={category.id} value={String(category.id)}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Precio Mínimo */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Precio Mínimo</label>
            <Input
              type="number"
              placeholder="0"
              value={minPrice}
              onChange={(e) => setMinPrice(Number(e.target.value))}
              min="0"
            />
          </div>

          {/* Precio Máximo */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Precio Máximo</label>
            <Input
              type="number"
              placeholder="1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              min="0"
            />
          </div>
        </div>

        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          {/* Ordenamiento */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Ordenar por</label>
            <Select
              value={sortBy}
              onValueChange={(value) => setSortBy(value as SortOption)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Más nuevos</SelectItem>
                <SelectItem value="price-asc">Precio: Menor a Mayor</SelectItem>
                <SelectItem value="price-desc">
                  Precio: Mayor a Menor
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Botón Limpiar */}
          {hasActiveFilters && (
            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={handleClearFilters}
                className="w-full bg-transparent"
              >
                <X className="w-4 h-4 mr-2" />
                Limpiar Filtros
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Grid de Productos */}
      {filteredProducts.length > 0 ? (
        <>
          <p className="text-sm text-muted-foreground">
            Mostrando {filteredProducts.length} de {initialProducts.length}{" "}
            productos
          </p>
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 text-5xl">🔍</div>
          <h3 className="text-lg font-semibold mb-2">
            No encontramos productos con esos filtros
          </h3>
          <p className="text-muted-foreground mb-6">
            Intenta ajustar tus criterios de búsqueda
          </p>
          <Button onClick={handleClearFilters} variant="default">
            Limpiar Filtros
          </Button>
        </div>
      )}
    </div>
  );
}
