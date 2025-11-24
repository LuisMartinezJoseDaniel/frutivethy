// components/admin/products/products-client.tsx
"use client";

import {
  type AdminProductRow,
  type LowStockProduct,
  type ProductsKpis,
} from "@/actions/get-admin-products-data";
import { Card } from "@/components/ui/card";
import { useMemo, useState } from "react";
import { LowStockAlerts } from "./low-stock-alerts";
import { ProductsFilters, type StockStatus } from "./products-filters";
import { ProductsKpiGrid } from "./products-kpi-grid";
import { ProductsTable } from "./products-table";

interface ProductsClientProps {
  products: AdminProductRow[];
  kpis: ProductsKpis;
  lowStockProducts: LowStockProduct[];
}

export function ProductsClient({
  products,
  kpis,
  lowStockProducts,
}: Readonly<ProductsClientProps>) {
  const [search, setSearch] = useState("");
  const [stockStatus, setStockStatus] = useState<StockStatus>("all");

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();

    return products.filter((p) => {
      // Filtro por texto
      const matchesSearch =
        q.length === 0 ||
        p.name.toLowerCase().includes(q) ||
        (p.sku && p.sku.toLowerCase().includes(q));

      if (!matchesSearch) return false;

      // Filtro por estado de stock
      const stock = p.stock;
      const isOutOfStock = stock === 0;
      const isLowStock = stock !== null && stock > 0 && stock <= 10;
      const isInStock = stock !== null ? stock > 0 : true; // si no gestionas stock, lo consideramos "disponible"

      switch (stockStatus) {
        case "all":
          return true;
        case "in-stock":
          return isInStock && !isOutOfStock;
        case "low-stock":
          return isLowStock;
        case "out-of-stock":
          return isOutOfStock;
        default:
          return true;
      }
    });
  }, [products, search, stockStatus]);

  const handleAddProduct = () => {
    // Aquí luego puedes redirigir a /wp-admin o a un flujo interno
    // Por ahora solo dejamos un placeholder
    console.log("Agregar producto (pendiente de implementar)");
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <ProductsFilters
        search={search}
        stockStatus={stockStatus}
        onSearchChange={setSearch}
        onStockStatusChange={setStockStatus}
        onAddProduct={handleAddProduct}
      />

      {/* KPI Grid */}
      <ProductsKpiGrid kpis={kpis} />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Products Table - Takes 2 columns */}
        <div className="lg:col-span-2">
          <Card className="p-6 bg-white border border-border">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Catálogo de productos
            </h2>
            <ProductsTable products={filteredProducts} />
          </Card>
        </div>

        {/* Low Stock Alerts - Takes 1 column */}
        <div>
          <LowStockAlerts products={lowStockProducts} />
        </div>
      </div>
    </div>
  );
}
