/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Enable static export
  images: {
    unoptimized: true, // Disable Image Optimization API as it's not available for static exports
  },
  // Only apply basePath when building for GitHub Pages (i.e. NOT on Vercel)
  basePath: process.env.VERCEL ? '' : '/portfolio',
  assetPrefix: process.env.VERCEL ? '' : '/portfolio/',
}

export default nextConfig
