// app/admin/analytics/page.tsx
import { getAdvancedAnalyticsData } from "@/actions/get-advanced-analytics";
import { AnalyticsFilters } from "@/components/admin/analytics/analytics-filters";
import { AnalyticsKpiGrid } from "@/components/admin/analytics/analytics-kpi-grid";
import { AnalyticsSummaryTable } from "@/components/admin/analytics/analytics-summary-table";
import { RevenueOverTimeChart } from "@/components/admin/analytics/revenue-over-time-chart";
import { SalesHeatmap } from "@/components/admin/analytics/sales-heatmap";
import { TopProductsChart } from "@/components/admin/analytics/top-products-chart";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  // por ahora fijamos periodo a "30days"; luego lo conectamos con los filtros
  const analytics = await getAdvancedAnalyticsData("30days");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Analytics avanzados
        </h1>
        <p className="text-muted-foreground mt-2">
          Análisis detallado de ventas y comportamiento de los clientes
        </p>
      </div>

      {/* Filters (por ahora sólo UI, luego podemos hacer que cambie el periodo) */}
      <AnalyticsFilters />

      {/* KPI Grid */}
      <AnalyticsKpiGrid kpis={analytics.kpis} />

      {/* Revenue Chart */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Ingresos en el tiempo
        </h2>
        <RevenueOverTimeChart data={analytics.revenueSeries} />
      </Card>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Top 5 Productos
          </h2>
          <TopProductsChart data={analytics.topProducts} />
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Ventas por día y hora
          </h2>
          {/* de momento puede seguir mock; luego lo conectamos si quieres */}
          <SalesHeatmap />
        </Card>
      </div>

      {/* Summary Table */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Resumen de ventas
        </h2>
        <AnalyticsSummaryTable rows={analytics.summaryRows} />
      </Card>
    </div>
  );
}
