// components/admin/clients/customers-kpi-grid.tsx
"use client";

import type { CustomersKpis } from "@/actions/get-admin-customers-data";
import { Card } from "@/components/ui/card";

interface CustomersKpiGridProps {
  kpis: CustomersKpis;
}

export function CustomersKpiGrid({ kpis }: Readonly<CustomersKpiGridProps>) {
  const {
    totalCustomers,
    newCustomers30d,
    avgTicketPerCustomer,
    topCustomerName,
    topCustomerTotalSpent,
  } = kpis;

  const formatCurrency = (value: number) =>
    value.toLocaleString("es-MX", {
      style: "currency",
      currency: "MXN",
    });

  const kpiData = [
    {
      label: "Total de clientes",
      value: totalCustomers.toLocaleString("es-MX"),
    },
    {
      label: "Clientes nuevos (30 días)",
      value: newCustomers30d.toLocaleString("es-MX"),
    },
    {
      label: "Ticket promedio por cliente",
      value: formatCurrency(avgTicketPerCustomer),
    },
    {
      label: "Cliente con mayores compras",
      value:
        topCustomerName && topCustomerTotalSpent !== null
          ? `${topCustomerName} - ${formatCurrency(topCustomerTotalSpent)}`
          : "Sin datos",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpiData.map((kpi) => (
        <Card key={kpi.label} className="p-4 bg-white border border-border">
          <p className="text-sm text-muted-foreground">{kpi.label}</p>
          <p className="text-xl font-bold text-foreground mt-2">{kpi.value}</p>
        </Card>
      ))}
    </div>
  );
}
