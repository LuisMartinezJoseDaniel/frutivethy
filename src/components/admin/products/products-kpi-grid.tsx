// components/admin/products/products-kpi-grid.tsx
"use client";

import type { ProductsKpis } from "@/actions/get-admin-products-data";
import { Card } from "@/components/ui/card";

interface ProductsKpiGridProps {
  kpis: ProductsKpis;
}

export function ProductsKpiGrid({ kpis }: Readonly<ProductsKpiGridProps>) {
  const { totalProducts, activeProducts, lowStockCount, outOfStockCount } =
    kpis;

  const kpiData = [
    {
      label: "Total de productos",
      value: totalProducts.toLocaleString("es-MX"),
    },
    {
      label: "Productos activos",
      value: activeProducts.toLocaleString("es-MX"),
    },
    {
      label: "Bajo stock (≤10)",
      value: lowStockCount.toLocaleString("es-MX"),
    },
    {
      label: "Sin stock",
      value: outOfStockCount.toLocaleString("es-MX"),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpiData.map((kpi) => (
        <Card key={kpi.label} className="p-4 bg-white border border-border">
          <p className="text-sm text-muted-foreground">{kpi.label}</p>
          <p className="text-2xl font-bold text-foreground mt-2">{kpi.value}</p>
        </Card>
      ))}
    </div>
  );
}
