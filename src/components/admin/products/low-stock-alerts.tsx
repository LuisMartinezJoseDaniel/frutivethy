"use client";

import type { LowStockProduct } from "@/actions/get-admin-products-data";
import { Card } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

interface LowStockAlertsProps {
  products: LowStockProduct[];
}

export function LowStockAlerts({ products }: Readonly<LowStockAlertsProps>) {
  const outOfStock = products.filter((p) => p.stock === 0);
  const lowStock = products.filter(
    (p) => p.stock > 0 && p.stock <= p.threshold
  );

  return (
    <div className="space-y-3">
      {/* Out of Stock Alert */}
      {outOfStock.length > 0 && (
        <Card className="p-4 bg-red-50 border border-red-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-red-900 text-sm">Sin stock</h3>
              <p className="text-xs text-red-700 mt-1">
                {outOfStock.length} productos
              </p>
              <div className="space-y-1 mt-2">
                {outOfStock.map((product) => (
                  <div key={product.id} className="text-xs text-red-800">
                    • {product.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Low Stock Alert */}
      {lowStock.length > 0 && (
        <Card className="p-4 bg-yellow-50 border border-yellow-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-yellow-900 text-sm">
                Bajo stock
              </h3>
              <p className="text-xs text-yellow-700 mt-1">
                {lowStock.length} productos
              </p>
              <div className="space-y-1 mt-2">
                {lowStock.map((product) => (
                  <div key={product.id} className="text-xs text-yellow-800">
                    • {product.name} ({product.stock} unidades)
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}

      {products.length === 0 && (
        <Card className="p-4 border border-border">
          <p className="text-sm text-muted-foreground">
            No hay productos con bajo stock 🎉
          </p>
        </Card>
      )}
    </div>
  );
}
