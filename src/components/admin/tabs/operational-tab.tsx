"use client";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { OperationalData } from "@/interfaces/operational-data";
import { AlertCircle } from "lucide-react";
import { RecentOrdersTable } from "../tables/recent-orders-table";

interface Props {
  operationalData: OperationalData;
}

export function OperationalTab({ operationalData }: Readonly<Props>) {
  const { alerts, recentOrders } = operationalData;

  return (
    <div className="space-y-6">
      {/* Low Stock Alerts */}
      <div className="bg-white border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-orange-500" />
          Productos con existencias bajas
        </h3>

        {alerts.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No hay productos con existencias bajas 🎉
          </p>
        ) : (
          <div className="space-y-2">
            {alerts.map((product) => (
              <Alert
                key={product.name}
                className="bg-orange-50 border-orange-200"
              >
                <AlertDescription className="text-sm">
                  <strong>{product.name}</strong> tiene pocas existencias (
                  {product.stock} unidades restantes
                  {product.threshold && `, umbral ${product.threshold}`})
                </AlertDescription>
              </Alert>
            ))}
          </div>
        )}
      </div>

      {/* Recent Orders Table */}
      <RecentOrdersTable orders={recentOrders} />
    </div>
  );
}
