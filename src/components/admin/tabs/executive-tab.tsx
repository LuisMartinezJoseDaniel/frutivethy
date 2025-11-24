import { ExecutiveData } from "@/actions/get-dashboard-data";
import { KpiCard } from "@/components/cards/kpi-card";
import { SalesGoalTracker } from "@/components/cards/sales-goal-tracker";
import { DollarSign, PieChart, TrendingUp } from "lucide-react";
import { RevenueChart } from "../charts/revenue-chart";

interface Props {
  executiveData: ExecutiveData;
}

export function ExecutiveTab({ executiveData }: Props) {
  const {
    totalRevenue,
    netRevenue,
    averageTicket,
    chartData,
    revenueChangePct,
    netRevenueChangePct,
    averageTicketChangePct,
  } = executiveData;

  const formatChange = (value: number | null): string => {
    if (value === null || Number.isNaN(value)) {
      return "Sin datos";
    }
    const sign = value >= 0 ? "+" : "";
    return `${sign}${value.toFixed(1)}%`;
  };

  const isPositive = (value: number | null): boolean => {
    if (value === null || Number.isNaN(value)) return true;
    return value >= 0;
  };

  return (
    <div className="space-y-6">
      <SalesGoalTracker currentRevenue={totalRevenue} targetRevenue={50000} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KpiCard
          title="Ingresos totales"
          value={`$${totalRevenue.toLocaleString("es-MX")}`}
          icon={DollarSign}
          change={formatChange(revenueChangePct)}
          changePositive={isPositive(revenueChangePct)}
        />
        <KpiCard
          title="Beneficio neto"
          value={`$${netRevenue.toLocaleString("es-MX")}`}
          icon={TrendingUp}
          change={formatChange(netRevenueChangePct)}
          changePositive={isPositive(netRevenueChangePct)}
        />
        <KpiCard
          title="Precio medio por entrada"
          value={`$${averageTicket.toLocaleString("es-MX")}`}
          icon={PieChart}
          change={formatChange(averageTicketChangePct)}
          changePositive={isPositive(averageTicketChangePct)}
        />
      </div>

      <div className="bg-white border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Tendencias de ingresos (Últimos 30 días)
        </h3>
        <RevenueChart data={chartData} />
      </div>
    </div>
  );
}
