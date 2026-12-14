'use client'

import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import ProjectCard from '@/components/project-card'
import { projects } from '@/lib/projects'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export default function MyWork() {
  return (
    <section
      id="my-work"
      className="relative isolate w-full flex flex-col items-center justify-center bg-background px-4 md:px-8 py-24 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute w-[28rem] h-[28rem] rounded-full bg-white/[0.04] blur-[120px] top-0 left-1/2 -translate-x-1/2" />
      </div>

      {/* Eyebrow */}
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
        <span className="text-xs md:text-sm text-gray-300 font-medium tracking-wide">My Work</span>
      </motion.div>

      {/* Heading */}
      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeUp}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.08 }}
        className="mt-5 text-4xl sm:text-5xl md:text-6xl font-bold text-white text-center text-balance"
      >
        Apps I&apos;ve shipped
      </motion.h2>

      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeUp}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.16 }}
        className="mt-4 text-base md:text-lg text-gray-400 text-center max-w-xl leading-relaxed text-balance"
      >
        Client apps from the USA, Mexico and India, and one product of my own.
      </motion.p>

      {/* Project grid */}
      <div className="w-full max-w-6xl mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={p.slug}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, ease: 'easeOut', delay: (i % 3) * 0.08 }}
          >
            <ProjectCard project={p} />
          </motion.div>
        ))}

        {/* Placeholder for the next project */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center justify-center text-center gap-3 rounded-2xl border border-dashed border-white/15 p-10 min-h-[280px]"
        >
          <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-gray-500">
            <Plus className="w-5 h-5" />
          </div>
          <p className="text-sm text-gray-500 leading-relaxed max-w-[16rem]">
            Next up: BloomCare, a prenatal blood pressure demo built on a SMART on FHIR sandbox.
          </p>
        </motion.div>
      </div>

      <a
        href="/work"
        className="group relative z-10 mt-10 inline-flex items-center gap-1.5 text-gray-500 text-sm font-medium hover:text-white transition-colors duration-300"
      >
        See the full portfolio
        <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </a>
    </section>
  )
}
