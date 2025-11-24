import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function ProductSkeleton() {
  return (
    <Card className="overflow-hidden bg-card rounded-xl shadow-sm border border-border">
      {/* Imagen skeleton */}
      <Skeleton className="w-full h-64 rounded-none" />

      {/* Contenido skeleton */}
      <CardContent className="p-4 space-y-3">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-8 w-1/3" />
      </CardContent>

      {/* Botón skeleton */}
      <CardFooter className="p-4 pt-0">
        <Skeleton className="w-full h-10 rounded-md" />
      </CardFooter>
    </Card>
  );
}
