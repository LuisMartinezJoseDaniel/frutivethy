import api from "@/lib/woocommerce";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const WP_URL = process.env.NEXT_PUBLIC_WC_URL!;

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("wp_jwt")?.value;

  if (!token) {
    return NextResponse.json({ user: null }, { status: 401 });
  }
  const wpRes = await fetch(`${WP_URL}/wp-json/wp/v2/users/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    method: "POST",
    cache: "no-store",
  });

  if (!wpRes.ok) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  const user = await wpRes.json();

  const customerId = user.id;
  try {
    const { data } = await api.get("orders", {
      customer: customerId,
      per_page: 20,
      orderby: "date",
      order: "desc",
    });

    return NextResponse.json({
      user,
      orders: data,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { user: null, error: "Failed to load user" },
      { status: 500 }
    );
  }
}
