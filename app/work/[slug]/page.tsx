import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react'
import Navbar from '@/components/navbar'
import PageHero from '@/components/page-hero'
import SiteFooter from '@/components/site-footer'
import { projects, getProject } from '@/lib/projects'
import { CV_URL, siteUrl } from '@/lib/site'

export const dynamicParams = false

// SocietyLedger has its own hand-written page, so it is left out here.
export function generateStaticParams() {
  return projects.filter((p) => !p.href).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  const title = `${project.name}: Flutter Project | Amin Ganja`
  const description = `${project.summary} Built with ${project.stack.slice(0, 4).join(', ')} by Amin Ganja.`
  const url = `/work/${project.slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [{ url: '/og-image.png' }], type: 'article' },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project || project.href) notFound()

  const others = projects.filter((p) => p.slug !== project.slug)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${siteUrl}/work` },
      { '@type': 'ListItem', position: 3, name: project.name, item: `${siteUrl}/work/${project.slug}` },
    ],
  }

  return (
    <div className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      <PageHero eyebrow={project.tag} title={project.name} subtitle={project.summary} />

      <main className="w-full px-4 md:px-8 pb-24">
        <div className="max-w-3xl mx-auto space-y-14 md:space-y-16">
          <section className="grid grid-cols-2 sm:grid-cols-4 rounded-2xl border border-white/10 divide-x divide-y sm:divide-y-0 divide-white/10 overflow-hidden">
            {project.facts.map((f) => (
              <div key={f.label} className="text-center px-3 py-6">
                <p className="text-sm font-bold text-white">{f.value}</p>
                <p className="text-[11px] text-gray-500 font-medium mt-1">{f.label}</p>
              </div>
            ))}
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-5">About the app</h2>
            <div className="space-y-4 text-base md:text-lg text-gray-300 leading-relaxed">
              {project.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-5">What I worked on</h2>
            <ul className="space-y-3">
              {project.built.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm md:text-base text-gray-300 leading-relaxed">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-6">
              {project.stack.map((t) => (
                <span key={t} className="px-3 py-1.5 text-xs md:text-sm rounded-md border border-white/10 bg-white/[0.03] text-gray-300">
                  {t}
                </span>
              ))}
            </div>
          </section>

          {project.stores.length > 0 && (
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-5">See it in the store</h2>
              <div className="flex flex-wrap gap-3">
                {project.stores.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.03] text-sm font-medium text-white hover:border-white/35 hover:bg-white/[0.07] transition-colors"
                  >
                    {s.label}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </section>
          )}

          <p className="text-xs text-gray-500 leading-relaxed">
            &ldquo;About the app&rdquo; summarizes the public store listing, checked in December 2026, and the listing can
            change. &ldquo;What I worked on&rdquo; is my own part of the project. The app and its name belong to the
            client.
            {project.thumbnailSource && (
              <>
                {' '}The thumbnail is the app icon from the{' '}
                <a
                  href={project.thumbnailSource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-white"
                >
                  {project.thumbnailSource.label}
                </a>
                .
              </>
            )}
          </p>

          <section className="text-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/0 px-6 py-10 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Want the full picture?</h2>
            <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto mb-6">
              My CV lists every role and project, or you can send me a message.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={CV_URL}
                download
                className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download my CV
              </a>
              <Link
                href="/contact"
                className="px-7 py-3 rounded-lg border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                Get in touch
              </Link>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-4">More projects</h2>
            <ul className="space-y-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={o.href ?? `/work/${o.slug}`}
                    className="text-sm md:text-base text-gray-300 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
                  >
                    {o.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/work" className="mt-8 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
              All work
            </Link>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
