import Link from 'next/link'
import { Shell, Intro } from '@/components/studio'
export default function Missing() {
  return (
    <Shell>
      <Intro
        label="404"
        title="Page not found"
        text="The link may have changed."
      />
      <Link href="/">Back to the homepage</Link>
    </Shell>
  )
}
