import { Shell, Rows, Intro, meta } from '@/components/studio'
import { getAllServices } from '@/lib/services'
import Link from 'next/link'
export const metadata = meta(
  'App & Website Development and Repairs | Amin Ganja',
  'Decide whether you need a website or an app, get help finishing a stalled project or fix a problem that’s costing you customers.',
  '/services',
)
export default function Page() {
  return (
    <Shell>
      <Intro
        label="Services"
        title="What do you need help with?"
        text="You can start with a problem as simple as “I spend every evening confirming bookings by phone.” I’ll help you work out whether a change to your website would do the job or a new app makes sense."
      />
      <Rows
        items={[
          [
            'I have an idea. Where do I start?',
            'If you teach classes, your first goal might be to let someone choose a time and pay for a place. We’ll decide what you need for that first booking and what can wait until you’ve heard from customers.',
            'See The ASL Shop',
            'build',
            'the-asl-shop',
          ],
          [
            'My app is broken or unfinished',
            'Maybe a customer paid but can’t open a lesson. Maybe your developer left halfway through. Tell me what still works. I’ll explain what I’d check first and whether I can take on the repair.',
            'See how course access works',
            'repair',
            'the-asl-shop',
          ],
          [
            'I need a website or a tool for my team',
            'I can build a page where customers sign up and a private area where your team checks payments or updates bookings. If you already use a system for that, I’ll look at what we can keep.',
            'See payment records',
            'web',
            'societyledger',
          ],
          [
            'My app needs ongoing support',
            'If a phone update breaks sign-in or customers keep reporting the same problem, tell me how often it happens. I’ll confirm my availability, response times and fees before we agree on support.',
            'See how I worked on Dyshez',
            'support',
            'dyshez',
          ],
        ]}
      />
      <section>
        <h2>How long should I allow?</h2>
        <p>
          Tell me when you need to be ready and why. If you already have a
          technology in mind, I’ll explain how that choice could affect timing
          and cost. You can also leave the choice open.
        </p>
        <Link href="/process">See what a project quote covers</Link>
      </section>
      <details>
        <summary>Browse my technical specialties</summary>
        <ul>
          {getAllServices().map((s) => (
            <li className="py-2" key={s.slug}>
              <Link href={'/services/' + s.slug}>{s.name}</Link>
            </li>
          ))}
        </ul>
      </details>
    </Shell>
  )
}
