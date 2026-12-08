import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Keep the existing Cache Components behavior without opting into partial prefetching.
  partialPrefetching: false,
};

export default nextConfig;
