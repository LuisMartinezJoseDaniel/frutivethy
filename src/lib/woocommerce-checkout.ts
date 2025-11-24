// lib/woocommerce-checkout.ts
import type { ShippingOption } from "@/components/checkout/checkout-form";
import api from "./woocommerce";

type WooShippingZone = {
  id: number;
  name: string;
};

type WooShippingMethod = {
  id: string; // "flat_rate", "free_shipping", etc.
  instance_id: number;
  title: string;
  enabled: boolean;
  method_description?: string;
  settings?: {
    cost?: {
      value: string; // "99.00"
    };
  };
};

type WooPaymentGateway = {
  id: string; // "cod", "stripe", etc.
  title: string;
  description: string;
  enabled: boolean;
};

export type PaymentMethodOption = {
  id: string; // id real de Woo ("cod", "stripe", etc.)
  label: string;
  description?: string;
};

export async function getShippingOptions(): Promise<ShippingOption[]> {
  const { data: zones } = (await api.get("shipping/zones")) as {
    data: WooShippingZone[];
  };

  const zone =
    zones.find((z) => z.name === "México") ??
    zones.find((z) => z.id !== 0) ??
    zones[0];

  const zoneId = zone.id;

  const { data: methods } = (await api.get(
    `shipping/zones/${zoneId}/methods`
  )) as { data: WooShippingMethod[] };

  return methods
    .filter((m) => m.enabled)
    .map((m) => {
      const cost = Number(m.settings?.cost?.value ?? "0");

      return {
        id: m.id, // usamos el id del método como id (flat_rate, free_shipping...)
        label: m.title,
        description: m.method_description,
        price: cost,
        estimatedDays: undefined,
      } satisfies ShippingOption;
    });
}

export async function getPaymentMethods(): Promise<PaymentMethodOption[]> {
  const { data } = (await api.get("payment_gateways")) as {
    data: WooPaymentGateway[];
  };

  return data
    .filter((g) => g.enabled)
    .map((g) => {
      let label = g.title;
      let description = g.description;

      if (g.id === "cod") {
        label = "Efectivo / Pago contra entrega";
        description =
          "Paga en efectivo al recibir tu pedido o al recogerlo en tienda.";
      }

      if (g.id.startsWith("stripe")) {
        label = "Pago en línea (Stripe)";
        description =
          "Paga con tarjeta de crédito o débito a través de Stripe (procesado por WooCommerce).";
      }

      return {
        id: g.id,
        label,
        description,
      };
    });
}
