import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@nexora/types',
    '@nexora/shared',
    '@nexora/auth',
    '@nexora/api',
    '@nexora/ui',
    '@nexora/components',
  ],
};

export default nextConfig;
