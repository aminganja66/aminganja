import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { DM_Serif_Display, Geist, Geist_Mono } from 'next/font/google'
import CursorGlow from '@/components/cursor-glow'
import { CONTACT_EMAIL, GOOGLE_SITE_VERIFICATION, JOB_TITLE, siteUrl } from '@/lib/site'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
// Logo lockup name, matching the A1 Didone lockup in Figma
const dmSerif = DM_Serif_Display({ variable: '--font-dm-serif', weight: '400', subsets: ['latin'] })

const siteTitle = "Amin Ganja | Startup MVP and Women's Health App Developer, Ahmedabad"
const siteDescription =
  "Anyone can open an AI tool. Few know how to ship with it. I build startup MVPs and women's health apps with Flutter, Next.js and Supabase, using Claude Code with every line reviewed. 5 years of Flutter, Ahmedabad."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: 'Amin Ganja',
  authors: [{ name: 'Amin Ganja', url: siteUrl }],
  creator: 'Amin Ganja',
  publisher: 'Amin Ganja',
  category: 'technology',
  referrer: 'origin-when-cross-origin',
  formatDetection: { email: false, address: false, telephone: false },
  keywords: [
    'MVP developer for startups',
    'AI MVP developer',
    'femtech app developer',
    "women's health app development",
    'pregnancy app developer',
    'fertility app developer',
    'HIPAA compliant Flutter app',
    'MVP development India',
    'startup MVP builder',
    'Flutter developer',
    'remote Flutter developer',
    'Flutter developer Ahmedabad',
    'Flutter developer India',
    'mobile app developer Flutter',
    'Flutter BLoC clean architecture',
    'Flutter Supabase developer',
    'Next.js developer',
    'React developer Ahmedabad',
    'web developer Ahmedabad',
    'Flutter developer for startups',
    'Supabase developer',
    'Claude Code developer',
    'AI-augmented developer',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: { canonical: '/' },
  ...(GOOGLE_SITE_VERIFICATION && { verification: { google: GOOGLE_SITE_VERIFICATION } }),
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: '/',
    siteName: 'Amin Ganja',
    locale: 'en_US',
    images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'Amin Ganja, startup MVP and women\'s health app developer' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og-image.png'],
  },
  other: {
    'theme-color': '#0a0a0a',
  },
  icons: {
    // Google Search needs a square favicon whose size is a multiple of 48px
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Amin Ganja',
      jobTitle: JOB_TITLE,
      url: `${siteUrl}/`,
      image: `${siteUrl}/amin-nobg.png`,
      email: CONTACT_EMAIL,
      knowsAbout: [
        'MVP development for startups',
        "Women's health and femtech app development",
        'HIPAA-aware Flutter apps',
        'FHIR and SMART on FHIR',
        'Flutter',
        'Dart',
        'BLoC state management',
        'Clean Architecture',
        'Supabase',
        'PostgreSQL',
        'iOS and Android app development',
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Web development',
        'Payment integration',
        'Claude Code',
        'AI-assisted development',
      ],
      hasOccupation: {
        '@type': 'Occupation',
        name: JOB_TITLE,
        occupationLocation: { '@type': 'City', name: 'Ahmedabad' },
        skills: 'Flutter, Dart, BLoC, Clean Architecture, Supabase, Next.js, React, TypeScript',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'L.J. Institute of Engineering and Technology',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ahmedabad',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
      description:
        "Flutter and web developer with 5 years of experience building startup MVPs, women's health apps, Next.js websites and Supabase backends.",
      sameAs: [
        'https://www.linkedin.com/in/amin-ganja',
        'https://github.com/aminganja66',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: 'Amin Ganja',
      description: siteDescription,
      publisher: { '@id': `${siteUrl}/#person` },
      inLanguage: 'en',
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${dmSerif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      {/* Extensions such as ColorZilla add attributes to <body> before React loads; ignore those mismatches here only */}
      <body className="font-sans antialiased" suppressHydrationWarning>
        <CursorGlow />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
