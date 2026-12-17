import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/navbar'
import PageHero from '@/components/page-hero'
import SiteFooter from '@/components/site-footer'
import { getServicesByGroup, serviceGroups } from '@/lib/services'

const title = "Startup MVP and Women's Health App Development | Amin Ganja"
const description =
  "MVP development for startups, built with AI and reviewed line by line, plus Flutter apps for women's health and femtech teams. One developer in Ahmedabad."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/services' },
  openGraph: { title, description, url: '/services', images: [{ url: '/og-image.png' }], type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
}

export default function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />

      <PageHero
        eyebrow="Services"
        title="Startup MVPs and women's health apps"
        subtitle="Two things I build, from the first call to the store release."
      />

      <main className="w-full px-4 md:px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mx-auto space-y-5 text-base md:text-lg text-gray-300 leading-relaxed mb-14 md:mb-16">
            <p>
              I build two kinds of projects. The first is the first version of a startup product, a Flutter app or a
              Next.js web app on Supabase. The second is women&apos;s health apps, such as pregnancy, fertility and menopause
              apps, where privacy and health data need extra care.
            </p>
            <p>
              Each page below says who the work suits, what I usually build and how I go about it. Both kinds follow the
              same five steps, from a written scope to a full handover.
            </p>
            <p>
              I work AI-augmented with Claude Code, which keeps small projects moving. I read and test everything it
              writes, so you get code a person stands behind.
            </p>
          </div>

          {serviceGroups.map((g) => (
            <section key={g.id} className="mb-14 md:mb-16" aria-labelledby={`group-${g.id}`}>
              <h2 id={`group-${g.id}`} className="text-2xl md:text-3xl font-bold text-white">{g.heading}</h2>
              <p className="mt-2 mb-6 text-sm md:text-base text-gray-400">{g.blurb}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {getServicesByGroup(g.id).map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8 hover:border-white/25 hover:bg-white/[0.04] transition-all duration-300"
                  >
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">{s.name}</h3>
                    <p className="mt-2 text-sm md:text-base text-gray-400 leading-relaxed">{s.summary}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white">
                      See what&apos;s included
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}

          <p className="text-center text-sm text-gray-500">
            See how a project runs on the{' '}
            <Link href="/process" className="text-gray-300 underline underline-offset-4 hover:text-white">process page</Link>
            , or{' '}
            <Link href="/why-me" className="text-gray-300 underline underline-offset-4 hover:text-white">why women&apos;s health teams work with me</Link>.
          </p>

          <div className="text-center mt-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Not sure what you need?</h2>
            <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto mb-6">
              Send me a few lines about your idea and your users. I&apos;ll reply within a day.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 md:py-4 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition-colors duration-300"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
