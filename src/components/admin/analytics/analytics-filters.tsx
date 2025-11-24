"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useState } from "react"

type DateRange = "today" | "7days" | "30days" | "month" | "lastmonth" | "custom"
type GroupBy = "day" | "week" | "month"

export function AnalyticsFilters() {
  const [dateRange, setDateRange] = useState<DateRange>("30days")
  const [groupBy, setGroupBy] = useState<GroupBy>("day")

  const dateRangeOptions: { value: DateRange; label: string }[] = [
    { value: "today", label: "Hoy" },
    { value: "7days", label: "Últimos 7 días" },
    { value: "30days", label: "Últimos 30 días" },
    { value: "month", label: "Este mes" },
    { value: "lastmonth", label: "Mes pasado" },
    { value: "custom", label: "Personalizado" },
  ]

  const groupByOptions: { value: GroupBy; label: string }[] = [
    { value: "day", label: "Día" },
    { value: "week", label: "Semana" },
    { value: "month", label: "Mes" },
  ]

  return (
    <Card className="p-4 bg-white border border-border">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="flex-1">
          <label className="block text-sm font-medium text-foreground mb-2">Rango de fechas</label>
          <div className="flex flex-wrap gap-2">
            {dateRangeOptions.map((option) => (
              <Button
                key={option.value}
                variant={dateRange === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => setDateRange(option.value)}
                className="text-xs"
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Agrupar por</label>
          <div className="flex gap-2">
            {groupByOptions.map((option) => (
              <Button
                key={option.value}
                variant={groupBy === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => setGroupBy(option.value)}
                className="text-xs"
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}
