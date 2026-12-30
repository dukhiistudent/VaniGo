import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  devIndicators: false,
  redirects: async () => ["/courses", "/shop"].map((source) => ({ source, destination: "/learn", permanent: false })),
  headers: async () => [{ source: "/(sfx|voice)/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] }],
};

export default nextConfig;
