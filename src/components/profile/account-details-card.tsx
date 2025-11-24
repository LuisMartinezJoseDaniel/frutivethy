"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UserData } from "@/interfaces/user-me.interface";
import { Calendar, Mail } from "lucide-react";

interface AccountDetailsCardProps {
  user: UserData;
}

export default function AccountDetailsCard({ user }: AccountDetailsCardProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Detalles de la Cuenta</CardTitle>
        <CardDescription className="text-muted-foreground">
          Información de tu cuenta FRÜVETHY
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Name */}
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground">
                Nombre
              </p>
              <p className="text-base text-foreground font-semibold">
                {user.name}
              </p>
            </div>
          </div>

          {/* Email */}

          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-primary" />
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground">
                Correo Electrónico
              </p>
              <p className="text-base text-foreground">{user.email}</p>
            </div>
          </div>

          {/* Join Date */}
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-primary" />
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground">
                Miembro desde
              </p>
              <p className="text-base text-foreground">
                {new Date(user.registered_date).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-4">
            <Button
              variant="outline"
              className="w-full border-border text-foreground hover:bg-muted bg-transparent"
            >
              Editar Detalles
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
