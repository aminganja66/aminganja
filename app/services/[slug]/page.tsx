import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/navbar'
import PageHero from '@/components/page-hero'
import SiteFooter from '@/components/site-footer'
import { getAllServices, getService } from '@/lib/services'
import { siteUrl } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllServices().map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  const url = `/services/${service.slug}`
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: { title: service.title, description: service.description, url, images: [{ url: '/share.png' }], type: 'website' },
    twitter: { card: 'summary_large_image', title: service.title, description: service.description, images: ['/share.png'] },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const repair = slug === 'flutter-app-repair'
  const firstRelease = slug === 'mvp-development-for-startups' || slug === 'flutter-app-development-for-startups'
  const contactUrl = repair ? '/contact?project=repair'
    : firstRelease ? '/contact?project=build'
    : slug === 'web-app-development-for-startups' ? '/contact?project=web'
    : '/contact'
  const group = service.group ?? 'startup'
  const isWomensHealth = group === 'womens-health'
  // Three related services: the same group first, then the rest.
  const all = getAllServices().filter((s) => s.slug !== service.slug)
  const others = [
    ...all.filter((s) => (s.group ?? 'startup') === group),
    ...all.filter((s) => (s.group ?? 'startup') !== group),
  ].slice(0, 3)
  const url = `${siteUrl}/services/${service.slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.h1,
        description: service.description,
        url,
        serviceType: service.name,
        provider: { '@id': `${siteUrl}/#person` },
        areaServed: 'Worldwide',
        ...(isWomensHealth && { audience: { '@type': 'Audience', audienceType: "Women's health and femtech startups" } }),
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
          { '@type': 'ListItem', position: 3, name: service.name, item: url },
        ],
      },
    ],
  }

  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <PageHero eyebrow="Services" title={service.h1} subtitle={service.summary} />

      <main id="content" className="w-full px-4 md:px-8 pb-24">
        <div className="max-w-3xl mx-auto space-y-16 md:space-y-20">
          <section className="space-y-5 text-base md:text-lg text-gray-300 leading-relaxed">
            {service.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-9">
            <h2 className="text-lg md:text-xl font-semibold text-white mb-3">Who this is for</h2>
            <p className="text-base text-gray-400 leading-relaxed">{service.audience}</p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-8">{repair ? 'What’s blocking your release?' : 'What I can build for you'}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {service.features.map((f) => (
                <div key={f.title}>
                  <h3 className="text-base md:text-lg font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-base text-gray-400 leading-relaxed">{f.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">How I work on it</h2>
            <ul className="space-y-3">
              {service.approach.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-gray-300 leading-relaxed">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
            {isWomensHealth ? (
              <p className="mt-6 text-sm text-gray-500 leading-relaxed">
                See the full{' '}
                <Link href="/process" className="text-gray-300 underline underline-offset-4 hover:text-white">
                  process and pricing
                </Link>{' '}
                or{' '}
                <Link href="/#about" className="text-gray-300 underline underline-offset-4 hover:text-white">
                  read about me
                </Link>
                .
              </p>
            ) : (
              <p className="mt-6 text-sm text-gray-500 leading-relaxed">
                To see how this plays out in a real project, read the{' '}
                <Link href={repair ? '/work/the-asl-shop' : '/work/societyledger'} className="text-gray-300 underline underline-offset-4 hover:text-white">
                  {repair ? 'ASL Shop case study' : 'SocietyLedger case study'}
                </Link>{' '}
                or see the{' '}
                <Link href="/process" className="text-gray-300 underline underline-offset-4 hover:text-white">
                  process and pricing
                </Link>
                .
              </p>
            )}
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">Common questions</h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {service.faqs.map((f) => (
                <div key={f.q} className="py-6">
                  <h3 className="text-base font-semibold text-white mb-2">{f.q}</h3>
                  <p className="text-base text-gray-400 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-4">Further reading</h2>
            <ul className="space-y-2">
              {service.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="text-base text-gray-300 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="service-inquiry">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
              {repair ? 'Where does the app get stuck?' : isWomensHealth ? 'Have a pilot or launch coming up?' : 'Have a project in mind?'}
            </h2>
            <p className="text-gray-400 text-base max-w-md mx-auto mb-6">
              {repair ? 'Tell me what you tried, what happened and which phone you used. Please leave out private data.' : 'Tell me what you want people to do. If you’re considering another technology or already use one, I’ll help you compare your options.'}
            </p>
            <Link
              href={contactUrl}
              className="inline-block px-8 py-3 md:py-4 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition-colors duration-300"
            >
              {repair ? 'Describe the problem' : firstRelease ? 'Plan your first release' : 'Discuss your project'}
            </Link>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-4">Other services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {others.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="service-link"
                >
                  <p className="text-base">{s.name}</p>
                  <span className="service-label">
                    Read more
                    <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
