"use client";

import AccountDetailsCard from "@/components/profile/account-details-card";
import { useCurrentUser } from "@/hooks/use-current-user";

export default function ProfilePage() {
  const { user, loading, error } = useCurrentUser();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Cargando perfil...</p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-destructive">
          {error || "Error al cargar el perfil"}
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground text-balance">
            Mi Perfil
          </h1>
          <p className="text-muted-foreground mt-2">
            Administra tu cuenta y configuración
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6">
          <AccountDetailsCard user={user} />
        </div>
      </div>
    </main>
  );
}
