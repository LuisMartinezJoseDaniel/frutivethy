// components/admin/analytics/revenue-over-time-chart.tsx
"use client";

import { RevenuePoint } from "@/actions/get-advanced-analytics";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface RevenueOverTimeChartProps {
  data: RevenuePoint[];
}

export function RevenueOverTimeChart({
  data,
}: Readonly<RevenueOverTimeChartProps>) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="date" stroke="var(--muted-foreground)" />
        <YAxis stroke="var(--muted-foreground)" />
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--card)",
            border: `1px solid var(--border)`,
          }}
          formatter={(value) => {
            const v = typeof value === "number" ? value : Number(value);
            return [
              v.toLocaleString("es-MX", {
                style: "currency",
                currency: "MXN",
              }),
              "Ingresos",
            ];
          }}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke="var(--chart-1)"
          dot={{ fill: "var(--chart-1)", r: 4 }}
          activeDot={{ r: 6 }}
          name="Ingresos"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
