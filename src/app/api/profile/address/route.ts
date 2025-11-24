import api from "@/lib/woocommerce";
import { NextResponse } from "next/server";
import { getCurrentWooCustomer } from "../_utils";

interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export async function GET() {
  try {
    const { customer } = await getCurrentWooCustomer();

    const address: ShippingAddress = {
      street: customer.shipping?.address_1 ?? "",
      city: customer.shipping?.city ?? "",
      state: customer.shipping?.state ?? "",
      zipCode: customer.shipping?.postcode ?? "",
      country: customer.shipping?.country ?? "MX",
    };

    return NextResponse.json({ address });
  } catch (error) {
    console.error("Error obteniendo dirección", error);
    return NextResponse.json(
      { error: "No se pudo obtener la dirección" },
      { status: 500 }
    );
  }
}

// PUT → actualizar billing + shipping del customer
export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as ShippingAddress;
    const { customer } = await getCurrentWooCustomer();

    const { street, city, state, zipCode, country } = body;

    // Actualizamos billing y shipping para que queden sincronizados
    await api.put(`customers/${customer.id}`, {
      billing: {
        address_1: street,
        city,
        state,
        postcode: zipCode,
        country,
      },
      shipping: {
        address_1: street,
        city,
        state,
        postcode: zipCode,
        country,
      },
    });

    return NextResponse.json({ address: body });
  } catch (error) {
    console.error("Error actualizando dirección", error);
    return NextResponse.json(
      { error: "No se pudo actualizar la dirección" },
      { status: 500 }
    );
  }
}
