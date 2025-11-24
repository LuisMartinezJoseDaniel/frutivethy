import { NextResponse } from "next/server";

const WP_URL = process.env.NEXT_PUBLIC_WC_URL!; // https://frutivethy.test o el dominio productivo

export async function POST(req: Request) {
  const { email, password } = await req.json();

  try {
    const wpRes = await fetch(`${WP_URL}/wp-json/jwt-auth/v1/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: email,
        password,
      }),
    });

    if (!wpRes.ok) {
      return NextResponse.json(
        { error: "Credenciales inválidas" },
        { status: 401 }
      );
    }

    const data = await wpRes.json();

    const res = NextResponse.json({
      user: {
        email: data.user_email,
        name: data.user_display_name,
      },
    });

    res.cookies.set("wp_jwt", data.token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Error al autenticar" }, { status: 500 });
  }
}
