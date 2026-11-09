import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  async redirects() {
    return [{ source: "/ask", destination: "/", permanent: false }];
  },
};

export default nextConfig;
