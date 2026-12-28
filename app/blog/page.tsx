import type { Metadata } from 'next'

import Navbar from '@/components/navbar'
import PageHero from '@/components/page-hero'
import SiteFooter from '@/components/site-footer'
import BlogCard from '@/components/blog-card'
import { getAllPosts, siteUrl } from '@/lib/blog'

const title = 'Mobile App Planning and Flutter Guides | Amin Ganja'
const description =
  'Plan a first release, compare app quotes or hand a stalled Flutter app to a new developer. Read practical guides on payments, Supabase and more.'
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    title,
    description,
    url: '/blog',
    images: [{ url: '/share.png' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/share.png'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Amin Ganja Blog',
  url: `${siteUrl}/blog`,
  author: {
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: 'Amin Ganja',
    url: `${siteUrl}/`,
  },
  blogPost: getAllPosts().map((p) => ({
    '@type': 'BlogPosting',
    headline: p.title,
    url: `${siteUrl}/blog/${p.slug}`,
    datePublished: p.datePublished,
  })),
}

export default function BlogIndexPage() {
  const posts = getAllPosts()
  return (
    <div className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="content">
        <PageHero
          eyebrow="Blog"
          title="Notes on building mobile apps"
          subtitle={description}
        />
        <section className="pb-12">
          <h2 className="sr-only">Articles</h2>
          <div className="wrap reading-list">
            {posts.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
