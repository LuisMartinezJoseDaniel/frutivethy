"use client";

import { SummaryRow } from "@/actions/get-advanced-analytics";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Props {
  rows: SummaryRow[];
}

export function AnalyticsSummaryTable({ rows }: Readonly<Props>) {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50 border-b border-border">
            <TableHead className="text-foreground">Fecha</TableHead>
            <TableHead className="text-foreground text-right">
              Nº Pedidos
            </TableHead>
            <TableHead className="text-foreground text-right">
              Ingresos
            </TableHead>
            <TableHead className="text-foreground text-right">
              Ticket Medio
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.date}
              className="border-b border-border hover:bg-slate-50"
            >
              <TableCell className="text-foreground">{row.date}</TableCell>
              <TableCell className="text-right text-foreground">
                {row.orders}
              </TableCell>
              <TableCell className="text-right text-foreground font-medium">
                $
                {row.revenue.toLocaleString("es-MX", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </TableCell>
              <TableCell className="text-right text-foreground">
                $
                {row.avgTicket.toLocaleString("es-MX", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
