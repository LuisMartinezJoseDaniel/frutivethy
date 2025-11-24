"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Props {
  data: { name: string; value: number }[];
}

export function RevenueChart({ data }: Props) {
  // Opcional: pequeño fallback
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[300px] text-sm text-muted-foreground">
        No hay datos suficientes para mostrar la gráfica.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        {/* Usamos "name" porque así viene en chartData */}
        <XAxis dataKey="name" stroke="#6b7280" />
        <YAxis stroke="#6b7280" />
        <Tooltip
          contentStyle={{
            backgroundColor: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "0.5rem",
          }}
          formatter={(value: number) => [`$${value.toFixed(2)}`, "Ingresos"]}
          labelFormatter={(label) => `Día ${label}`}
        />
        {/* Usamos "value" porque así viene en chartData */}
        <Line
          type="monotone"
          dataKey="value"
          stroke="#4f46e5"
          dot={{ fill: "#4f46e5", r: 5 }}
          activeDot={{ r: 7 }}
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
