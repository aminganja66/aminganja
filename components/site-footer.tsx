import Link from 'next/link'
import { CONTACT_EMAIL } from '@/lib/site'
export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap bar">
        <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
        <Link href="/blog">Blog</Link>
        <a href="https://www.linkedin.com/in/amin-ganja">LinkedIn</a>
        <a href="https://github.com/aminganja66">GitHub</a>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </div>
    </footer>
  )
}
