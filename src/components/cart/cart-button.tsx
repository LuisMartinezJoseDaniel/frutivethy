"use client";

import { useCart } from "@/lib/cart-context";
import { ShoppingCart } from "lucide-react";

interface CartButtonProps {
  onClick: () => void;
}

export function CartButton({ onClick }: CartButtonProps) {
  const { items } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <button
      onClick={onClick}
      className="relative p-2 hover:bg-secondary/10 rounded-lg transition-all duration-200 hover:opacity-80"
      aria-label="Abrir carrito"
    >
      <ShoppingCart className="w-6 h-6 text-foreground" />
      {totalItems > 0 && (
        <span className="absolute top-0 right-0 bg-destructive text-destructive-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </button>
  );
}
