import api from "@/lib/woocommerce";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const WP_URL = process.env.NEXT_PUBLIC_WC_URL!;

export async function getCurrentWpUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("wp_jwt")?.value;

  if (!token) {
    throw new NextResponse("Unauthorized", { status: 401 });
  }

  const wpRes = await fetch(`${WP_URL}/wp-json/wp/v2/users/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    method: "POST", // lo tienes así funcionando
    cache: "no-store",
  });

  if (!wpRes.ok) {
    throw new NextResponse("Unauthorized", { status: 401 });
  }

  const user = await wpRes.json();
  return user;
}

export async function getCurrentWooCustomer() {
  const wpUser = await getCurrentWpUser();

  // En WooCommerce el customer_id suele ser el mismo que el user ID
  const { data: customer } = await api.get(`customers/${wpUser.id}`);

  return { wpUser, customer };
}
