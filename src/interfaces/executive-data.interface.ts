/**
 * Link structure from WooCommerce API
 */
export interface WooCommerceLink {
  href: string;
}

export interface WooCommerceLinks {
  about: WooCommerceLink[];
}

/**
 * Individual totals for a specific date period
 */
export interface SalesTotalsByPeriod {
  sales: string;
  orders: number;
  items: number;
  tax: string;
  shipping: string;
  discount: string;
  customers: number;
}

/**
 * Sales totals grouped by time period (day, month, etc.)
 * Keys are date strings in format YYYY-MM-DD
 */
export type SalesTotalsGrouped = Record<string, SalesTotalsByPeriod>;

/**
 * WooCommerce Sales Report Response
 * This matches the structure returned by the /reports/sales endpoint
 */
export interface WooCommerceSalesReport {
  total_sales: string;
  net_sales: string;
  average_sales: string;
  total_orders: number;
  total_items: number;
  total_tax: string;
  total_shipping: string;
  total_refunds: number;
  total_discount: string;
  totals_grouped_by: string;
  totals: SalesTotalsGrouped;
  total_customers: number;
  _links: WooCommerceLinks;
}

/**
 * Array type for the sales report response
 * The WooCommerce API typically returns an array with a single report object
 */
export type WooCommerceSalesReportResponse = WooCommerceSalesReport[];
