import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Helps Turbopack/webpack resolve `next` when the repo path contains spaces (e.g. "new red").
  outputFileTracingRoot: path.join(__dirname),
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "assets.toptal.io" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "i.pravatar.cc" },
    ],
  },
};

export default nextConfig;
