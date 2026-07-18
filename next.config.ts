import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  experimental: {
    webVitalsAttribution: ["CLS", "LCP", "FCP", "TTFB", "INP"],
  },
};

export default nextConfig;
