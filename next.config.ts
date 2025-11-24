import type { NextConfig } from "next";
const isDev = process.env.NODE_ENV !== "production";

const nextConfig: NextConfig = {
  images: {
    domains: ["frutivethy.test"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lavenderblush-zebra-377415.hostingersite.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
    unoptimized: isDev,
  },
};

export default nextConfig;
