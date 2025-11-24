// app/admin/productos/page.tsx
import { getAdminProductsData } from "@/actions/get-admin-products-data";
import { ProductsClient } from "@/components/admin/products/products-client";
export const dynamic = "force-dynamic";

export default async function ProductosPage() {
  const { products, kpis, lowStockProducts } = await getAdminProductsData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Productos</h1>
          <p className="text-muted-foreground mt-2">
            Gestiona tu catálogo de productos FRÜVETHY
          </p>
        </div>
      </div>

      <ProductsClient
        products={products}
        kpis={kpis}
        lowStockProducts={lowStockProducts}
      />
    </div>
  );
}
