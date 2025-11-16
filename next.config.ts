/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // DiceBear Avatar API (for generated avatars)
      {
        protocol: 'https',
        hostname: 'api.dicebear.com',
        pathname: '/**',
      },
      // Flag CDN (for country flags)
      {
        protocol: 'https',
        hostname: 'flagcdn.com',
        pathname: '/**',
      },
      // Add other image domains as needed
      // {
      //   protocol: 'https',
      //   hostname: 'your-image-cdn.com',
      //   pathname: '/**',
      // },
    ],
  },
};

module.exports = nextConfig;