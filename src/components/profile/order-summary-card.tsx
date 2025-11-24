"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShoppingBag } from "lucide-react";

interface OrderSummaryCardProps {
  totalOrders: number;
  lastOrderDate: string | null;
}

export default function OrderSummaryCard({
  totalOrders,
  lastOrderDate,
}: OrderSummaryCardProps) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Sin pedidos";
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-primary" />
          Resumen de Pedidos
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Información de tus compras
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-6">
          {/* Total Orders */}
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Pedidos Totales
            </p>
            <p className="text-3xl font-bold text-primary">{totalOrders}</p>
          </div>

          {/* Last Order */}
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Último Pedido
            </p>
            <p className="text-sm text-foreground font-semibold">
              {formatDate(lastOrderDate)}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6">
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            Ver Todos los Pedidos
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
