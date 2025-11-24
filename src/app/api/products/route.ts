import api from "@/lib/woocommerce";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await api.get("products", {
      status: "publish",
      per_page: 50, // ajusta si necesitas más
    });

    return NextResponse.json(response.data);
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Unexpected error fetching products" },
      { status: 500 }
    );
  }
}
