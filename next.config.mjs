/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@clerk/nextjs', 'swr'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
