'use client'

import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

// Roles and dates match the LinkedIn profile. Add details here only when they are true.
const roles = [
  {
    period: 'Jan 2024 to present',
    role: 'Flutter Developer',
    company: 'eSparkBiz',
    place: 'Ahmedabad, on-site',
    tags: ['BLoC', 'Clean Architecture'],
  },
  {
    period: 'Oct 2022 to Jan 2024',
    role: 'Flutter Developer',
    company: 'The One Technologies',
    place: '',
    tags: [],
  },
  {
    period: 'Feb 2022 to Oct 2022',
    role: 'Flutter Developer',
    company: 'Hashtechy',
    place: 'Ahmedabad',
    tags: [],
  },
  {
    period: 'Jul 2021 to Jan 2022',
    role: 'Flutter Developer',
    company: 'WebEarl Technologies',
    place: '',
    tags: [],
  },
]

const independent = [
  {
    name: 'SocietyLedger',
    body: 'A society management app for maintenance dues, payment proofs and expenses. I built it on my own, from the database to the store release, using Flutter and Supabase.',
    href: '/work/society-ledger',
  },
  {
    name: 'BloomCare',
    body: 'A prenatal care demo that pulls blood pressure readings and a medication list from a SMART on FHIR sandbox. In progress, and I write about it as I go.',
    href: '/blog',
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative isolate w-full flex flex-col items-center bg-background px-4 md:px-8 py-24 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute w-[26rem] h-[26rem] rounded-full bg-white/[0.04] blur-[110px] top-10 right-0" />
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeUp}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="glassmorphism inline-flex items-center gap-2 rounded-full px-4 py-1.5"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="text-xs md:text-sm text-gray-300 font-medium tracking-wide">Experience</span>
      </motion.div>

      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeUp}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.08 }}
        className="mt-5 text-4xl sm:text-5xl md:text-6xl font-bold text-white text-center text-balance"
      >
        Five years of Flutter
      </motion.h2>

      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeUp}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.16 }}
        className="mt-4 text-base md:text-lg text-gray-400 text-center max-w-xl leading-relaxed text-balance"
      >
        Four companies and two products of my own.
      </motion.p>

      <div className="w-full max-w-4xl mt-14 md:mt-16">
        <div className="divide-y divide-white/10 border-y border-white/10">
          {roles.map((r, i) => (
            <motion.div
              key={r.company}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.06 }}
              className="py-6 md:py-7 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-1 md:gap-8"
            >
              <p className="text-sm text-gray-500 md:pt-1">{r.period}</p>
              <div>
                <h3 className="text-lg font-bold text-white">{r.role}</h3>
                <p className="text-sm md:text-base text-gray-400">
                  {r.company}
                  {r.place ? ` · ${r.place}` : ''}
                </p>
                {r.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {r.tags.map((t) => (
                      <span key={t} className="px-2.5 py-1 text-xs rounded-md border border-white/10 bg-white/[0.03] text-gray-400">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <h3 className="mt-14 mb-5 text-sm uppercase tracking-widest text-gray-500">Products of my own</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {independent.map((p) => (
            <a
              key={p.name}
              href={p.href}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/25 hover:bg-white/[0.04] transition-all duration-300"
            >
              <h4 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">{p.name}</h4>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">{p.body}</p>
            </a>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-gray-500">
          The full list is on{' '}
          <a
            href="https://www.linkedin.com/in/amin-ganja"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 underline underline-offset-4 hover:text-white"
          >
            LinkedIn
          </a>
          .
        </p>
      </div>
    </section>
  )
}
