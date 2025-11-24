"use client";

import { TopProduct } from "@/actions/get-advanced-analytics";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Props {
  data: TopProduct[];
}

export function TopProductsChart({ data }: Readonly<Props>) {
  const chartData = data.map((p) => ({
    name: p.name,
    sales: p.sales,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={chartData}
        layout="vertical"
        margin={{ top: 5, right: 30, left: 150, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis type="number" stroke="var(--muted-foreground)" />
        <YAxis
          dataKey="name"
          type="category"
          stroke="var(--muted-foreground)"
          width={140}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--card)",
            border: `1px solid var(--border)`,
          }}
          formatter={(value) => [`$${value}`, "Ventas"]}
        />
        <Bar dataKey="sales" fill="var(--chart-2)" />
      </BarChart>
    </ResponsiveContainer>
  );
}
