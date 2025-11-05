/** @type {import('next').NextConfig} */
const nextConfig = {
  // Turbopack is disabled by default in Next.js 15+
  async headers() {
    return [
      {
        // Match all .mp4 and .webm files anywhere in the project
        source: '/:all*(mp4|webm)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  serverExternalPackages: ["pdfkit"],
};

export default nextConfig;
