import { Shell, FAQ, Intro, Rows, meta } from '@/components/studio'
import Link from 'next/link'
export const metadata = meta(
  'App & Website Development Pricing | Amin Ganja',
  'Find out how I price a new app, website or repair, what you can try before each payment and which ongoing costs to budget for.',
  '/process',
)
export default function Page() {
  return (
    <Shell>
      <Intro
        label="Process & pricing"
        title="How much will my project cost?"
        text="A course library costs less to build than one that also needs to verify purchases and unlock paid lessons. I’ll put the features, price, timeline and what you’ll test in writing before paid work starts."
      />
      <Rows
        items={[
          [
            'Initial reply · Free',
            'Tell me what you want to change. If you’re weighing up technologies, I’ll explain what I’d consider and why.',
            'You decide whether to continue.',
          ],
          [
            'Planning · Fixed fee',
            'If we need more time to compare options or work out what to build, I’ll quote that separately. You can review the plan before committing to development.',
            'You get a one-page plan with milestones and estimated dates.',
          ],
          [
            'Development · Milestones',
            'Each milestone lists the features you can try and the payment due. If you ask for a change, I’ll explain what it adds to the cost and schedule first.',
            'Each week you’ll get a working version to try and a note on what to check.',
          ],
          [
            'Submission and handover',
            'For a website, we’ll check the live pages together. For an app, I’ll handle the agreed store submissions and help with feedback. Apple and Google decide whether and when to approve it.',
            'You get the source code and setup notes.',
          ],
        ]}
      />
      <section className="split">
        <div>
          <h2>Just need a repair?</h2>
          <p>
            Send the steps that trigger the bug or a redacted store review.
            I’ll quote the repair if I can identify the cause. If I need paid
            time to investigate, we’ll agree on the fee first.
          </p>
          <Link href="/contact?project=repair">Describe the issue</Link>
        </div>
        <div>
          <h2>Other costs</h2>
          <p>
            I’ll list separate costs like store accounts, hosting, text messages
            and payment processing. The quote will say which fixes I cover after
            launch and when a separate support agreement starts.
          </p>
        </div>
      </section>
      <FAQ />
      <Link className="action" href="/contact">
        Discuss your project
      </Link>
    </Shell>
  )
}
