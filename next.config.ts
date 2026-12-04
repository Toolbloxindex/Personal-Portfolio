import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { staticGenerationMaxConcurrency: 3, cpus: 4 },
  async redirects() {
    return [
      { source: "/research", destination: "/proofs", permanent: true },
      { source: "/research/negami-fold14", destination: "/proofs/negami-fold14", permanent: true },
      { source: "/research/negami-fold14.pdf", destination: "/proofs/negami-fold14.pdf", permanent: true },
      { source: "/research/integer-complexity-a52", destination: "/proofs/integer-complexity-a52", permanent: true },
      { source: "/research/integer-complexity-a52.pdf", destination: "/proofs/integer-complexity-a52.pdf", permanent: true },
    ];
  },
  outputFileTracingIncludes: { "/proofs/**": ["./content/proofs/**/*.md"] },
};

export default nextConfig;
