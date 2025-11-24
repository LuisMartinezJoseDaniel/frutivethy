"use client";

import { useState } from "react";
import { CartButton } from "./cart-button";
import { CartSidebar } from "./cart-sidebar";

export function CartDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <CartButton onClick={() => setOpen(true)} />
      <CartSidebar open={open} onOpenChange={setOpen} />
    </>
  );
}
