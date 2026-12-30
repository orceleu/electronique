import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  // app/global-not-found.tsx: there is no single root layout any more.
  experimental: { globalNotFound: true },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
