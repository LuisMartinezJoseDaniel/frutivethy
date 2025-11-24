"use client";

import ShippingAddressCard from "@/components/profile/shipping-address-card";
import { useEffect, useState } from "react";

interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export default function AddressesPage() {
  const [address, setAddress] = useState<ShippingAddress | null>(null);

  useEffect(() => {
    const load = async () => {
      const res = await fetch("/api/profile/address");
      if (res.ok) {
        const data = await res.json();
        setAddress(data.address);
      }
    };
    load();
  }, []);

  if (!address) return <p>Cargando dirección...</p>;

  return (
    <div className="max-w-xl mx-auto py-8">
      <ShippingAddressCard address={address} onAddressUpdate={setAddress} />
    </div>
  );
}
