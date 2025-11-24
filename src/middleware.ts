import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isProfileRoute = pathname.startsWith("/perfil");
  const isAdminRoute = pathname.startsWith("/admin");
  const isCheckoutRoute = pathname.startsWith("/checkout");

  // Solo protegemos estas rutas
  if (!isProfileRoute && !isAdminRoute && !isCheckoutRoute) {
    return NextResponse.next();
  }

  // Llamamos a /api/me para saber si hay usuario autenticado
  const apiMeUrl = new URL("/api/me", req.url);

  const meRes = await fetch(apiMeUrl.toString(), {
    headers: {
      cookie: req.headers.get("cookie") ?? "",
    },
    cache: "no-store",
  });

  // Si /api/me devuelve 401 o error → redirigimos a login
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

  // Si es ruta /admin, validamos que sea admin de WP/Woo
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

  // /perfil y /checkout solo necesitan estar logeados
  return NextResponse.next();
}

export const config = {
  matcher: ["/perfil/:path*", "/admin/:path*", "/checkout/:path*"],
};
