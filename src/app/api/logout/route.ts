// app/api/logout/route.ts
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();

  const token = cookieStore.get("wp_jwt")?.value;

  const res = NextResponse.json(
    { success: true, message: "Logged out" },
    { status: 200 }
  );

  res.cookies.set("wp_jwt", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return res;
}
