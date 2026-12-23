import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site: no server needed. `pnpm build` copies the result to docs/,
  // which GitHub Pages serves.
  output: "export",
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
