export interface Image {
  id: string | number;
  src: string;
}

export interface MetaData {
  id?: number;
  key: string;
  value?: unknown;
  display_key?: string;
  display_value?: string;
}

export interface Address {
  first_name: string;
  last_name: string;
  company: string;
  address_1: string;
  address_2: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email?: string;
  phone?: string;
}

export interface LineItem {
  id: number;
  name: string;
  product_id: number;
  variation_id: number;
  quantity: number;
  tax_class: string;
  subtotal: string;
  subtotal_tax: string;
  total: string;
  total_tax: string;
  taxes: unknown[];
  meta_data: MetaData[];
  sku: string;
  global_unique_id: string;
  price: number;
  image?: Image;
  parent_name?: string | null;
}

export interface ShippingLine {
  id: number;
  method_title: string;
  method_id: string;
  instance_id: string;
  total: string;
  total_tax: string;
  taxes: unknown[];
  tax_status?: string;
  meta_data?: MetaData[];
}

export interface FeeLine {
  id?: number;
  name?: string;
  total?: string;
  total_tax?: string;
  taxes?: unknown[];
  meta_data?: MetaData[];
}

export interface CouponLine {
  id?: number;
  code?: string;
  discount?: string;
  discount_tax?: string;
  meta_data?: MetaData[];
}

export interface Refund {
  id?: number;
  reason?: string;
  total?: string;
}

export interface TaxLine {
  id?: number;
  rate_id?: number | string;
  code?: string;
  title?: string;
  total?: string;
  total_tax?: string;
  taxes?: unknown[];
  meta_data?: MetaData[];
}

export interface LinkTargetHints {
  allow?: string[];
}

export interface LinkObject {
  href: string;
  targetHints?: LinkTargetHints;
  embeddable?: boolean;
}

export interface Links {
  self?: LinkObject[];
  collection?: LinkObject[];
  email_templates?: LinkObject[];
  customer?: LinkObject[];
}
// types/woocommerce.ts

export type OrderStatus =
  | "pending"
  | "processing"
  | "on-hold"
  | "completed"
  | "cancelled"
  | "refunded"
  | "failed"
  | "trash"
  | "checkout-draft";

export interface Order {
  id: number;
  parent_id: number;
  status: OrderStatus;
  currency: string;
  version?: string;
  prices_include_tax?: boolean;
  date_created: string;
  date_modified: string;
  discount_total: string;
  discount_tax: string;
  shipping_total: string;
  shipping_tax: string;
  cart_tax: string;
  total: string;
  total_tax: string;
  customer_id: number;
  order_key: string;
  billing: Address;
  shipping: Address;
  payment_method: string;
  payment_method_title: string;
  transaction_id: string;
  customer_ip_address: string;
  customer_user_agent: string;
  created_via?: string;
  customer_note?: string;
  date_completed?: string | null;
  date_paid?: string | null;
  cart_hash?: string;
  number?: string;
  meta_data: MetaData[];
  line_items: LineItem[];
  tax_lines: TaxLine[];
  shipping_lines: ShippingLine[];
  fee_lines: FeeLine[];
  coupon_lines: CouponLine[];
  refunds: Refund[];
  payment_url?: string;
  is_editable?: boolean;
  needs_payment?: boolean;
  needs_processing?: boolean;
  date_created_gmt?: string;
  date_modified_gmt?: string;
  date_completed_gmt?: string | null;
  date_paid_gmt?: string | null;
  currency_symbol?: string;
  _links?: Links;
}

export type Orders = Order[];
