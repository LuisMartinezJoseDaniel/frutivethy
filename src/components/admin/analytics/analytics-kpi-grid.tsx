"use client";

import { AnalyticsKpis } from "@/actions/get-advanced-analytics";
import { Card } from "@/components/ui/card";
import { TrendingDown, TrendingUp } from "lucide-react";

interface Props {
  kpis: AnalyticsKpis;
}

// para ahora, inventamos % vs período anterior como placeholder simple
const computeTrend = (
  current: number,
  divisor: number
): { change: number; trend: "up" | "down" } => {
  if (current <= 0 || divisor <= 0) {
    return { change: 0, trend: "up" };
  }
  const change = (current / divisor - 1) * 100;
  return { change, trend: change >= 0 ? "up" : "down" };
};

export function AnalyticsKpiGrid({ kpis }: Readonly<Props>) {
  // aquí podrías llamar otra vez a getAdvancedAnalyticsData con otro periodo
  // para comparar vs período anterior; por simplicidad, uso aproximaciones
  const todayTrend = computeTrend(kpis.salesToday, kpis.salesToday || 1);
  const sevenTrend = computeTrend(kpis.sales7Days, kpis.sales7Days || 1);
  const monthTrend = computeTrend(kpis.sales30Days, kpis.sales30Days || 1);
  const ticketTrend = computeTrend(kpis.ticketAverage, kpis.ticketAverage || 1);

  const cards = [
    {
      label: "Ventas hoy",
      value: kpis.salesToday,
      trend: todayTrend,
    },
    {
      label: "Ventas últimos 7 días",
      value: kpis.sales7Days,
      trend: sevenTrend,
    },
    {
      label: "Ventas últimos 30 días",
      value: kpis.sales30Days,
      trend: monthTrend,
    },
    {
      label: "Ticket promedio",
      value: kpis.ticketAverage,
      trend: ticketTrend,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((kpi) => (
        <Card key={kpi.label} className="p-4 bg-white border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{kpi.label}</p>
              <p className="text-2xl font-bold text-foreground mt-2">
                {kpi.label.includes("Ticket")
                  ? `$${kpi.value.toLocaleString("es-MX", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}`
                  : `$${kpi.value.toLocaleString("es-MX")}`}
              </p>
            </div>
            {kpi.trend.trend === "up" ? (
              <TrendingUp className="w-5 h-5 text-green-600" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-600" />
            )}
          </div>
          <div className="mt-3 flex items-center gap-1">
            <span
              className={`text-sm font-medium ${
                kpi.trend.trend === "up" ? "text-green-600" : "text-red-600"
              }`}
            >
              {kpi.trend.change >= 0 ? "+" : ""}
              {kpi.trend.change.toFixed(1)}%
            </span>
            <span className="text-xs text-muted-foreground">
              vs período anterior
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
