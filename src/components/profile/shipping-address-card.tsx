"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MapPin } from "lucide-react";
import { useState } from "react";

interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface ShippingAddressCardProps {
  address: ShippingAddress;
  onAddressUpdate: (address: ShippingAddress) => void;
}

export default function ShippingAddressCard({
  address,
  onAddressUpdate,
}: Readonly<ShippingAddressCardProps>) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedAddress, setEditedAddress] = useState(address);

  const handleChange = (field: keyof ShippingAddress, value: string) => {
    setEditedAddress((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = async () => {
    try {
      const response = await fetch("/api/profile/address", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editedAddress),
      });

      if (response.ok) {
        onAddressUpdate(editedAddress);
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Error updating address:", error);
    }
  };

  if (isEditing) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">
            Editar Dirección de Envío
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Actualiza tu dirección principal
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              placeholder="Calle y número"
              value={editedAddress.street}
              onChange={(e) => handleChange("street", e.target.value)}
              className="bg-background border-border text-foreground"
            />
            <Input
              placeholder="Ciudad"
              value={editedAddress.city}
              onChange={(e) => handleChange("city", e.target.value)}
              className="bg-background border-border text-foreground"
            />
            <Input
              placeholder="Estado/Provincia"
              value={editedAddress.state}
              onChange={(e) => handleChange("state", e.target.value)}
              className="bg-background border-border text-foreground"
            />
            <Input
              placeholder="Código Postal"
              value={editedAddress.zipCode}
              onChange={(e) => handleChange("zipCode", e.target.value)}
              className="bg-background border-border text-foreground"
            />
            <Input
              placeholder="País"
              value={editedAddress.country}
              onChange={(e) => handleChange("country", e.target.value)}
              className="bg-background border-border text-foreground"
            />
            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleSave}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Guardar
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setEditedAddress(address);
                  setIsEditing(false);
                }}
                className="flex-1 border-border text-foreground hover:bg-muted"
              >
                Cancelar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          Dirección de Envío
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Tu dirección principal
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Dirección
            </p>
            <p className="text-foreground">{address.street}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Ciudad
              </p>
              <p className="text-foreground">{address.city}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Estado
              </p>
              <p className="text-foreground">{address.state}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Código Postal
              </p>
              <p className="text-foreground">{address.zipCode}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">País</p>
              <p className="text-foreground">{address.country}</p>
            </div>
          </div>
          <div className="pt-4">
            <Button
              onClick={() => setIsEditing(true)}
              variant="outline"
              className="w-full border-border text-foreground hover:bg-muted"
            >
              Editar Dirección
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
