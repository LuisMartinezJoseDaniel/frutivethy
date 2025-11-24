import api from "@/lib/woocommerce";

export interface AdminProductRow {
  id: number;
  name: string;
  sku: string;
  price: number;
  stock: number | null;
  status: "published" | "draft";
  category: string;
  image: string;
}

export interface ProductsKpis {
  totalProducts: number;
  activeProducts: number;
  lowStockCount: number;
  outOfStockCount: number;
}

export interface LowStockProduct {
  id: number;
  name: string;
  stock: number;
  threshold: number;
}

export interface AdminProductsData {
  products: AdminProductRow[];
  kpis: ProductsKpis;
  lowStockProducts: LowStockProduct[];
}

// Tipo mínimo de WooCommerce product que necesitamos
interface WooProduct {
  id: number;
  name: string;
  sku: string;
  price: string;
  status: string;
  stock_status: string;
  manage_stock: boolean;
  stock_quantity: number | null;
  images?: { src: string }[];
  categories?: { name: string }[];
}

export async function getAdminProductsData(): Promise<AdminProductsData> {
  // Traemos hasta 100 productos, cualquier estado
  const { data } = (await api.get("products", {
    per_page: 100,
    status: "any",
  })) as { data: WooProduct[] };

  const products: AdminProductRow[] = [];
  const lowStockProducts: LowStockProduct[] = [];

  const totalProducts = data.length;
  let activeProducts = 0;
  let lowStockCount = 0;
  let outOfStockCount = 0;

  const LOW_STOCK_THRESHOLD = 10;

  for (const p of data) {
    const status: "published" | "draft" =
      p.status === "publish" ? "published" : "draft";

    if (status === "published") {
      activeProducts++;
    }

    const manageStock = p.manage_stock;
    const stockQty =
      typeof p.stock_quantity === "number" ? p.stock_quantity : null;

    // Conteos de stock
    if (manageStock && stockQty !== null) {
      if (stockQty === 0) {
        outOfStockCount++;
      } else if (stockQty <= LOW_STOCK_THRESHOLD) {
        lowStockCount++;
      }

      if (stockQty <= LOW_STOCK_THRESHOLD) {
        lowStockProducts.push({
          id: p.id,
          name: p.name,
          stock: stockQty,
          threshold: LOW_STOCK_THRESHOLD,
        });
      }
    } else if (p.stock_status === "outofstock") {
      outOfStockCount++;
      // Sin cantidad exacta, podemos omitir de lowStockProducts o poner 0
      lowStockProducts.push({
        id: p.id,
        name: p.name,
        stock: 0,
        threshold: LOW_STOCK_THRESHOLD,
      });
    }

    const category =
      p.categories && p.categories.length > 0
        ? p.categories[0].name
        : "Sin categoría";

    const image = p.images && p.images.length > 0 ? p.images[0].src : "";

    const price = parseFloat(p.price || "0") || 0;

    products.push({
      id: p.id,
      name: p.name,
      sku: p.sku || "-",
      price,
      stock: stockQty,
      status,
      category,
      image,
    });
  }

  const kpis: ProductsKpis = {
    totalProducts,
    activeProducts,
    lowStockCount,
    outOfStockCount,
  };

  return {
    products,
    kpis,
    lowStockProducts,
  };
}
