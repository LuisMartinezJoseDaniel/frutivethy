export interface RevenueStatsResponse {
  totals: {
    total_sales?: string;
    net_revenue?: string;
    refunds?: string;
    shipping?: string;
  };
  intervals: {
    interval: string; // "day"
    date_start: string; // ISO
    date_end: string;
    subtotals: {
      total_sales?: string;
      net_revenue?: string;
      refunds?: string;
      shipping?: string;
    };
  }[];
}

export interface OrdersStatsResponse {
  totals: {
    orders_count?: number;
    avg_order_value?: string;
  };
  intervals: {
    interval: string;
    date_start: string;
    date_end: string;
    subtotals: {
      orders_count?: number;
      avg_order_value?: string;
    };
  }[];
}

export interface IntegralData {
  salesByRegion: {
    name: string;
    value: number;
  }[];
  totalCustomers: number;
  topRegion: string;
  topRegionShare: number; // 0–1
}
