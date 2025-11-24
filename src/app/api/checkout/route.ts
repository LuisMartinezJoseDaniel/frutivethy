// app/api/checkout/route.ts
import api from "@/lib/woocommerce";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const WP_URL = process.env.NEXT_PUBLIC_WC_URL!;

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const cookieStore = await cookies();
    const token = cookieStore.get("wp_jwt")?.value;

    let customerId: number | null = null;
    let user = null;

    if (token) {
      const wpRes = await fetch(`${WP_URL}/wp-json/wp/v2/users/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        method: "POST",
        cache: "no-store",
      });

      if (wpRes.ok) {
        user = await wpRes.json();
        customerId = user.id;
      }
    }

    const payload = {
      ...body,
      // Opcional: forzar status inicial
      // status: "processing",
      // set_paid: true,
    };

    if (customerId) {
      payload.customer_id = customerId;
    }

    const { data: order } = await api.post("orders", payload);

    if (customerId && body.billing) {
      try {
        await api.put(`customers/${customerId}`, {
          billing: {
            ...body.billing,
          },
        });
      } catch (e) {
        console.warn("No se pudo actualizar billing del cliente", e);
      }
    }

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error("Error creando pedido", error);
    return NextResponse.json(
      { error: "No se pudo crear el pedido" },
      { status: 500 }
    );
  }
}
