import type { NextConfig } from "next";
const isDev = process.env.NODE_ENV !== "production";

const nextConfig: NextConfig = {
  images: {
    domains: ["frutivethy.test"],
    unoptimized: isDev,
  },
};

export default nextConfig;
