/** @type {import('next').NextConfig} */
const nextConfig = {
  // Image optimization for thumbnails
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.ytimg.com',
        pathname: '/**',
      },
    ],
    // Enable AVIF format for better compression
    formats: ['image/avif', 'image/webp'],
  },

  // Headers for caching
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=300, stale-while-revalidate=600',
          },
        ],
      },
    ];
  },

  // Redirects (optional)
  async redirects() {
    return [];
  },

  // Compression
  compress: true,

  // Fast refresh for development
  reactStrictMode: true,

  // SWR configuration for data fetching
  swcMinify: true,
};

module.exports = nextConfig;
