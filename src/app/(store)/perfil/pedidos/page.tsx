"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCurrentUser } from "@/hooks/use-current-user";
import { ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

type OrderStatus = "Procesando" | "Completado" | "Cancelado" | "Pendiente";

export default function OrdersPage() {
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");

  // Cargar pedidos al montar
  const { orders, loading } = useCurrentUser();

  const mapStatusToLabel = (status: string): OrderStatus => {
    switch (status) {
      case "completed":
        return "Completado";
      case "processing":
        return "Procesando";
      case "cancelled":
        return "Cancelado";
      case "pending":
        return "Pendiente";
      default:
        return "Procesando";
    }
  };

  const getStatusColor = (statusLabel: OrderStatus) => {
    switch (statusLabel) {
      case "Completado":
        return "bg-green-100 text-green-800";
      case "Pendiente":
      case "Procesando":
        return "bg-yellow-100 text-yellow-800";
      case "Cancelado":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (isoDate: string) => {
    try {
      const date = new Date(isoDate);
      return new Intl.DateTimeFormat("es-MX", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(date);
    } catch {
      return isoDate;
    }
  };

  // Filter + search sobre la data real
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const statusLabel = mapStatusToLabel(order.status);

      const matchesStatus =
        statusFilter === "Todos" ||
        statusLabel === (statusFilter as OrderStatus);

      const matchesSearch =
        order.order_key.includes(searchQuery) ||
        order.order_key.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesStatus && matchesSearch;
    });
  }, [orders, statusFilter, searchQuery]);

  return (
    <main className="min-h-screen bg-[#FAF3E5] px-4 py-8 md:px-6 md:py-12">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
            Mis pedidos
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Consulta el estado de tus pedidos y accede a los detalles
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:gap-4">
          <div className="flex-1">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Filtrar por estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Todos">Todos</SelectItem>
                <SelectItem value="Procesando">Procesando</SelectItem>
                <SelectItem value="Completado">Completado</SelectItem>
                <SelectItem value="Cancelado">Cancelado</SelectItem>
                <SelectItem value="Pendiente">Pendiente</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1">
            <Input
              placeholder="Buscar por número de pedido"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white"
            />
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <Card className="border-0 bg-white p-8 text-center shadow-sm">
            <p className="text-gray-600">Cargando tus pedidos...</p>
          </Card>
        )}

        {/* Orders List */}
        {!loading && (
          <div className="space-y-4">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => {
                const statusLabel = mapStatusToLabel(order.status);

                return (
                  <Card
                    key={order.id}
                    className="border-0 bg-white p-4 shadow-sm transition-shadow hover:shadow-md md:p-6"
                  >
                    {/* First Row */}
                    <div className="mb-4 flex flex-col items-start justify-between gap-3 md:flex-row md:items-center md:gap-0">
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-600">
                          Pedido #{order.order_key}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDate(order.date_created)}
                        </p>
                      </div>
                      <Badge
                        className={`${getStatusColor(statusLabel)} border-0`}
                      >
                        {statusLabel}
                      </Badge>
                    </div>

                    {/* Second Row */}
                    <div className="mb-6 border-t border-gray-200 pt-4">
                      <p className="text-sm text-gray-700">
                        {order.line_items.length} producto
                        {order.line_items.length !== 1 ? "s" : ""} •{" "}
                        <span className="font-semibold">
                          Total: ${order.total} MXN
                        </span>
                      </p>
                    </div>

                    {/* Third Row */}
                    <div className="flex justify-start">
                      <Button className="bg-green-600 hover:bg-green-700">
                        Ver detalle
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                );
              })
            ) : (
              <Card className="border-0 bg-white p-8 text-center shadow-sm">
                <p className="text-gray-600">
                  No se encontraron pedidos con los filtros seleccionados
                </p>
              </Card>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
