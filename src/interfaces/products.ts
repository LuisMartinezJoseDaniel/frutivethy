/**
 * Product dimensions
 */
export interface WooCommerceProductDimensions {
  length: string;
  width: string;
  height: string;
}

/**
 * Product category
 */
export interface WooCommerceProductCategory {
  id: number;
  name: string;
  slug: string;
}

/**
 * Product tag
 */
export interface WooCommerceProductTag {
  id: number;
  name: string;
  slug: string;
}

/**
 * Product image
 */
export interface WooCommerceProductImage {
  id: number;
  date_created: string;
  date_created_gmt: string;
  date_modified: string;
  date_modified_gmt: string;
  src: string;
  name: string;
  alt: string;
  srcset?: string;
  sizes?: string;
  thumbnail?: string;
}

/**
 * Product download
 */
export interface WooCommerceProductDownload {
  id: string;
  name: string;
  file: string;
}

/**
 * Product attribute
 */
export interface WooCommerceProductAttribute {
  id: number;
  name: string;
  slug: string;
  position: number;
  visible: boolean;
  variation: boolean;
  options: string[];
}

/**
 * Product default attribute
 */
export interface WooCommerceProductDefaultAttribute {
  id: number;
  name: string;
  option: string;
}

/**
 * Product meta data
 */
export interface WooCommerceProductMetaData {
  id: number;
  key: string;
  value: string | number | boolean | object;
}

/**
 * Product brand (typically from a WooCommerce extension)
 */
export interface WooCommerceProductBrand {
  id: number;
  name: string;
  slug: string;
}

/**
 * Target hints for API links
 */
export interface WooCommerceTargetHints {
  allow: ("GET" | "POST" | "PUT" | "PATCH" | "DELETE")[];
}

/**
 * Link structure with optional target hints
 */
export interface WooCommerceProductLink {
  href: string;
  targetHints?: WooCommerceTargetHints;
}

/**
 * Product links collection
 */
export interface WooCommerceProductLinks {
  self: WooCommerceProductLink[];
  collection: WooCommerceProductLink[];
  [key: string]: WooCommerceProductLink[];
}

/**
 * WooCommerce Product
 * Complete interface matching the WooCommerce REST API v3 product structure
 */
export interface WooCommerceProduct {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  date_created: string;
  date_created_gmt: string;
  date_modified: string;
  date_modified_gmt: string;
  type: "simple" | "grouped" | "external" | "variable";
  status: "draft" | "pending" | "private" | "publish";
  featured: boolean;
  catalog_visibility: "visible" | "catalog" | "search" | "hidden";
  description: string;
  short_description: string;
  sku: string;
  price: string;
  regular_price: string;
  sale_price: string;
  date_on_sale_from: string | null;
  date_on_sale_from_gmt: string | null;
  date_on_sale_to: string | null;
  date_on_sale_to_gmt: string | null;
  on_sale: boolean;
  purchasable: boolean;
  total_sales: number;
  virtual: boolean;
  downloadable: boolean;
  downloads: WooCommerceProductDownload[];
  download_limit: number;
  download_expiry: number;
  external_url: string;
  button_text: string;
  tax_status: "taxable" | "shipping" | "none";
  tax_class: string;
  manage_stock: boolean;
  stock_quantity: number | null;
  backorders: "no" | "notify" | "yes";
  backorders_allowed: boolean;
  backordered: boolean;
  low_stock_amount: number | null;
  sold_individually: boolean;
  weight: string;
  dimensions: WooCommerceProductDimensions;
  shipping_required: boolean;
  shipping_taxable: boolean;
  shipping_class: string;
  shipping_class_id: number;
  reviews_allowed: boolean;
  average_rating: string;
  rating_count: number;
  upsell_ids: number[];
  cross_sell_ids: number[];
  parent_id: number;
  purchase_note: string;
  categories: WooCommerceProductCategory[];
  brands: WooCommerceProductBrand[];
  tags: WooCommerceProductTag[];
  images: WooCommerceProductImage[];
  attributes: WooCommerceProductAttribute[];
  default_attributes: WooCommerceProductDefaultAttribute[];
  variations: number[];
  grouped_products: number[];
  menu_order: number;
  price_html: string;
  related_ids: number[];
  meta_data: WooCommerceProductMetaData[];
  stock_status: "instock" | "outofstock" | "onbackorder";
  has_options: boolean;
  post_password: string;
  global_unique_id: string;
  _links: WooCommerceProductLinks;
}

/**
 * Array type for the products response
 * The WooCommerce API returns an array of products
 */
export type WooCommerceProductsResponse = WooCommerceProduct[];
