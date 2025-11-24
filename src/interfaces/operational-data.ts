import { OrderStatus } from "./orders";

export interface OperationalRecentOrder {
  id: number;
  customer: string;
  total: string;
  status: OrderStatus;
  date: string;
}
export interface OperationalAlert {
  name: string;
  stock: number;
  threshold?: number;
}

export interface OperationalData {
  recentOrders: OperationalRecentOrder[];
  alerts: OperationalAlert[];
}
