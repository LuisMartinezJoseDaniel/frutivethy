"use client"

const daysOfWeek = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]
const hours = ["00", "04", "08", "12", "16", "20"]

// Mock data for heatmap (0-100 scale for intensity)
const getHeatmapValue = (day: number, hour: number): number => {
  return Math.floor(Math.random() * 100)
}

const getColor = (value: number): string => {
  if (value < 20) return "bg-slate-100"
  if (value < 40) return "bg-blue-200"
  if (value < 60) return "bg-blue-400"
  if (value < 80) return "bg-blue-600"
  return "bg-blue-800"
}

export function SalesHeatmap() {
  return (
    <div className="space-y-4">
      <div className="flex gap-1 overflow-x-auto">
        <div className="w-12" />
        {daysOfWeek.map((day) => (
          <div key={day} className="w-12 h-8 flex items-center justify-center text-xs font-medium text-foreground">
            {day}
          </div>
        ))}
      </div>

      {hours.map((hour) => (
        <div key={hour} className="flex gap-1 items-center">
          <div className="w-12 text-xs font-medium text-muted-foreground text-right pr-2">{hour}h</div>
          {daysOfWeek.map((_, dayIndex) => {
            const value = getHeatmapValue(dayIndex, Number.parseInt(hour))
            return (
              <div
                key={`${hour}-${dayIndex}`}
                className={`w-12 h-8 rounded ${getColor(value)} transition-colors`}
                title={`${value}%`}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}
