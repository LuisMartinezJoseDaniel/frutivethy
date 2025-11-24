"use server";

import api from "@/lib/woocommerce";

type PeriodKey = "today" | "7days" | "30days" | "month" | "lastmonth";

export interface RevenuePoint {
  date: string;
  revenue: number;
}

export interface TopProduct {
  name: string;
  sales: number;
}

export interface SummaryRow {
  date: string;
  orders: number;
  revenue: number;
  avgTicket: number;
}

export interface AnalyticsKpis {
  salesToday: number;
  sales7Days: number;
  sales30Days: number;
  ticketAverage: number;
}

export interface AdvancedAnalyticsData {
  kpis: AnalyticsKpis;
  revenueSeries: RevenuePoint[];
  topProducts: TopProduct[];
  summaryRows: SummaryRow[];
}

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, delta: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + delta);
  return d;
}

function getPeriodRange(period: PeriodKey): {
  date_min: string;
  date_max: string;
} {
  const today = new Date();

  switch (period) {
    case "today": {
      const d = formatDate(today);
      return { date_min: d, date_max: d };
    }
    case "7days": {
      const end = today;
      const start = addDays(end, -6);
      return { date_min: formatDate(start), date_max: formatDate(end) };
    }
    case "30days": {
      const end = today;
      const start = addDays(end, -29);
      return { date_min: formatDate(start), date_max: formatDate(end) };
    }
    case "month": {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      const end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      return { date_min: formatDate(start), date_max: formatDate(end) };
    }
    case "lastmonth": {
      const start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const end = new Date(today.getFullYear(), today.getMonth(), 0);
      return { date_min: formatDate(start), date_max: formatDate(end) };
    }
    default: {
      const d = formatDate(today);
      return { date_min: d, date_max: d };
    }
  }
}

// Helper para /wc/v3/reports/sales
async function getSalesReport(range: { date_min: string; date_max: string }) {
  const { data } = await api.get("reports/sales", {
    date_min: range.date_min,
    date_max: range.date_max,
  });

  // Woo suele devolver un array con un solo objeto, o directamente el objeto
  const report = Array.isArray(data) ? data[0] : data;

  return report as {
    total_sales: string;
    average_sales: string;
    total_orders: number;
    totals_grouped_by: string;
    totals: Record<
      string,
      {
        sales: string;
        orders: number;
        items: number;
        tax: string;
        shipping: string;
        discount: string;
        customers: number;
      }
    >;
  };
}

// Helper para /wc/v3/reports/top_sellers
async function getTopSellers(range: { date_min: string; date_max: string }) {
  const { data } = await api.get("reports/top_sellers", {
    date_min: range.date_min,
    date_max: range.date_max,
    per_page: 5,
  });

  return data as {
    product_id: number;
    name: string;
    quantity: number;
    total: string;
  }[];
}

export async function getAdvancedAnalyticsData(
  period: PeriodKey = "30days"
): Promise<AdvancedAnalyticsData> {
  const range = getPeriodRange(period);

  // 1. Ventas últimos X días (para gráficas + resumen)
  const salesReport = await getSalesReport(range);

  const revenueSeries: RevenuePoint[] = Object.entries(salesReport.totals).map(
    ([date, stats]) => ({
      date,
      revenue: Number.parseFloat(stats.sales),
    })
  );

  const summaryRows: SummaryRow[] = Object.entries(salesReport.totals)
    .sort(([a], [b]) => (a < b ? 1 : -1)) // orden descendente por fecha
    .map(([date, stats]) => {
      const revenue = Number.parseFloat(stats.sales);
      const orders = stats.orders;
      const avgTicket = orders > 0 ? revenue / orders : 0;

      return {
        date,
        orders,
        revenue,
        avgTicket,
      };
    });

  // 2. KPIs: hoy, 7 días, 30 días
  const todayRange = getPeriodRange("today");
  const sevenDaysRange = getPeriodRange("7days");
  const thirtyDaysRange = getPeriodRange("30days");

  const [todayReport, sevenDaysReport, thirtyDaysReport] = await Promise.all([
    getSalesReport(todayRange),
    getSalesReport(sevenDaysRange),
    getSalesReport(thirtyDaysRange),
  ]);

  const kpis: AnalyticsKpis = {
    salesToday: Number.parseFloat(todayReport.total_sales || "0"),
    sales7Days: Number.parseFloat(sevenDaysReport.total_sales || "0"),
    sales30Days: Number.parseFloat(thirtyDaysReport.total_sales || "0"),
    ticketAverage: Number.parseFloat(thirtyDaysReport.average_sales || "0"),
  };

  // 3. Top productos
  const topSellersRaw = await getTopSellers(range);
  const topProducts: TopProduct[] = topSellersRaw.map((p) => ({
    name: p.name,
    sales: Number.parseFloat(p.total),
  }));

  return {
    kpis,
    revenueSeries,
    topProducts,
    summaryRows,
  };
}
