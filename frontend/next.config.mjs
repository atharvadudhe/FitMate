/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // In production, TypeScript errors should fail the build
    ignoreBuildErrors: process.env.NODE_ENV === 'development',
  },
  images: {
    domains: ['fitmate-la23.onrender.com'],
    unoptimized: false,
  },
  // Output as standalone for better deployment compatibility
  output: 'standalone',
  // Enable React strict mode for better development
  reactStrictMode: true,
  // Compression for better performance
  compress: true,
  // Configure allowed domains for API calls
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT' },
          { key: 'Access-Control-Allow-Headers', value: 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization' },
        ],
      },
    ]
  }
}

export default nextConfig
