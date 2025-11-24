"use client";

import { Card } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  subtitle?: string;
  chart?: boolean;
}

export function MetricCard({
  title,
  value,
  icon: Icon,
  subtitle,
}: Readonly<MetricCardProps>) {
  return (
    <Card className="bg-white border border-border p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center">
          <Icon className="w-5 h-5 text-indigo-600" />
        </div>
      </div>
      <p className="text-2xl font-bold text-foreground mb-2">{value}</p>
      {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
    </Card>
  );
}
