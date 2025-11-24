"use client";

import type { AdminProductRow } from "@/actions/get-admin-products-data";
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
import Image from "next/image";
import { useState } from "react";

interface ProductsTableProps {
  products: AdminProductRow[];
}

const getStockBadge = (stock: number | null) => {
  if (stock === null) {
    return { label: "Sin gestionar", color: "bg-gray-100 text-gray-800" };
  }
  if (stock === 0) {
    return { label: "Sin stock", color: "bg-red-100 text-red-800" };
  }
  if (stock <= 10) {
    return { label: "Bajo stock", color: "bg-yellow-100 text-yellow-800" };
  }
  return { label: "En stock", color: "bg-green-100 text-green-800" };
};

export function ProductsTable({ products }: Readonly<ProductsTableProps>) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.max(1, Math.ceil(products.length / itemsPerPage));

  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedData = products.slice(startIndex, startIndex + itemsPerPage);

  const formatCurrency = (value: number) =>
    value.toLocaleString("es-MX", {
      style: "currency",
      currency: "MXN",
    });

  return (
    <div className="space-y-4">
      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50 border-b border-border">
              <TableHead className="text-foreground w-12"></TableHead>
              <TableHead className="text-foreground">Nombre</TableHead>
              <TableHead className="text-foreground">SKU</TableHead>
              <TableHead className="text-foreground text-right">
                Precio
              </TableHead>
              <TableHead className="text-foreground text-center">
                Stock
              </TableHead>
              <TableHead className="text-foreground">Estado</TableHead>
              <TableHead className="text-foreground">Categoría</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayedData.map((product) => {
              const stockBadge = getStockBadge(product.stock);

              return (
                <TableRow
                  key={product.id}
                  className="border-b border-border hover:bg-slate-50"
                >
                  <TableCell>
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={40}
                      height={40}
                      className="rounded object-cover"
                    />
                  </TableCell>
                  <TableCell className="text-foreground font-medium">
                    {product.name}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {product.sku}
                  </TableCell>
                  <TableCell className="text-right text-foreground font-medium">
                    {formatCurrency(product.price)}
                  </TableCell>
                  <TableCell className="text-center">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${stockBadge.color}`}
                    >
                      {product.stock ?? "—"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        product.status === "published"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {product.status === "published"
                        ? "Publicado"
                        : "Borrador"}
                    </span>
                  </TableCell>
                  <TableCell className="text-foreground text-sm">
                    {product.category}
                  </TableCell>
                </TableRow>
              );
            })}

            {displayedData.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center text-muted-foreground py-6"
                >
                  No se encontraron productos.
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
          {products.length === 0
            ? 0
            : `${startIndex + 1} a ${Math.min(
                startIndex + itemsPerPage,
                products.length
              )}`}{" "}
          de {products.length}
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
