import api from "@/lib/woocommerce";

export type SortBy = "recent" | "ltv" | "orders";

export interface AdminCustomerRow {
  id: number;
  name: string;
  email: string;
  country: string;
  orders: number;
  totalSpent: number;
  lastOrder: string | null;
}

export interface CustomersKpis {
  totalCustomers: number;
  newCustomers30d: number;
  avgTicketPerCustomer: number;
  topCustomerName: string | null;
  topCustomerTotalSpent: number | null;
}

// Tipo mínimo para WooCommerce customer (v3)
interface WooCustomer {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  username: string;
  billing: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    country: string;
    state: string;
    city: string;
    postcode: string;
  };
  date_created: string;
  orders_count: number;
  total_spent: string;
  last_order_date: string | null;
}

export interface AdminCustomersData {
  customers: AdminCustomerRow[];
  kpis: CustomersKpis;
}

export async function getAdminCustomersData(): Promise<AdminCustomersData> {
  // Traemos hasta 100 clientes, ordenados por fecha de registro
  const { data } = (await api.get("customers", {
    per_page: 100,
    orderby: "registered_date",
    order: "desc",
  })) as { data: WooCustomer[] };

  const now = new Date();
  const cutoff30d = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  let newCustomers30d = 0;
  let sumTotalSpent = 0;
  let countWithSpending = 0;
  let topCustomerName: string | null = null;
  let topTotalSpent = 0;

  const customers: AdminCustomerRow[] = data.map((c) => {
    const fullNameFromBilling = `${c.billing?.first_name ?? ""} ${
      c.billing?.last_name ?? ""
    }`.trim();
    const fullNameFromUser = `${c.first_name ?? ""} ${
      c.last_name ?? ""
    }`.trim();

    const name =
      fullNameFromBilling || fullNameFromUser || c.username || c.email;

    const createdDate = new Date(c.date_created);
    if (!Number.isNaN(createdDate.getTime()) && createdDate >= cutoff30d) {
      newCustomers30d++;
    }

    const totalSpent = parseFloat(c.total_spent || "0") || 0;
    if (totalSpent > 0) {
      sumTotalSpent += totalSpent;
      countWithSpending++;
      if (totalSpent > topTotalSpent) {
        topTotalSpent = totalSpent;
        topCustomerName = name;
      }
    }

    const lastOrderDate =
      c.last_order_date && c.last_order_date !== "0000-00-00T00:00:00"
        ? c.last_order_date
        : null;

    return {
      id: c.id,
      name,
      email: c.email || c.billing?.email,
      country: c.billing?.country || "N/D",
      orders: c.orders_count || 0,
      totalSpent,
      lastOrder: lastOrderDate,
    };
  });

  const avgTicketPerCustomer =
    countWithSpending > 0 ? sumTotalSpent / countWithSpending : 0;

  const kpis: CustomersKpis = {
    totalCustomers: data.length,
    newCustomers30d,
    avgTicketPerCustomer,
    topCustomerName,
    topCustomerTotalSpent: topCustomerName ? topTotalSpent : null,
  };

  return { customers, kpis };
}
