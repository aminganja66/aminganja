import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Project } from '@/lib/projects'

// One card for every project. Projects without a screenshot get a text header,
// because store icons and screenshots belong to the clients.
export default function ProjectCard({ project }: { project: Project }) {
  const href = project.href ?? `/work/${project.slug}`
  return (
    <Link
      href={href}
      className="group flex flex-col h-full rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden hover:border-white/25 hover:bg-white/[0.04] transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-[#0d0d0d] border-b border-white/10">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={project.thumbnailSource ? `${project.name} app icon` : project.name}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
            <span className="font-[family-name:var(--font-dm-serif)] text-3xl md:text-4xl text-white/80 text-balance">
              {project.name}
            </span>
          </div>
        )}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-black/60 border border-white/15 text-white backdrop-blur-sm">
          {project.tag}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-lg font-bold text-white leading-snug group-hover:text-emerald-300 transition-colors duration-300">
          {project.name}
        </h3>
        <p className="mt-2 text-sm text-gray-400 leading-relaxed">{project.summary}</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {project.stack.slice(0, 4).map((t) => (
            <span key={t} className="px-2.5 py-1 text-xs rounded-md border border-white/10 bg-white/[0.03] text-gray-500">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5 flex items-center gap-1.5 text-sm text-white font-medium">
          Read the details
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </div>
    </Link>
  )
}
