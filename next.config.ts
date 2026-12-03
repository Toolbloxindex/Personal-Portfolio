import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { staticGenerationMaxConcurrency: 3, cpus: 4 },
  outputFileTracingIncludes: { "/proofs/**": ["./content/proofs/**/*.md"] },
};

export default nextConfig;
