import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'selfimotors.com', // Added as a separate object
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;