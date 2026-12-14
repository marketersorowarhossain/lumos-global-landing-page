import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90], // 90 is used for the Top Cities photos
  },
};

export default nextConfig;
