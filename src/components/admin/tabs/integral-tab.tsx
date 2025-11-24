"use client";

import { MapPin, Star, TrendingDown } from "lucide-react";

import { MetricCard } from "@/components/cards/metric-card";
import { IntegralData } from "@/interfaces/get-dashboard-data.inteface";
import { RegionalChart } from "../charts/regional-chart";
import { CustomerFeedbackDialog } from "../dialog/customer-feedback-dialog";

interface Props {
  integralData: IntegralData;
}

export function IntegralTab({ integralData }: Props) {
  const { salesByRegion, totalCustomers, topRegion, topRegionShare } =
    integralData;

  const topRegionLabel =
    topRegion === "Sin datos"
      ? "Sin datos"
      : `${topRegion} (${(topRegionShare * 100).toFixed(1)}% de clientes)`;

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="Clientes totales"
          value={totalCustomers.toLocaleString("es-MX")}
          icon={TrendingDown}
          subtitle="Clientes registrados en WooCommerce"
        />

        <div className="bg-white border border-border rounded-lg p-6 flex flex-col justify-between">
          <h3 className="text-sm font-medium text-muted-foreground">
            Satisfacción del cliente
          </h3>
          <div className="mt-4 flex items-baseline gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < 4 ? "fill-amber-400 text-amber-400" : "text-border"
                  }`}
                />
              ))}
            </div>
            <span className="text-xl font-semibold text-foreground">4.2</span>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Placeholder por ahora · luego podemos leer valoraciones reales
          </p>
        </div>

        <MetricCard
          title="Región con mayores ventas"
          value={topRegionLabel}
          icon={MapPin}
          subtitle="Basado en la dirección de facturación de los clientes"
        />
      </div>

      {/* Regional Distribution Chart */}
      <div className="bg-white border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Ventas por región
        </h3>
        <RegionalChart data={salesByRegion} />
      </div>

      {/* Customer Feedback Trigger */}
      <CustomerFeedbackDialog />
    </div>
  );
}
