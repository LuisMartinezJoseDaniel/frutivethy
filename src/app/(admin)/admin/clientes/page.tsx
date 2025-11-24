import { getAdminCustomersData } from "@/actions/get-admin-customers-data";
import { CustomersFilters } from "@/components/admin/clients/customers-filters";
import { CustomersKpiGrid } from "@/components/admin/clients/customers-kpi-grid";
import { CustomersTable } from "@/components/admin/clients/customers-table";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function ClientesPage() {
  const { customers, kpis } = await getAdminCustomersData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Clientes</h1>
        <p className="text-muted-foreground mt-2">
          Gestiona tus clientes y revisa su actividad
        </p>
      </div>

      {/* Filters */}
      <CustomersFilters />

      {/* KPI Grid */}
      <CustomersKpiGrid kpis={kpis} />

      {/* Customers Table */}
      <Card className="p-6 bg-white border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Lista de clientes
        </h2>
        <CustomersTable customers={customers} />
      </Card>
    </div>
  );
}
