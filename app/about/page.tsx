import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import PageHero from '@/components/page-hero'
import SiteFooter from '@/components/site-footer'
import { Download } from 'lucide-react'
import { CONTACT_EMAIL, CV_URL, EXPERIENCE } from '@/lib/site'

const title = 'About Amin Ganja | Flutter and Web Developer in Ahmedabad'
const description = `Amin Ganja is a Flutter and web developer with ${EXPERIENCE} of experience building iOS and Android apps, Next.js websites and Supabase backends. Based in Ahmedabad, India, and open to remote roles.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: { title, description, url: '/about', images: [{ url: '/og-image.png' }], type: 'profile' },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
}

const facts = [
  { label: 'Location', value: 'Ahmedabad, India' },
  { label: 'Experience', value: EXPERIENCE },
  { label: 'Role', value: 'Flutter and web developer' },
  { label: 'Looking for', value: 'Remote roles' },
]

const highlights = [
  {
    title: 'I build the whole app, not one screen',
    body: "Screens, state management, API and database work, payments, push notifications, store releases and the web side too. I can pick up a feature or a whole module.",
  },
  {
    title: 'Code the next developer can read',
    body: 'I use BLoC for state and clean architecture for structure, so features stay easy to test and change as the app grows.',
  },
  {
    title: 'AI-augmented, human-reviewed',
    body: 'I build with Claude Code. I use it to question my product decisions, review database designs and draft SQL functions, and I read every line before it goes in. It shortens the path from idea to working app, and the decisions stay mine.',
  },
  {
    title: 'Care with sensitive data',
    body: 'Studying health apps taught me to keep private details out of logs, analytics and lock-screen notifications. The habit helps in any app that handles money or personal data.',
  },
  {
    title: 'I explain my decisions',
    body: 'I write about what I build, including what I got wrong the first time. You can read it on the blog and in the case study.',
  },
]

const experience = [
  { role: 'Flutter Developer', company: 'eSparkBiz', period: 'Jan 2024 to present' },
  { role: 'Flutter Developer', company: 'The One Technologies', period: 'Oct 2022 to Jan 2024' },
  { role: 'Flutter Developer', company: 'Hashtechy', period: 'Feb 2022 to Oct 2022' },
  { role: 'Flutter Developer', company: 'WebEarl Technologies', period: 'Jul 2021 to Jan 2022' },
]

const stack = ['Claude Code', 'Flutter', 'Dart', 'BLoC', 'Clean Architecture', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'REST APIs', 'Vercel', 'Stripe', 'Razorpay', 'Cashfree', 'OneSignal', 'Twilio', 'FHIR R4']

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />

      <PageHero
        eyebrow="About Me"
        title="About Amin Ganja, Flutter developer"
        subtitle="Who you'd be working with, and what I'm looking for next."
      />

      <main className="w-full px-4 md:px-8 pb-24">
        <div className="max-w-4xl mx-auto space-y-16 md:space-y-20">

          {/* Photo + intro */}
          <section className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8 md:gap-10 items-center">
            <div className="mx-auto md:mx-0 w-full max-w-[200px] md:max-w-[220px]">
              <div className="rounded-3xl p-[1.5px] bg-gradient-to-br from-white/25 via-white/5 to-transparent">
                <div className="relative aspect-[3/4] rounded-[calc(1.5rem-1.5px)] overflow-hidden bg-background">
                  <Image
                    src="/amin-nobg.png"
                    alt="Amin Ganja, Flutter developer in Ahmedabad"
                    fill
                    sizes="220px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-4 text-base md:text-lg text-gray-300 leading-relaxed">
              <p>
                I&apos;m a Flutter developer based in Ahmedabad. Over {EXPERIENCE} I&apos;ve built mobile apps for
                several companies and for clients in the USA, Mexico and India, including payment apps, a society
                management app and MVPs for startups.
                I work with BLoC and clean architecture, and I use Supabase and PostgreSQL when an app needs a backend.
              </p>
              <p>
                I also build for the web. This portfolio is a Next.js and TypeScript site styled with Tailwind CSS,
                hosted on Vercel, and I build marketing sites, dashboards and web apps the same way, usually with a
                Supabase backend behind them.
              </p>
              <p>
                I work AI-augmented, with Claude Code. I built SocietyLedger that way, and I wrote up how I used it,
                including what I refused to accept without checking. Lately I&apos;ve also been learning healthcare
                standards like FHIR and HIPAA, and I write about what works and what breaks.
              </p>
            </div>
          </section>

          {/* Quick facts */}
          <section className="grid grid-cols-2 sm:grid-cols-4 rounded-2xl border border-white/10 divide-x divide-y sm:divide-y-0 divide-white/10 overflow-hidden">
            {facts.map((f) => (
              <div key={f.label} className="text-center px-3 py-6">
                <p className="text-sm md:text-base font-bold text-white">{f.value}</p>
                <p className="text-[11px] text-gray-500 font-medium mt-1">{f.label}</p>
              </div>
            ))}
          </section>

          {/* What I'm looking for */}
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4">What I&apos;m looking for</h2>
            <div className="space-y-4 text-sm md:text-base text-gray-400 leading-relaxed max-w-3xl">
              <p>
                A full-time Flutter, mobile or web developer role, ideally remote. I&apos;m also open to roles based in
                Ahmedabad. I like product teams that own one app for the long run, and I&apos;ll talk to
                service companies with a strong engineering team too.
              </p>
              <p>
                Founders can also hire me to build their MVP: the first version of a Flutter app or a Next.js web
                product, on a Supabase backend. Fintech and health tech suit me well, but any product
                where quality matters is fine. If that sounds like you,{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline underline-offset-4">email me</a>{' '}
                or use the <Link href="/contact" className="text-white underline underline-offset-4">contact page</Link>.
              </p>
            </div>
          </section>

          {/* Experience */}
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-8">Experience</h2>
            <div className="divide-y divide-white/10 border-t border-white/10">
              {experience.map((e) => (
                <div key={e.company} className="py-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <h3 className="text-base font-bold text-white">{e.role}</h3>
                    <p className="text-sm text-gray-400">{e.company}</p>
                  </div>
                  <p className="text-sm text-gray-500">{e.period}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Education: L.J. Institute of Engineering and Technology, Ahmedabad. Full details are on{' '}
              <a
                href="https://www.linkedin.com/in/amin-ganja"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4"
              >
                LinkedIn
              </a>
              .
            </p>
          </section>

          {/* What you can expect */}
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-8">How I work</h2>
            <div className="divide-y divide-white/10 border-t border-white/10">
              {highlights.map((h) => (
                <div key={h.title} className="py-6">
                  <h3 className="text-base font-bold text-white mb-1.5">{h.title}</h3>
                  <p className="text-sm md:text-base text-gray-400 leading-relaxed max-w-xl">{h.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Tools */}
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4">Tools I work with</h2>
            <p className="text-sm md:text-base text-gray-400 leading-relaxed max-w-2xl mb-6">
              Flutter for the iOS and Android app, Next.js for the website, and Supabase and PostgreSQL for the
              backend. You can see how the mobile side fits together in the{' '}
              <Link href="/work/society-ledger" className="text-white underline underline-offset-4">SocietyLedger case study</Link>
              , and the <Link href="/services" className="text-white underline underline-offset-4">services page</Link>{' '}
              lists what I take on for startups.
            </p>
            <div className="flex flex-wrap gap-2">
              {stack.map((t) => (
                <span key={t} className="px-3 py-1.5 text-xs md:text-sm rounded-md border border-white/10 bg-white/[0.03] text-gray-300">
                  {t}
                </span>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center pt-4">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Have a Flutter role open?</h2>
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
          </section>

        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
