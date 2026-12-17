'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

const areas = [
  {
    id: 'startup-mvps',
    title: 'Startup MVPs, built with AI',
    body: 'You bring the idea and I build the first version, a Flutter app or a Next.js web app on Supabase. Claude Code drafts the code and I review every line before it reaches your repository.',
    primary: { label: 'MVP development for startups', href: '/services/mvp-development-for-startups' },
    secondary: { label: 'How an MVP gets built', href: '/process#startup-mvp' },
  },
  {
    id: 'womens-health-apps',
    title: "Women's health apps",
    body: 'Pregnancy, fertility and menopause apps with privacy built in. No health details in notifications, logs or analytics, and FHIR connections when the app needs hospital records.',
    primary: { label: "Women's health app development", href: '/services#group-womens-health' },
    secondary: { label: 'Why hire a femtech app developer like me', href: '/why-me' },
  },
]

export default function FocusAreas() {
  return (
    <section
      id="what-i-build"
      aria-labelledby="what-i-build-heading"
      className="relative isolate w-full bg-background px-4 md:px-8 py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 id="what-i-build-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-balance">
            Two things I build
          </h2>
          <p className="mt-4 text-base md:text-lg text-gray-400 leading-relaxed text-balance">
            Startup products that need a first version, and women&apos;s health apps that need extra care with private data.
          </p>
        </motion.div>

        <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {areas.map((a, i) => (
            <motion.article
              key={a.id}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.7, ease: 'easeOut', delay: i * 0.1 }}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8"
            >
              <h3 className="text-xl md:text-2xl font-bold text-white">{a.title}</h3>
              <p className="mt-3 text-sm md:text-base text-gray-400 leading-relaxed">{a.body}</p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href={a.primary.href}
                  className="group inline-flex items-center gap-1.5 text-sm md:text-base font-medium text-white hover:text-emerald-300 transition-colors"
                >
                  {a.primary.label}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href={a.secondary.href}
                  className="text-sm text-gray-500 underline underline-offset-4 hover:text-white transition-colors"
                >
                  {a.secondary.label}
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
