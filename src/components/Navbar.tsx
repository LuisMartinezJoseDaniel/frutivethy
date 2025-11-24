"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useCurrentUser } from "@/hooks/use-current-user";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CartDrawer } from "./cart/cart-drawer";

const Navbar = () => {
  const { user, loading, logout } = useCurrentUser();
  const router = useRouter();

  const isAdmin =
    !!user &&
    (user.roles?.includes("administrator") ||
      user.extra_capabilities?.administrator === true ||
      user.is_super_admin === true);

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (e) {
      console.error("Error en logout", e);
    } finally {
      logout();
      router.replace("/");
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md shadow-md border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="text-2xl font-bold text-primary">
            FRÜVETHY
          </Link>
        </div>

        {/* Menú principal desktop */}
        <div className="hidden md:flex items-center gap-8 text-foreground font-medium">
          <Link href="/" className="hover:text-primary transition-colors">
            Inicio
          </Link>
          <Link
            href="/productos"
            className="hover:text-primary transition-colors"
          >
            Productos
          </Link>
          <Link
            href="/#nosotros"
            className="hover:text-primary transition-colors"
          >
            Nosotros
          </Link>
          <Link
            href="/#te-liofilizamos"
            className="hover:text-primary transition-colors"
          >
            Te liofilizamos
          </Link>
          <Link
            href="/#contacto"
            className="hover:text-primary transition-colors"
          >
            Contacto
          </Link>
        </div>

        {/* Acciones lado derecho */}
        <div className="flex items-center gap-4">
          <Button
            size="sm"
            className="hidden md:inline-flex"
            onClick={() => {
              const phone = "529512120327";
              const message = encodeURIComponent(
                "¡Hola! Vi tu sitio Frúvethy y quiero más información 😄🍓"
              );
              window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
            }}
          >
            WhatsApp
          </Button>

          <CartDrawer />

          {/* Estado cargando */}
          {loading && (
            <Button size="sm" variant="ghost">
              ...
            </Button>
          )}

          {/* Usuario NO autenticado */}
          {!loading && !user && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => router.push("/login")}
            >
              Iniciar sesión
            </Button>
          )}

          {/* Usuario autenticado → dropdown */}
          {!loading && user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" variant="ghost">
                  Hola, {user.name || user.username}
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-52" align="end">
                <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>

                <DropdownMenuItem onClick={() => router.push("/perfil")}>
                  Mi perfil
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => router.push("/perfil/pedidos")}
                >
                  Mis pedidos
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => router.push("/perfil/direcciones")}
                >
                  Mis direcciones
                </DropdownMenuItem>

                {/* Solo visible si es admin */}
                {isAdmin && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => router.push("/admin")}>
                      Dashboard admin
                    </DropdownMenuItem>
                  </>
                )}

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={handleLogout}>
                  Cerrar sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
