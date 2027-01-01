import createMDX from '@next/mdx'
import type { NextConfig } from 'next'

const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  poweredByHeader: false,
  outputFileTracingIncludes: {
    '/**/*': ['./src/app/blog/**/*.mdx', './src/app/projects/**/*.mdx'],
  },
  experimental: {
    mdxRs: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 90],
    remotePatterns: [{ hostname: 'cdn.polyhaven.com' }, { hostname: 'dl.polyhaven.org' }],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/uses',
        destination: '/about',
        permanent: true,
      },
    ]
  },
} satisfies NextConfig

const withMDX = createMDX()

export default withMDX(nextConfig)
