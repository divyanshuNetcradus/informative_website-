import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: path.join(__dirname),
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  experimental: {
    cpus: 1,
    workerThreads: false,
    staticGenerationMaxConcurrency: 1,
    turbopackFileSystemCacheForDev: false,
    turbopackMemoryEviction: false,
  },
  async rewrites() {
    return [
      { source: "/white-papers", destination: "/resources/whitepapers" },
      { source: "/case-studies", destination: "/resources/case-studies" },
      { source: "/threat-report", destination: "/blog" },
      { source: "/compliance-guides", destination: "/resources" },
      { source: "/partners", destination: "/contact" },
      { source: "/cookies", destination: "/privacy-policy" },
      { source: "/sitemap", destination: "/sitemap.xml" },
    ];
  },
};

export default nextConfig;
