// components/admin/clients/customers-table.tsx
"use client";

import { useState } from "react";

import type { AdminCustomerRow } from "@/actions/get-admin-customers-data";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CustomersTableProps {
  customers: AdminCustomerRow[];
}

export function CustomersTable({ customers }: Readonly<CustomersTableProps>) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.max(1, Math.ceil(customers.length / itemsPerPage));

  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedData = customers.slice(startIndex, startIndex + itemsPerPage);

  const formatCurrency = (value: number) =>
    value.toLocaleString("es-MX", {
      style: "currency",
      currency: "MXN",
    });

  const formatDate = (value: string | null) => {
    if (!value) return "—";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleDateString("es-MX", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  return (
    <div className="space-y-4">
      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50 border-b border-border">
              <TableHead className="text-foreground">Nombre</TableHead>
              <TableHead className="text-foreground">Email</TableHead>
              <TableHead className="text-foreground">País</TableHead>
              <TableHead className="text-foreground text-right">
                Nº Pedidos
              </TableHead>
              <TableHead className="text-foreground text-right">
                Total gastado
              </TableHead>
              <TableHead className="text-foreground">Último pedido</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayedData.map((customer) => (
              <TableRow
                key={customer.id}
                className="border-b border-border hover:bg-slate-50"
              >
                <TableCell className="text-foreground font-medium">
                  {customer.name}
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {customer.email}
                </TableCell>
                <TableCell className="text-foreground">
                  {customer.country}
                </TableCell>
                <TableCell className="text-right text-foreground">
                  {customer.orders}
                </TableCell>
                <TableCell className="text-right text-foreground font-medium">
                  {formatCurrency(customer.totalSpent)}
                </TableCell>
                <TableCell className="text-foreground text-sm">
                  {formatDate(customer.lastOrder)}
                </TableCell>
              </TableRow>
            ))}

            {displayedData.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center text-muted-foreground py-6"
                >
                  No se encontraron clientes.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Mostrando{" "}
          {customers.length === 0
            ? 0
            : `${startIndex + 1} a ${Math.min(
                startIndex + itemsPerPage,
                customers.length
              )}`}{" "}
          de {customers.length}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className="w-8 h-8 p-0"
              >
                {page}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
