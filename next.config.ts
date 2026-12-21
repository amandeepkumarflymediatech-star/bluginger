import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/menu",
        destination: "/our-menu",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
