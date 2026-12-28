import type { ReactNode } from 'react'
export default function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: ReactNode
  subtitle: string
}) {
  return (
    <section className="wrap studio intro">
      <h1>{title}</h1>
      <small>{eyebrow}</small>
      <p>{subtitle}</p>
    </section>
  )
}
