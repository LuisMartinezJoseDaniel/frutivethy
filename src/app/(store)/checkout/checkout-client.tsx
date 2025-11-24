// app/checkout/checkout-client.tsx
"use client";

import { CartSummary } from "@/components/checkout/cart-summary";

import { OrderSummary } from "@/components/checkout/order-summary";
import { useCart } from "@/lib/cart-context";
import { PaymentMethodOption } from "@/lib/woocommerce-checkout";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  CheckoutForm,
  ShippingOption,
} from "../../../components/checkout/checkout-form";
import { CheckoutFormValues } from "./page";

interface CheckoutClientProps {
  shippingOptions: ShippingOption[];
  paymentMethods: PaymentMethodOption[];
  defaultShippingOption: string;
  defaultPaymentMethod: string;
}

export function CheckoutClient({
  shippingOptions,
  paymentMethods,
  defaultShippingOption,
  defaultPaymentMethod,
}: Readonly<CheckoutClientProps>) {
  const { items: cartItems, clearCart } = useCart();
  const [selectedShippingOption, setSelectedShippingOption] = useState<string>(
    defaultShippingOption
  );
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<string>(defaultPaymentMethod);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const router = useRouter();

  const shippingPrice =
    shippingOptions.find((opt) => opt.id === selectedShippingOption)?.price ??
    0;

  const handleSubmitOrder = async (formValues: CheckoutFormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Construir campos de dirección correctamente
      const address1 = formValues.exteriorNumber
        ? `${formValues.street} ${formValues.exteriorNumber}`
        : formValues.street;

      const address2Parts = [
        formValues.neighborhood,
        formValues.interiorNumber,
      ].filter(Boolean);
      const address2 = address2Parts.join(", ");

      const payload = {
        // Datos básicos de "customer" (no es customer_id)
        customer: {
          email: formValues.email,
          phone: formValues.phone,
          first_name: formValues.firstName,
          last_name: formValues.lastName,
        },
        billing: {
          first_name: formValues.firstName,
          last_name: formValues.lastName,
          address_1: address1,
          address_2: address2,
          city: formValues.city,
          state: formValues.state,
          postcode: formValues.postalCode,
          country: "MX",
          email: formValues.email,
          phone: formValues.phone,
        },
        shipping: {
          first_name: formValues.firstName,
          last_name: formValues.lastName,
          address_1: address1,
          address_2: address2,
          city: formValues.city,
          state: formValues.state,
          postcode: formValues.postalCode,
          country: "MX",
        },
        line_items: cartItems.map((item) => ({
          product_id: item.productId,
          quantity: item.quantity,
        })),
        shipping_lines: [
          {
            method_id: selectedShippingOption,
            method_title: shippingOptions.find(
              (opt) => opt.id === selectedShippingOption
            )?.label,
            total: shippingPrice.toFixed(2),
          },
        ],
        payment_method: formValues.paymentMethod,
        payment_method_title: paymentMethods.find(
          (m) => m.id === formValues.paymentMethod
        )?.label,
        customer_note: formValues.notes,

        // Opcional pero recomendable para métricas:
        // marcar como pagado si tu flujo lo asume así (COD simple, transferencia confirmada, etc.)
        // set_paid: true,
        // status: "processing", // o "completed" si para ti es venta cerrada al confirmar
      };

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Error al procesar el pedido");
      }

      router.push("/perfil/pedidos");
      clearCart();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Error al procesar el pedido"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
          <p className="mt-2 text-muted-foreground">Completa tu compra</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
          {/* Left column: Cart + Forms */}
          <div className="space-y-6">
            <CartSummary />

            <CheckoutForm
              shippingOptions={shippingOptions}
              selectedShippingOption={selectedShippingOption}
              onShippingOptionChange={setSelectedShippingOption}
              paymentMethods={paymentMethods}
              selectedPaymentMethod={selectedPaymentMethod}
              onPaymentMethodChange={setSelectedPaymentMethod}
              onSubmit={handleSubmitOrder}
              isSubmitting={isSubmitting}
              submitError={submitError}
            />
          </div>

          {/* Right column: Order Summary (sticky on desktop) */}
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <OrderSummary shippingPrice={shippingPrice} currency="MXN" />
          </div>
        </div>
      </div>
    </main>
  );
}
