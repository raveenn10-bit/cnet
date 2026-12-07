import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Images are pre-optimised WebP files; serving them directly avoids the
    // Vercel Image Optimization quota (402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED).
    unoptimized: true,
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
