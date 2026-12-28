import { Shell, Intro, Screen, meta } from '@/components/studio'
import { siteUrl } from '@/lib/site'
import { projects, getProject } from '@/lib/projects'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}
export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug)
  if (!p) notFound()
  return meta(
    p.name + ' | Flutter Case Study | Amin Ganja',
    p.description ?? p.summary,
    '/work/' + p.slug,
  )
}
export default async function Page({ params }: Props) {
  const p = getProject((await params).slug)
  if (!p) notFound()
  const url = siteUrl + '/work/' + p.slug
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: p.name + ' | Flutter Case Study',
        description: p.summary,
        url,
        author: { '@id': siteUrl + '/#person' },
        ...(p.thumbnail && { image: new URL(p.thumbnail, siteUrl).href }),
        about: { '@type': 'MobileApplication', name: p.name, sameAs: p.stores.map(s => s.href) },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: ['Home', 'Work', p.name].map((name, i) => ({
          '@type': 'ListItem', position: i + 1, name,
          item: [siteUrl + '/', siteUrl + '/work', url][i],
        })),
      },
    ],
  }
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <Intro label={p.tag} title={p.name} text={p.summary} />
      <section className="split">
        <div>
          {p.slug === 'societyledger' ? (
            <Screen />
          ) : (
            p.thumbnail && (
              <figure>
                <Image
                  src={p.thumbnail}
                  width={200}
                  height={200}
                  alt={p.name + ' app icon'}
                />
                <figcaption>
                  {p.name} · {p.thumbnailSource?.label}
                </figcaption>
              </figure>
            )
          )}
          {p.facts.map((f) => (
            <p key={f.label}>
              <strong>{f.label}</strong> · {f.value}
            </p>
          ))}
        </div>
        <div>
          {p.about.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <h2>My part</h2>
          {p.built.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <strong>{p.stack.join(' · ')}</strong>
          <div className="links">
            {p.stores.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
          </div>
          <Link className="action" href="/contact">
            Discuss a similar project
          </Link>
        </div>
      </section>
    </Shell>
  )
}
