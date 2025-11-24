import WooCommerceRestApi, {
  WooCommerceRestApiVersion,
} from "@woocommerce/woocommerce-rest-api";

// Hack: la versión "wc-analytics" no existe en los tipos,
// pero sí existe en runtime.
const ANALYTICS_VERSION =
  "wc-analytics" as unknown as WooCommerceRestApiVersion;

const analyticsApi = new WooCommerceRestApi({
  url: process.env.NEXT_PUBLIC_WC_URL!,
  consumerKey: process.env.WC_CONSUMER_KEY!,
  consumerSecret: process.env.WC_CONSUMER_SECRET!,
  version: ANALYTICS_VERSION,
  queryStringAuth: true,
});

export default analyticsApi;
