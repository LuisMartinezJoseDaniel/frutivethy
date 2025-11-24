import {
  IntegralData,
  OrdersStatsResponse,
  RevenueStatsResponse,
} from "@/interfaces/get-dashboard-data.inteface";
import { OperationalData } from "@/interfaces/operational-data";
import { Order } from "@/interfaces/orders";
import api from "@/lib/woocommerce";

import analyticsApi from "@/lib/woocommerce-analytics";

async function fetchWooAnalytics<T>(
  path: string,
  params: Record<string, unknown> = {}
): Promise<T> {
  try {
    const { data } = await analyticsApi.get(path, params);
    return data as T;
  } catch (error) {
    console.error(`Error calling Woo Analytics ${path}`, error);
    throw error;
  }
}

export interface ExecutiveData {
  totalRevenue: number;
  netRevenue: number;
  averageTicket: number;
  totalOrders: number;
  chartData: { name: string; value: number }[];
  revenueChangePct: number | null;
  netRevenueChangePct: number | null;
  averageTicketChangePct: number | null;
}

// 1. NIVEL EJECUTIVO: Ingresos totales con WooCommerce Analytics
export async function getExecutiveData(): Promise<ExecutiveData> {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    // Mes actual
    const after = startOfMonth.toISOString();
    const before = now.toISOString();

    // Mes anterior: desde el día 1 del mes anterior hasta el último día del mes anterior
    const startOfPrevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfPrevMonth = new Date(now.getFullYear(), now.getMonth(), 0); // día 0 = último del mes anterior

    const prevAfter = startOfPrevMonth.toISOString();
    const prevBefore = endOfPrevMonth.toISOString();

    // --- Mes actual ---
    const revenueData = await fetchWooAnalytics<RevenueStatsResponse>(
      "reports/revenue/stats",
      {
        order: "asc",
        interval: "day",
        per_page: 100,
        after,
        before,
      }
    );

    const ordersData = await fetchWooAnalytics<OrdersStatsResponse>(
      "reports/orders/stats",
      {
        order: "asc",
        interval: "day",
        per_page: 100,
        after,
        before,
      }
    );

    const totalRevenue = Number.parseFloat(
      revenueData.totals.total_sales ?? "0"
    );
    const netRevenue = Number.parseFloat(revenueData.totals.net_revenue ?? "0");
    const totalOrders = ordersData.totals.orders_count ?? 0;

    const avgFromApi = Number.parseFloat(
      ordersData.totals.avg_order_value ?? "0"
    );
    const averageTicket =
      avgFromApi > 0
        ? avgFromApi
        : totalOrders > 0
        ? netRevenue / totalOrders
        : 0;

    const chartData =
      revenueData.intervals?.map((interval) => {
        const date = new Date(interval.date_start);
        const day = date.getDate().toString();
        const value = Number.parseFloat(interval.subtotals.total_sales ?? "0");
        return { name: day, value };
      }) ?? [];

    // --- Mes anterior ---
    const prevRevenueData = await fetchWooAnalytics<RevenueStatsResponse>(
      "reports/revenue/stats",
      {
        order: "asc",
        interval: "day",
        per_page: 100,
        after: prevAfter,
        before: prevBefore,
      }
    );

    const prevOrdersData = await fetchWooAnalytics<OrdersStatsResponse>(
      "reports/orders/stats",
      {
        order: "asc",
        interval: "day",
        per_page: 100,
        after: prevAfter,
        before: prevBefore,
      }
    );

    const prevTotalRevenue = Number.parseFloat(
      prevRevenueData.totals.total_sales ?? "0"
    );
    const prevNetRevenue = Number.parseFloat(
      prevRevenueData.totals.net_revenue ?? "0"
    );
    const prevTotalOrders = prevOrdersData.totals.orders_count ?? 0;

    const prevAvgTicket =
      prevTotalOrders > 0 ? prevNetRevenue / prevTotalOrders : 0;

    // helpers para % de cambio
    const pctChange = (current: number, prev: number): number | null => {
      if (!prev || prev === 0) return null;
      return ((current - prev) / prev) * 100;
    };

    const revenueChangePct = pctChange(totalRevenue, prevTotalRevenue);
    const netRevenueChangePct = pctChange(netRevenue, prevNetRevenue);
    const averageTicketChangePct = pctChange(averageTicket, prevAvgTicket);

    return {
      totalRevenue,
      netRevenue,
      averageTicket,
      totalOrders,
      chartData,
      revenueChangePct,
      netRevenueChangePct,
      averageTicketChangePct,
    };
  } catch (error) {
    console.error("Error fetching executive data (Analytics)", error);
    return {
      totalRevenue: 0,
      netRevenue: 0,
      averageTicket: 0,
      totalOrders: 0,
      chartData: [],
      revenueChangePct: null,
      netRevenueChangePct: null,
      averageTicketChangePct: null,
    };
  }
}

// 2. NIVEL OPERACIONAL: Pedidos recientes y Stock bajo

export async function getOperationalData(): Promise<OperationalData> {
  try {
    // Pedidos
    const { data: orders } = await api.get("orders", { per_page: 5 });

    const recentOrders = orders.map((order: Order) => ({
      id: order.id,
      customer: `${order.billing.first_name} ${order.billing.last_name}`,
      total: `$${order.total}`,
      status: order.status,
      date: order.date_created.split("T")[0],
    }));

    const { data: lowStockProducts } = await api.get("products", {
      stock_status: "instock",
      per_page: 100,
    });

    // Filtramos los que tengan menos de 10 unidades
    const alerts = lowStockProducts
      .filter(
        (p: { manage_stock?: boolean; stock_quantity?: number }) =>
          !!p.manage_stock && (p.stock_quantity ?? 0) <= 10
      )
      .map((p: { name?: string; stock_quantity?: number }) => ({
        name: p.name ?? "",
        stock: p.stock_quantity ?? 0,
      }));

    return { recentOrders, alerts };
  } catch (error) {
    return { recentOrders: [], alerts: [] };
  }
}

// 3. NIVEL INTEGRAL: Datos por región (Customer Analytics)
export async function getIntegralData(): Promise<IntegralData> {
  // Obtener clientes para ver sus direcciones
  const { data: customers } = await api.get("customers");

  const regionCount: Record<string, number> = {};

  customers.forEach((c: { billing?: { state?: string; city?: string } }) => {
    const region = c.billing?.state || c.billing?.city || "Desconocido";
    regionCount[region] = (regionCount[region] || 0) + 1;
  });

  const salesByRegion = Object.entries(regionCount).map(([name, value]) => ({
    name,
    value,
  }));

  const totalCustomers = customers.length;

  let topRegion = "Sin datos";
  let topRegionShare = 0;

  if (salesByRegion.length > 0 && totalCustomers > 0) {
    const [maxRegion, maxValue] = Object.entries(regionCount).reduce(
      (acc, entry) => {
        const [, value] = entry;
        return value > acc[1] ? entry : acc;
      }
    );

    topRegion = maxRegion;
    topRegionShare = maxValue / totalCustomers;
  }

  return {
    salesByRegion,
    totalCustomers,
    topRegion,
    topRegionShare,
  };
}
