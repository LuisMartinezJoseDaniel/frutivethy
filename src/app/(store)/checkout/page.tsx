// app/checkout/page.tsx (SERVER COMPONENT - sin "use client")

import {
  getPaymentMethods,
  getShippingOptions,
} from "@/lib/woocommerce-checkout";
import { CheckoutClient } from "./checkout-client";

export type CheckoutFormValues = {
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  street: string;
  exteriorNumber: string;
  interiorNumber?: string;
  neighborhood: string;
  city: string;
  state: string;
  postalCode: string;
  shippingOptionId: string;
  paymentMethod: string;
  notes?: string;
};

export default async function CheckoutPage() {
  const [shippingOptions, paymentMethods] = await Promise.all([
    getShippingOptions(),
    getPaymentMethods(),
  ]);

  const defaultShippingOption = shippingOptions[0]?.id ?? "";
  const defaultPaymentMethod = paymentMethods[0]?.id ?? "";

  return (
    <CheckoutClient
      shippingOptions={shippingOptions}
      paymentMethods={paymentMethods}
      defaultShippingOption={defaultShippingOption}
      defaultPaymentMethod={defaultPaymentMethod}
    />
  );
}
