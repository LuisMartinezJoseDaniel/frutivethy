"use client";

import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/hooks/use-current-user";
import { BarChart3, LogOut, Package, Users } from "lucide-react";
import { useRouter } from "next/dist/client/components/navigation";
import Link from "next/link";

const menuItems = [
  { icon: BarChart3, label: "Dashboard", href: "/admin" },
  // { icon: TrendingUp, label: "Analytics", href: "/admin/analytics" },
  { icon: Users, label: "Clientes", href: "/admin/clientes" },
  { icon: Package, label: "Productos", href: "/admin/productos" },
];

export function AdminSidebar() {
  const { logout } = useCurrentUser();
  const router = useRouter();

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
    <aside className="w-64 bg-white border-r border-border p-6 flex flex-col">
      {/* Logo */}
      <div className="mb-8">
        <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center mb-2">
          <BarChart3 className="w-6 h-6 text-white" />
        </div>

        <h2 className="text-xl font-bold text-foreground">FRÜVETHY</h2>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            className="w-full justify-start text-foreground hover:bg-slate-100"
            asChild
          >
            <Link href={item.href} className="flex items-center gap-3">
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          </Button>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="space-y-2 border-t border-border pt-4">
        {/* <Button
          variant="ghost"
          className="w-full justify-start text-foreground hover:bg-slate-100"
          asChild
        >
          <Link href="#" className="flex items-center gap-3">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </Link>
        </Button> */}
        <Button
          variant="ghost"
          className="w-full justify-start text-foreground hover:bg-slate-100"
          asChild
        >
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </Link>
        </Button>
      </div>
    </aside>
  );
}
