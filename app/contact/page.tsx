import { Shell, Contact, meta } from '@/components/studio'
export const metadata = meta(
  'Contact Amin Ganja | App & Website Advice',
  'Tell me about your idea, a problem with your app or a technology you’re considering. I’ll email you a suggested next step. My first reply is free.',
  '/contact',
)
export default function Page() {
  return (
    <Shell>
      <Contact page />
    </Shell>
  )
}
