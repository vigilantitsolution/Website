import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  turbopack: {
    // Lock workspace root to THIS project folder only.
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
