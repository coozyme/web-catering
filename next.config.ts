import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   // Enable static exports for optimal performance
   output: 'export',
   trailingSlash: true,
   images: {
      unoptimized: true,
   },
};

export default nextConfig;
