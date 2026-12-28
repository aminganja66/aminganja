import { ChevronDown, ArrowUpRight } from 'lucide-react'
import { Stack } from '@lucasmarkes/hairline/react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from './navbar'
import SiteFooter from './site-footer'
import ContactForm from './contact-form'
import { projects } from '@/lib/projects'
import { CONTACT_EMAIL } from '@/lib/site'
export function meta(title: string, description: string, url: string) {
  const shared = { title, description, images: ['/share.png'] }
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...shared, url },
    twitter: { ...shared, card: 'summary_large_image' as const },
  }
}
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="content" className="wrap studio">
        {children}
      </main>
      <SiteFooter />
    </>
  )
}
export function Intro({
  label,
  title,
  text,
}: {
  label: string
  title: string
  text: string
}) {
  return (
    <div className="intro">
      <h1>{title}</h1>
      <small>{label.replaceAll(' · ', ', ')}</small>
      <p>{text}</p>
    </div>
  )
}
export function Screen() {
  return (
    <figure className="demo">
      <div className="phone">
        <Image
          src="/societyledger-app-screenshot.png"
          alt="SocietyLedger dashboard showing ₹1,500 in unpaid maintenance and the Upload Proof button"
          width={600}
          height={1060}
          priority
          sizes="300px"
        />
      </div>
      <figcaption>SocietyLedger, maintenance dues</figcaption>
    </figure>
  )
}
export function Work({ featured = false }: { featured?: boolean }) {
  return (
    <div className="showcase">
      {[
        'societyledger',
        'the-asl-shop',
        'dyshez',
        ...(featured ? ['sindhu-bhavan-ahmedabad'] : []),
      ].map((slug) => {
        const p = projects.find((item) => item.slug === slug)!
        return (
          <Link href={'/work/' + slug} key={slug}>
            <div className="project-image">
              <Image
                src={p.thumbnail!}
                width={slug === 'societyledger' ? 800 : 160}
                height={slug === 'societyledger' ? 533 : 160}
                sizes={
                  slug === 'societyledger'
                    ? '(max-width: 768px) 88vw, 520px'
                    : '128px'
                }
                alt={
                  slug === 'societyledger'
                    ? 'SocietyLedger reports and resident dashboard'
                    : p.name + ' app icon'
                }
              />
            </div>
            <div>
              <h3>
                {p.name} <ArrowUpRight aria-hidden size={22} />
              </h3>
              <small>{p.tag.replaceAll(' · ', ', ')}</small>
            </div>
            <p>{p.summary}</p>
            <span className="project-stack">
              {p.stack.slice(0, 3).join(' / ')}
            </span>
          </Link>
        )
      })}
    </div>
  )
}
const faq = [
  [
    'How much will it cost to get started?',
    'My first reply is free. Tell me what your customers need to do and what you already have. I’ll explain what affects the price and quote any detailed planning before you pay for it.',
  ],
  [
    'What if I don’t know which technology to use?',
    'Start with what takes too much time or where customers get stuck. I’ll compare the options in plain language, including what each would cost to run and how easy it would be to change later.',
  ],
  [
    'Can I use a technology I’ve already chosen?',
    'Yes, tell me what you prefer or what your team already uses. I’ll explain where it fits, what I can build myself and when I’d suggest bringing in a specialist.',
  ],
  [
    'Who controls the code and accounts?',
    'You control the accounts where the code and data are stored and where the app is published. We’ll put your rights to the custom code in writing. Outside tools keep their own licences.',
  ],
  [
    'Do we need regular calls?',
    'I send updates in writing. If a bug is hard to describe, a screen recording or a quick call usually helps.',
  ],
  [
    'Why do you use Flutter for some apps?',
    'I can share much of the code across iOS and Android. Purchases, permissions and notifications still need testing on each platform.',
  ],
  [
    'Do you use AI tools?',
    'I use them for tasks like drafting and simple web development. I review and test the work. We’ll agree on tool restrictions before you share private material.',
  ],
  [
    'What if a store rejects the app?',
    'I’ll walk you through the review message. If the fix falls outside our agreement, we’ll settle the cost before I start.',
  ],
]
export function FAQ({ short = false }) {
  return (
    <section className="split">
      <h2>Before we start</h2>
      <div>
        {faq.slice(0, short ? 4 : undefined).map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <ChevronDown aria-hidden size={18} strokeWidth={1.5} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
export function Contact({ page = false }) {
  const Heading = page ? 'h1' : 'h2'
  return (
    <section className="letter">
      <div className="contact-type" aria-hidden="true">
        Contact Me
      </div>
      <div className="split inquiry">
        <div>
          <Heading>What do you want to change?</Heading>

          <p>Tell me what you’re trying to do and what’s getting in the way. If you prefer a particular technology, mention it. If you’re unsure, I’ll suggest a starting point by email. My first reply is free.</p>
          <p>Please leave out passwords, customer data and confidential files.</p>
          <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
export function Rows({ items }: { items: string[][] }) {
  return (
    <div className="rows">
      {items.map(([title, body, note, id, example], i) => (
        <section key={title} id={id} className="split">
          <div>
            <h2>
              <span className="num">0{i + 1}</span>
              <span>
                {title.split(' · ')[0]}
                {title.includes(' · ') && (
                  <small>{title.split(' · ')[1]}</small>
                )}
              </span>
            </h2>
            {i === 0 && (
              <div className="drawing" aria-hidden="true">
                <Stack />
              </div>
            )}
          </div>
          <div>
            <p>{body}</p>
            {id ? (
              <div className="links">
                <Link href={'/contact?project=' + id}>
                  {id === 'build' ? 'Talk through my idea' : id === 'repair' ? 'Describe the problem' : id === 'web' ? 'Discuss my website' : 'Ask about support'}
                </Link>
                <Link href={'/work/' + example}>{note}</Link>
              </div>
            ) : (
              <strong>{note}</strong>
            )}
          </div>
        </section>
      ))}
    </div>
  )
}
