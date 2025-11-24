import { Card } from "@/components/ui/card"; // Ajusta según tu importación de shadcn
import * as Progress from "@radix-ui/react-progress";

interface Props {
  currentRevenue: number;
  targetRevenue?: number; // Opcional, por defecto 50,000
}

export function SalesGoalTracker({
  currentRevenue,
  targetRevenue = 50000,
}: Props) {
  // Evitar división por cero
  const percentage =
    targetRevenue > 0 ? Math.round((currentRevenue / targetRevenue) * 100) : 0;

  const isOnTrack = percentage >= 75;

  return (
    <Card className="bg-white border border-border p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Seguimiento de objetivos de ventas
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Rendimiento mensual actual de los ingresos
          </p>
        </div>
        <span
          className={`text-3xl font-bold ${
            isOnTrack ? "text-green-600" : "text-amber-600"
          }`}
        >
          {percentage}%
        </span>
      </div>

      {/* Progress Bar */}
      <Progress.Root
        value={percentage}
        max={100}
        className="h-3 bg-slate-100 rounded-full overflow-hidden mb-4 relative w-full" // Agregué w-full y relative
      >
        <Progress.Indicator
          className={`h-full w-full flex-1 transition-all duration-500 ease-in-out ${
            isOnTrack ? "bg-green-600" : "bg-amber-500"
          }`}
          style={{ transform: `translateX(-${100 - percentage}%)` }} // Radix Progress usa transform
        />
      </Progress.Root>

      {/* Details */}
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-muted-foreground">Ingresos actuales</p>
          <p className="text-xl font-semibold text-foreground">
            $
            {currentRevenue.toLocaleString("es-MX", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Ingresos previstos</p>
          <p className="text-xl font-semibold text-foreground">
            ${targetRevenue.toLocaleString("es-MX")}
          </p>
        </div>
      </div>

      {/* Status Message */}
      <div
        className={`mt-4 p-3 rounded-lg ${
          isOnTrack ? "bg-green-50" : "bg-amber-50"
        }`}
      >
        <p
          className={`text-sm font-medium ${
            isOnTrack ? "text-green-700" : "text-amber-700"
          }`}
        >
          {isOnTrack
            ? "¡Por buen camino! Mantén el impulso para alcanzar tu objetivo mensual."
            : "⚠ En riesgo. Aumentar los esfuerzos de ventas para mantener el objetivo."}
        </p>
      </div>
    </Card>
  );
}
