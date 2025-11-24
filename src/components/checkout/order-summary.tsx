"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart-context";

interface OrderSummaryProps {
  shippingPrice: number;
  currency?: string;
}

export function OrderSummary({
  shippingPrice,
  currency = "MXN",
}: Readonly<OrderSummaryProps>) {
  const { items: cartItems, subtotal } = useCart();

  const total = subtotal + shippingPrice;

  return (
    <Card className="bg-card border border-border">
      <CardHeader>
        <CardTitle>Resumen del pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Items Summary */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              Artículos ({cartItems.length})
            </span>
            <span className="font-medium text-foreground">
              $
              {subtotal.toLocaleString("es-MX", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              {currency}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Envío</span>
            <span className="font-medium text-foreground">
              $
              {shippingPrice.toLocaleString("es-MX", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              {currency}
            </span>
          </div>
        </div>

        <Separator />

        {/* Total */}
        <div className="flex justify-between">
          <span className="text-lg font-semibold text-foreground">Total</span>
          <span className="text-lg font-semibold text-foreground">
            $
            {total.toLocaleString("es-MX", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{" "}
            {currency}
          </span>
        </div>

        {/* Cart Items Breakdown */}
        <Separator />
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-foreground">Detalles</h4>
          {cartItems.map((item) => (
            <div
              key={item.productId}
              className="flex justify-between text-xs text-muted-foreground"
            >
              <span>
                {item.name} x{item.quantity}
              </span>
              <span>
                $
                {(item.price * item.quantity).toLocaleString("es-MX", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
