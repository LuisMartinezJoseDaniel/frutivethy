"use client";

import { Order } from "@/interfaces/orders";
import { UserData } from "@/interfaces/user-me.interface";
import { useCallback, useEffect, useState } from "react";

export function useCurrentUser() {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/me", {
        credentials: "include",
      });

      if (res.ok) {
        const data = await res.json();

        setUser(data.user);
        setOrders(data.orders ?? []);
      } else {
        setUser(null);
        setOrders([]);
        setError("Something went wrong");
      }
    } catch (e) {
      console.error(e);
      setUser(null);
      setOrders([]);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const logout = () => {
    setUser(null);
    setOrders([]);
    setError(null);
    setLoading(false);
  };

  return { user, orders, loading, error, reload: load, logout };
}
