/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  eslint: {
    // motion from framer-motion triggers false positive no-unused-vars
    // (used as <motion.div> in JSX member expressions)
    ignoreDuringBuilds: true,
  },
  // the plain-text copies for AI agents (scripts/agent-md.mjs) are never indexed at their own address
  async headers() {
    return [{ source: '/md/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }, { key: 'Content-Type', value: 'text/markdown; charset=utf-8' }] }]
  },
  async redirects() {
    return [
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/services/web-design/gifting', destination: '/services/web-design', permanent: false },
      { source: '/services/web-design/finance', destination: '/services/web-design/investment-leadership', permanent: true },
      { source: '/services/web-design/nonprofit', destination: '/services/web-design/investment-leadership', permanent: true },
      { source: '/cookie-policy', destination: '/privacy#cookies', permanent: true },
      { source: '/cookies', destination: '/privacy#cookies', permanent: true },
      { source: '/terms-of-use', destination: '/terms', permanent: true },
      { source: '/terms-and-conditions', destination: '/terms', permanent: true },
      { source: '/disclaimer', destination: '/terms#disclaimer', permanent: true },
      { source: '/industries/law-firms', destination: '/industries/personal-injury-law-firms', permanent: true },
      { source: '/industries/rehab-chiro', destination: '/industries/pi-medical-providers', permanent: true },
      { source: '/industries/construction', destination: '/industries/construction-trades', permanent: true },
      { source: '/industries/plumbing-roofing', destination: '/industries/construction-trades', permanent: true },
      { source: '/minai', destination: '/services', permanent: true },
      { source: '/portal', destination: '/services/ai-production', permanent: true },
      { source: '/the-mark', destination: '/services/linkedin-for-ceos', permanent: true },
      { source: '/the-mark/:page(apply|about|case-studies)', destination: '/services/linkedin-for-ceos/:page', permanent: true },
      { source: '/the-mark/case-studies/:slug(tung-cao|loc-dang)', destination: '/services/linkedin-for-ceos/case-studies/:slug', permanent: true },
    ]
  },
}

export default nextConfig
