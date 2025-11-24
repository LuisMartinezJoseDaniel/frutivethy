"use client";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-context";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CartSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CartSidebar({ open, onOpenChange }: CartSidebarProps) {
  const { items, subtotal, removeFromCart, updateQuantity } = useCart();

  const handleCheckout = () => {
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:w-[420px] flex flex-col">
        <SheetHeader className="border-b border-border pb-4">
          <SheetTitle className="text-2xl font-bold text-foreground">
            Tu carrito
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <div className="text-center">
              <p className="text-muted-foreground text-lg mb-2">
                Tu carrito está vacío
              </p>
              <p className="text-muted-foreground text-sm">
                Agrega frutas liofilizadas deliciosas a tu carrito
              </p>
            </div>
            <Button
              onClick={() => onOpenChange(false)}
              className="cursor-pointer"
            >
              Seguir comprando
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6 py-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex gap-4 pb-4 border-b border-border last:border-0"
                  >
                    {item.imageUrl && (
                      <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                        <Image
                          src={item.imageUrl || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1 flex flex-col">
                      <h4 className="font-semibold text-foreground text-sm mb-1">
                        {item.name}
                      </h4>
                      <p className="text-primary font-bold mb-3">
                        ${item.price.toFixed(2)} MXN
                      </p>

                      <div className="flex items-center gap-2 mb-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          className="p-1 hover:bg-secondary/20 rounded transition-all duration-200"
                          aria-label="Disminuir cantidad"
                        >
                          <Minus className="w-4 h-4 text-foreground" />
                        </button>
                        <span className="w-8 text-center text-foreground font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          className="p-1 hover:bg-secondary/20 rounded transition-all duration-200"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus className="w-4 h-4 text-foreground" />
                        </button>
                      </div>

                      <div className="flex justify-between items-center">
                        <p className="text-sm text-muted-foreground">
                          Subtotal: ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="p-1 hover:bg-destructive/20 rounded transition-all duration-200"
                          aria-label="Eliminar del carrito"
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="border-t border-border pt-4 space-y-4 mt-4">
              <div className="bg-secondary/5 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Subtotal</p>
                <p className="text-2xl font-bold text-primary">
                  ${subtotal.toFixed(2)} MXN
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  En el checkout verás el costo de envío.
                </p>
              </div>

              <Link href="/checkout" onClick={handleCheckout} className="block">
                <Button size="lg" className="w-full cursor-pointer">
                  Ir al checkout
                </Button>
              </Link>

              <Button
                variant="outline"
                size="lg"
                onClick={() => onOpenChange(false)}
                className="w-full cursor-pointer"
              >
                Seguir comprando
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
