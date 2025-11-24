import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  const isProfileRoute = pathname.startsWith("/perfil");
  const isAdminRoute = pathname.startsWith("/admin");
  const isCheckoutRoute = pathname.startsWith("/checkout");
  const isLoginRoute = pathname.startsWith("/login");

  const isProtectedRoute = isProfileRoute || isAdminRoute || isCheckoutRoute;

  // 1) Caso especial: /login
  if (isLoginRoute) {
    const apiMeUrl = new URL("/api/me", req.url);

    const meRes = await fetch(apiMeUrl.toString(), {
      headers: {
        cookie: req.headers.get("cookie") ?? "",
      },
      cache: "no-store",
    });

    // Si no está autenticado → que vea la página de login normal
    if (!meRes.ok) {
      return NextResponse.next();
    }

    const data = await meRes.json();
    const user = data.user;

    // Sin usuario → dejarlo en /login
    if (!user) {
      return NextResponse.next();
    }

    // Ya autenticado → redirigir a "from" o al home
    const from = searchParams.get("from") || "/";
    const redirectUrl = new URL(from, req.url);
    return NextResponse.redirect(redirectUrl);
  }

  // 2) Si no es ruta protegida, dejar pasar
  if (!isProtectedRoute) {
    return NextResponse.next();
  }

  // 3) Para rutas protegidas (perfil/admin/checkout), validar sesión
  const apiMeUrl = new URL("/api/me", req.url);

  const meRes = await fetch(apiMeUrl.toString(), {
    headers: {
      cookie: req.headers.get("cookie") ?? "",
    },
    cache: "no-store",
  });

  // No autenticado → mandar a /login con ?from
  if (!meRes.ok) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const data = await meRes.json();
  const user = data.user;

  if (!user) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 4) Validación extra para /admin
  if (isAdminRoute) {
    const roles: string[] = user.roles ?? [];
    const isAdmin =
      roles.includes("administrator") ||
      user.extra_capabilities?.administrator === true ||
      user.is_super_admin === true;

    if (!isAdmin) {
      const homeUrl = new URL("/", req.url);
      return NextResponse.redirect(homeUrl);
    }
  }

  // 5) /perfil y /checkout: con estar logueado basta
  return NextResponse.next();
}

export const config = {
  matcher: ["/perfil/:path*", "/admin/:path*", "/checkout/:path*", "/login"],
};
