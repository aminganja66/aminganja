import TechText from '@/components/TechText'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Smartphone,
  Wrench,
  PanelsTopLeft,
  RefreshCw,
} from 'lucide-react'
import { Stack } from '@lucasmarkes/hairline/react'
import { Shell, FAQ, Work, Contact, meta } from '@/components/studio'
import { CV_URL } from '@/lib/site'
import { roles } from '@/lib/experience'

export const metadata = meta(
  'Freelance App & Web Developer | Amin Ganja',
  'Have an idea or an app that isn’t working? I’ll help you decide what to build, choose a technology and launch an app or website that fits your business.',
  '/',
)

const services = [
  { slug: 'build', icon: Smartphone, name: 'Turn my idea into a working app' },
  {
    slug: 'repair',
    icon: Wrench,
    name: 'Fix or finish my app',
  },
  { slug: 'web', icon: PanelsTopLeft, name: 'Build a website or a tool for my team' },
  { slug: 'support', icon: RefreshCw, name: 'Keep my app running' },
]
const name = 'Amin Ganja'

function Star() {
  return (
    <svg className="spark" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="currentColor"
        d="M24 0C28 18 30 20 48 24C30 28 28 30 24 48C20 30 18 28 0 24C18 20 20 18 24 0Z"
      />
    </svg>
  )
}

export default function Home() {
  return (
    <Shell>
      <section className="portrait-hero" aria-label="Introduction">
        <div className="identity">
          <div className="hello">Hi, I’m</div>
          <div className="elbow" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <h1 aria-label={`${name}, independent app and web developer in Ahmedabad`}>
            <span className="hero-name">
              <span className="name-text">{name}</span>
              <span className="name-art" aria-hidden="true">
                <TechText
                  text={name}
                  fontWeight={700}
                  fontSize={150}
                  letterSpacing={-0.055}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  clickKick
                  guides={false}
                />
              </span>
            </span>

          </h1>
          <div className="pitch">
            <Star />
            <div>
              <p>I build apps and websites. Not sure which you need? Tell me what you want your customers to do.</p>
              <Link className="action" href="/contact?project=advice">
                Talk through my idea
              </Link>
            </div>
          </div>
          <div className="role">
            <strong>App & Web Developer</strong>
            <span>Ahmedabad, India</span>
          </div>
        </div>
        <div className="headshot">
          <Image
            src="/amin-nobg.png"
            alt="Amin Ganja"
            width={1100}
            height={1501}
            priority
            sizes="(max-width: 720px) 90vw, 560px"
          />
        </div>
        <Link className="hand-note" href="/work">
          View my work <ArrowUpRight size={24} aria-hidden />
        </Link>
      </section>
      <section id="about" className="profile">
        <div>
          <h2>About me</h2>
          <div className="intro-note">
            <Star />
            <p>
              I’m an independent developer in Ahmedabad, India. I built
              SocietyLedger to answer a question housing societies deal with
              every month. Which flats have paid, and who still owes money?
            </p>
          </div>
          <p>I often use Flutter for mobile apps. If you have another technology in mind, I’ll explain what it means for your budget and who can maintain it.</p>
          <Link href="/blog">Read my notes</Link>
        </div>
        <div className="skills">
          <div>
            <h3>What I build</h3>
            <ul>
              <li>Mobile apps</li>
              <li>Online payments</li>
              <li>Admin dashboards</li>
            </ul>
          </div>
          <div>
            <h3>Tools I use</h3>
            <ul>
              <li>Flutter and Dart</li>
              <li>Supabase</li>
              <li>Firebase</li>
            </ul>
          </div>
        </div>
        <a className="scroll-note" href="#services">
          See services <ArrowDown size={20} aria-hidden />
        </a>
      </section>
      <section id="services" className="offerings">
        <h2>
          How can I help? <Star />
        </h2>
        <div className="service-body">
          <div>
            {services.map(({ slug, name, icon: Icon }) => (
              <Link key={slug} href={'/services#' + slug}>
                <Icon size={19} strokeWidth={1.6} aria-hidden />
                {name}
                <ArrowUpRight aria-hidden size={17} />
              </Link>
            ))}
          </div>
          <div className="drawing" aria-hidden="true">
            <Stack />
          </div>
        </div>
        <div className="links">
          <Link href="/services">Explore services</Link>
          <Link href="/contact?project=advice">Help me choose where to start</Link>
        </div>
      </section>
      <section className="my-projects">
        <h2>Selected apps</h2>
        <Work featured />
        <Link className="action" href="/work">
          View all work <ArrowUpRight size={18} aria-hidden />
        </Link>
      </section>
      <section className="journey">
        <div>
          <h2>How we’ll work</h2>
          <ol>
            <li>
              <Star />
              <p>
                <strong>1. Tell me what’s getting in the way.</strong>
                <br />
                “I spend every evening confirming bookings by phone” is enough
                to start. I’ll ask how you take bookings today and which part
                takes the most time.
              </p>
            </li>
            <li>
              <Star />
              <p>
                <strong>2. I’ll recommend a solution.</strong>
                <br />
                If customers can already pick a time on your website, adding
                automatic confirmation emails might save you those calls.
                We’ll agree on the work, price and timing in writing before I start.
              </p>
            </li>
            <li>
              <Star />
              <p>
                <strong>3. Try it yourself before launch.</strong>
                <br />
                I’ll send you a working version each week. You’ll make a test
                booking and check that the confirmation arrives without a
                phone call. Once you’re happy with it, I’ll help you go live
                and show you how to manage bookings.
              </p>
            </li>
          </ol>
          <Link className="action" href="/process">
            Process & pricing <ArrowDownRight size={18} aria-hidden />
          </Link>
        </div>
        <div className="journey-photo">
          <Image
            src="/amin-nobg.png"
            width={1100}
            height={1501}
            sizes="320px"
            alt=""
          />
        </div>
      </section>
      <section className="career">
        <div className="career-title">
          <h2>My experience</h2>
          <a href={CV_URL} className="action" download>
            Download my résumé <ArrowDown size={18} aria-hidden />
          </a>
        </div>
        <ol>
          {roles.map((r) => (
            <li key={r.company}>
              <div>
                <h3>{r.company}</h3>
                <p>
                  {r.role}
                  {r.place ? ' / ' + r.place : ''}
                </p>
              </div>
              <span>{r.period}</span>
            </li>
          ))}
        </ol>
      </section>
      <FAQ short />
      <Contact />
    </Shell>
  )
}
