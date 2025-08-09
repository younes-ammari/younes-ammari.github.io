import type { NextConfig } from "next";

import { withPayload } from '@payloadcms/next/withPayload'

// /** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  // Your Next.js config here
  eslint:{
    ignoreDuringBuilds: true, // Ignore ESLint errors during build
  },
  experimental: {
    reactCompiler: false,
  },
  /* config options here */
  reactStrictMode: true,
  images: {
    unoptimized: true, // Disable image optimization
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // output: "export",
}

// Make sure you wrap your `nextConfig`
// with the `withPayload` plugin
export default withPayload(nextConfig);
