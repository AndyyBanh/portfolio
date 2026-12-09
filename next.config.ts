import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
    ],
  },
  async redirects() {
    return [
      { source: "/experience", destination: "/career", permanent: true },
      { source: "/about", destination: "/writing/out-of-reach", permanent: true },
    ];
  },
};

export default nextConfig;
