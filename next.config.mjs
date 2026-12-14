/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
]

const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }]
  },
  // The old vercel.app address served a duplicate copy of the site. Send it, and any path on it, to the real domain.
  async redirects() {
    return [
      // Freelance pages are retired while I'm looking for a full-time role. The files are still in the repo.
      { source: '/pricing', destination: '/about', permanent: true },
      { source: '/process', destination: '/about', permanent: true },
      { source: '/why-me', destination: '/about', permanent: true },
      // The women's health service pages were replaced by startup services.
      { source: '/services/pregnancy-postpartum-app-development', destination: '/services', permanent: true },
      { source: '/services/fertility-app-development', destination: '/services', permanent: true },
      { source: '/services/menopause-app-development', destination: '/services', permanent: true },
      { source: '/services/hipaa-compliant-flutter-app-development', destination: '/services', permanent: true },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'aminganja.vercel.app' }],
        destination: 'https://www.aminganja.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
