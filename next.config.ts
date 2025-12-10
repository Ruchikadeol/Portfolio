import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    WEB3_MAIL_ACCESS_KEY : process.env.WEB3_MAIL_ACCESS_KEY
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // This allows all hosts
      },
    ],
  },
};

export default nextConfig;
