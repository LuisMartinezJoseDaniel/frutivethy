"use client";

import { CheckoutFormValues } from "@/app/(store)/checkout/page";
import type { PaymentMethodOption } from "@/lib/woocommerce-checkout";
import { useState } from "react";
import { CheckoutForm, type ShippingOption } from "./checkout-form";

interface CheckoutClientWrapperProps {
  shippingOptions: ShippingOption[];
  paymentMethods: PaymentMethodOption[];
  defaultShippingOption: string;
  defaultPaymentMethod: string;
}

export function CheckoutClientWrapper({
  shippingOptions,
  paymentMethods,
  defaultShippingOption,
  defaultPaymentMethod,
}: Readonly<CheckoutClientWrapperProps>) {
  const [selectedShippingOption, setSelectedShippingOption] = useState(
    defaultShippingOption
  );
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState(defaultPaymentMethod);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (values: CheckoutFormValues) => {
    try {
      setIsSubmitting(true);
      setSubmitError(null);

      // Aquí creas el pedido en WooCommerce:
      // await api.post("orders", { ... });
    } catch (e) {
      console.error("Error creating order:", e);
      setSubmitError("Ocurrió un error al procesar tu pedido.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <CheckoutForm
      shippingOptions={shippingOptions}
      selectedShippingOption={selectedShippingOption}
      onShippingOptionChange={setSelectedShippingOption}
      paymentMethods={paymentMethods}
      selectedPaymentMethod={selectedPaymentMethod}
      onPaymentMethodChange={setSelectedPaymentMethod}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitError={submitError}
    />
  );
}
