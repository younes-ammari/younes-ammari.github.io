/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https', // Allow only HTTPS protocol for security
        hostname: '**',    // Match any domain
      },
    ],
  },
};

export default nextConfig;
