import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  experimental: { staticGenerationMaxConcurrency: 3, cpus: 4 },
};

export default nextConfig;
