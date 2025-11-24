import api from "@/lib/woocommerce";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password, firstName, lastName } = body;

    if (!email || !password || !firstName || !lastName) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios" },
        { status: 400 }
      );
    }

    // Puedes usar el correo como username o la parte antes del @
    const username = email.split("@")[0];

    // Crear cliente en WooCommerce
    const { data: customer } = await api.post("customers", {
      email,
      first_name: firstName,
      last_name: lastName,
      username,
      password,
    });

    // customer tendrá rol "customer" por defecto
    return NextResponse.json(
      {
        message: "Usuario registrado correctamente",
        customer,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Error en /api/register", error);

    // Errores comunes: email/username ya registrado
    let errorMessage = "No se pudo crear el usuario. Verifica los datos.";

    if (typeof error === "object" && error !== null) {
      const e = error as { response?: { data?: { message?: unknown } } };
      const maybeMessage = e.response?.data?.message;
      if (typeof maybeMessage === "string") {
        errorMessage = maybeMessage;
      }
    }

    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
