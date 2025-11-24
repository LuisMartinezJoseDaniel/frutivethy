// components/admin/products/products-filters.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";

export type StockStatus = "all" | "in-stock" | "low-stock" | "out-of-stock";

interface ProductsFiltersProps {
  search: string;
  stockStatus: StockStatus;
  onSearchChange: (value: string) => void;
  onStockStatusChange: (value: StockStatus) => void;
  onAddProduct?: () => void;
}

export function ProductsFilters({
  search,
  stockStatus,
  onSearchChange,
  onStockStatusChange,
  onAddProduct,
}: Readonly<ProductsFiltersProps>) {
  const stockOptions: { value: StockStatus; label: string }[] = [
    { value: "all", label: "Todos" },
    { value: "in-stock", label: "En stock" },
    { value: "low-stock", label: "Bajo stock" },
    { value: "out-of-stock", label: "Sin stock" },
  ];

  return (
    <Card className="p-4 bg-white border border-border">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex-1 max-w-xs">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre o SKU..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <div className="flex gap-2">
            {stockOptions.map((option) => (
              <Button
                key={option.value}
                variant={stockStatus === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => onStockStatusChange(option.value)}
                className="text-xs"
              >
                {option.label}
              </Button>
            ))}
          </div>

          <Button
            size="sm"
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
            type="button"
            onClick={onAddProduct}
          >
            <Plus className="w-4 h-4 mr-2" />
            Agregar
          </Button>
        </div>
      </div>
    </Card>
  );
}
