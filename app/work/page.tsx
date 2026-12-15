import type { Metadata } from 'next'
import Link from 'next/link'
import { Download, Plus } from 'lucide-react'
import Navbar from '@/components/navbar'
import PageHero from '@/components/page-hero'
import ProjectCard from '@/components/project-card'
import SiteFooter from '@/components/site-footer'
import { projects } from '@/lib/projects'
import { CV_URL } from '@/lib/site'

const title = 'Flutter Projects and Case Studies | Amin Ganja'
const description =
  'Flutter apps I have built for clients in the USA, Mexico and India, plus my own products. Store listings, the stack and what I worked on in each project.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work' },
  openGraph: { title, description, url: '/work', images: [{ url: '/my_society_ledger.png' }], type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: ['/my_society_ledger.png'] },
}

const carriesOver = [
  {
    title: 'Access rules on the server',
    body: 'SocietyLedger has three user roles and row-level security on all 12 database tables. A health app needs the same thing for patients, clinicians and admins.',
  },
  {
    title: 'No raw queries from the app',
    body: 'More than 44 data operations run as PostgreSQL functions on the server, so the phone never decides who may read what. That is the pattern I use for patient data.',
  },
  {
    title: 'A solo build with a fixed scope',
    body: 'It went from idea to production-ready in 30 to 35 days, planned feature by feature before any code. Pilots run the same way.',
  },
]

export default function WorkPage() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />

      <PageHero
        eyebrow="My Work"
        title="Flutter projects"
        subtitle="Apps I've built for clients and for myself, with the stack and my part in each."
      />

      <main className="w-full px-4 md:px-8 pb-24">
        <div className="max-w-3xl mx-auto space-y-5 text-base md:text-lg text-gray-300 leading-relaxed mb-14 md:mb-16">
          <p>
            Most of these are client apps, live on the App Store or Google Play. Each page says what the app does,
            based on its public listing, and separately what I worked on myself.
          </p>
          <p>
            SocietyLedger is the one I built alone from idea to launch, so it has a full case study. If you need
            something similar built, see my{' '}
            <Link href="/services" className="text-white underline underline-offset-4">services for startups</Link>.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <h2 className="sr-only">Projects</h2>
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}

          <div className="flex flex-col items-center justify-center text-center gap-3 rounded-2xl border border-dashed border-white/15 p-10 min-h-[280px]">
            <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-gray-500">
              <Plus className="w-5 h-5" />
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-[16rem]">
              Next up: BloomCare, a prenatal blood pressure monitoring demo built on a SMART on FHIR sandbox.
            </p>
          </div>
        </div>

        <section className="max-w-3xl mx-auto mt-24">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">What carries over to a health app</h2>
          <p className="text-sm md:text-base text-gray-400 leading-relaxed mb-8">
            A housing society app and a pregnancy app have little in common on the surface. Underneath, the hard
            parts are similar: several kinds of users, private records that only some of them may see, and money or
            health decisions that depend on the data being right.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {carriesOver.map((c) => (
              <div key={c.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <h3 className="text-base font-bold text-white mb-2">{c.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm md:text-base text-gray-400 leading-relaxed">
            For the privacy side, read my article on{' '}
            <Link href="/blog/hipaa-compliant-push-notifications-pregnancy-apps" className="text-white underline underline-offset-4">
              push notifications in pregnancy apps
            </Link>
            .
          </p>
        </section>

        <div className="max-w-6xl mx-auto text-center mt-20">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Building an MVP, or hiring a Flutter developer?</h2>
          <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto mb-6">
            Send me your idea or the job description and I&apos;ll reply within a day.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={CV_URL}
              download
              className="inline-flex items-center gap-2 px-8 py-3 md:py-4 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              <Download className="w-4 h-4" />
              Download my CV
            </a>
            <Link
              href="/contact"
              className="px-8 py-3 md:py-4 rounded-lg border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors duration-300"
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
