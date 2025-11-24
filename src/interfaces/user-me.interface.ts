export interface UserData {
  id: number;
  username: string;
  name: string;
  first_name: string;
  last_name: string;
  email: string;
  url: string;
  description: string;
  link: string;
  locale: string;
  nickname: string;
  slug: string;
  roles: string[];
  registered_date: Date;
  capabilities: { [key: string]: boolean };
  extra_capabilities: ExtraCapabilities;
  avatar_urls: { [key: string]: string };
  meta: Meta;
  is_super_admin: boolean;
  woocommerce_meta: WoocommerceMeta;
  _links: Links;
}

export interface Links {
  self: Self[];
  collection: Collection[];
}

export interface Collection {
  href: string;
}

export interface Self {
  href: string;
  targetHints: TargetHints;
}

export interface TargetHints {
  allow: string[];
}

export interface ExtraCapabilities {
  administrator: boolean;
}

export interface Meta {
  persisted_preferences: unknown[];
  woocommerce_launch_your_store_tour_hidden: string;
  woocommerce_coming_soon_banner_dismissed: string;
}

export interface WoocommerceMeta {
  variable_product_tour_shown: string;
  activity_panel_inbox_last_read: string;
  activity_panel_reviews_last_read: string;
  categories_report_columns: string;
  coupons_report_columns: string;
  customers_report_columns: string;
  orders_report_columns: string;
  products_report_columns: string;
  revenue_report_columns: string;
  taxes_report_columns: string;
  variations_report_columns: string;
  dashboard_sections: string;
  dashboard_chart_type: string;
  dashboard_chart_interval: string;
  dashboard_leaderboard_rows: string;
  order_attribution_install_banner_dismissed: string;
  homepage_layout: string;
  homepage_stats: string;
  task_list_tracked_started_tasks: string;
  android_app_banner_dismissed: string;
  launch_your_store_tour_hidden: string;
  coming_soon_banner_dismissed: string;
}
