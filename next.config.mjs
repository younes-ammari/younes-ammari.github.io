/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/portfolio-vercel",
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
  output: "export",  // <=== enables static exports
};

export default nextConfig;
