import EnquiryAnalytics from '@/components/enquiry-analytics'
import PortfolioMotion from '@/components/portfolio-motion'
import { Analytics } from '@vercel/analytics/next'
import { siteUrl, GOOGLE_SITE_VERIFICATION, CONTACT_EMAIL } from '@/lib/site'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import './globals.css'
import './studio.css'
import './portfolio.css'
export const metadata = {
  metadataBase: new URL(siteUrl),
  verification: { google: GOOGLE_SITE_VERIFICATION || undefined },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><a className="skip" href="#content">Skip to content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              '@id': siteUrl + '/#person',
              url: siteUrl,
              name: 'Amin Ganja',
              jobTitle: 'Independent mobile app developer',
              email: CONTACT_EMAIL,
              sameAs: [
                'https://github.com/aminganja66',
                'https://www.linkedin.com/in/amin-ganja',
              ],
            }),
          }}
        />
        {children}
        <PortfolioMotion />
        <EnquiryAnalytics />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
