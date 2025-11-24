"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { OperationalRecentOrder } from "@/interfaces/operational-data";
import { OrderStatus } from "@/interfaces/orders";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Edit2, Eye, MoreHorizontal } from "lucide-react";

interface StatusConfig {
  label: string;
  color: string;
  icon?: string;
}

export const ORDER_STATUS_MAP: Record<OrderStatus, StatusConfig> = {
  pending: {
    label: "Pendiente de Pago",
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
  },
  processing: {
    label: "Procesando",
    color: "bg-blue-100 text-blue-800 border-blue-200",
  },
  "on-hold": {
    label: "En Espera",
    color: "bg-orange-100 text-orange-800 border-orange-200",
  },
  completed: {
    label: "Completado",
    color: "bg-green-100 text-green-800 border-green-200",
  },
  cancelled: {
    label: "Cancelado",
    color: "bg-gray-100 text-gray-600 border-gray-200",
  },
  refunded: {
    label: "Reembolsado",
    color:
      "bg-gray-100 text-gray-500 border-gray-200 line-through decoration-gray-400",
  },
  failed: {
    label: "Fallido",
    color: "bg-red-100 text-red-800 border-red-200",
  },
  trash: {
    label: "Papelera",
    color: "bg-gray-900 text-white border-gray-700",
  },
  "checkout-draft": {
    label: "Borrador de Pago",
    color: "bg-purple-100 text-purple-800 border-purple-200",
  },
};

interface RecentOrdersTableProps {
  orders: OperationalRecentOrder[];
}

export function RecentOrdersTable({
  orders,
}: Readonly<RecentOrdersTableProps>) {
  return (
    <Card className="bg-white border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Recent Orders
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">
                Id de la Orden
              </th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">
                Cliente
              </th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">
                Monto
              </th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">
                Estatus
              </th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">
                Fecha
              </th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-foreground">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-border hover:bg-slate-50"
              >
                <td className="py-3 px-4 text-sm text-foreground font-medium">
                  {order.id}
                </td>
                <td className="py-3 px-4 text-sm text-foreground">
                  {order.customer}
                </td>
                <td className="py-3 px-4 text-sm text-foreground font-semibold">
                  {order.total}
                </td>
                <td className="py-3 px-4 text-sm">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      ORDER_STATUS_MAP[order.status].color
                    }`}
                  >
                    {order.status.charAt(0).toUpperCase() +
                      order.status.slice(1)}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-muted-foreground">
                  {order.date}
                </td>
                <td className="py-3 px-4 text-sm">
                  <DropdownMenu.Root>
                    <DropdownMenu.Trigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Content
                      align="end"
                      className="w-48 bg-white border border-border rounded-lg shadow-lg p-0"
                    >
                      <DropdownMenu.Item className="px-4 py-2 text-sm text-foreground hover:bg-slate-100 flex items-center gap-2 cursor-pointer">
                        <Eye className="w-4 h-4" />
                        View Details
                      </DropdownMenu.Item>
                      <DropdownMenu.Item className="px-4 py-2 text-sm text-foreground hover:bg-slate-100 flex items-center gap-2 cursor-pointer">
                        <Edit2 className="w-4 h-4" />
                        Edit Status
                      </DropdownMenu.Item>
                    </DropdownMenu.Content>
                  </DropdownMenu.Root>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
