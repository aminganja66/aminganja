import Link from 'next/link'
import { projects } from '@/lib/projects'
import { Shell, Intro, Work, meta } from '@/components/studio'
export const metadata = meta(
  'Mobile App Portfolio & Case Studies | Amin Ganja',
  'Explore payment records in SocietyLedger, paid video lessons in The ASL Shop and map search in Dyshez.',
  '/work',
)
export default function Page() {
  return (
    <Shell>
      <Intro
        label="Work"
        title="Apps I’ve worked on"
        text="See how a resident records a payment, a learner opens a paid lesson or a diner finds a nearby restaurant. Each project explains my part in the work."
      />
      <Work />
      <section>
        <h2>Other projects</h2>
        <div className="links">
          {projects
            .filter(
              (p) =>
                !['the-asl-shop', 'dyshez', 'societyledger'].includes(p.slug),
            )
            .map((p) => (
              <Link key={p.slug} href={'/work/' + p.slug}>
                {p.name}
              </Link>
            ))}
        </div>
      </section>
    </Shell>
  )
}
