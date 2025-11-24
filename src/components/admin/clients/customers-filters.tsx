"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useState } from "react"

type SortBy = "recent" | "ltv" | "orders"

export function CustomersFilters() {
  const [search, setSearch] = useState("")
  const [sortBy, setSortBy] = useState<SortBy>("recent")

  const sortOptions: { value: SortBy; label: string }[] = [
    { value: "recent", label: "Más recientes" },
    { value: "ltv", label: "Mayor LTV" },
    { value: "orders", label: "Más pedidos" },
  ]

  return (
    <Card className="p-4 bg-white border border-border">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre o email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Ordenar por</label>
          <div className="flex gap-2">
            {sortOptions.map((option) => (
              <Button
                key={option.value}
                variant={sortBy === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSortBy(option.value)}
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
