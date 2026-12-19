import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 750, 828, 960, 1080, 1200, 1440],
    imageSizes: [128, 192, 256, 320],
    qualities: [75, 85],
  },
};

export default nextConfig;
