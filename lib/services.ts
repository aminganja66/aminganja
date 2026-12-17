export type ServiceGroup = 'startup' | 'womens-health' | 'hire'

export type Service = {
  slug: string
  group?: ServiceGroup // defaults to 'startup'
  name: string // short label for menus, cards and the footer
  title: string // <title>, keep it under 60 characters
  description: string // meta description, 120-160 characters
  h1: string
  summary: string // one line for cards
  intro: string[]
  audience: string
  features: { title: string; body: string }[]
  approach: string[]
  faqs: { q: string; a: string }[]
  related: { label: string; href: string }[]
}

const services: Service[] = [
  {
    slug: 'mvp-development-for-startups',
    name: 'MVP builder for startups',
    title: 'MVP Developer for Startups | Flutter and Next.js | Amin Ganja',
    description:
      'MVP developer for early-stage startups. A Flutter app for iOS and Android, a Next.js web app, and a Supabase backend, built by one person you talk to directly.',
    h1: 'MVP development for startups',
    summary: 'A first version of your app or web product, built by one developer and in front of real users sooner.',
    intro: [
      "An MVP exists to answer one question: will people use this? Everything that doesn't help answer it can wait. I help founders pick the smallest version worth building, then build it, so you learn from real users before you spend a bigger budget.",
      "I've built Flutter apps for five years, plus web apps in Next.js on a Supabase backend. I take one startup project at a time and handle design handoff, code, backend and store release myself. You talk to the person writing the code.",
    ],
    audience:
      'Non-technical founders, solo founders and small early-stage teams who need a first app or web product and have no in-house developer yet.',
    features: [
      {
        title: 'Scope the smallest useful version',
        body: 'We write down who the first user is, the one job the product does for them, and what waits for version two. Most MVPs fail by carrying too much, so we cut early.',
      },
      {
        title: 'Mobile app, web app, or both',
        body: 'Flutter gives you iOS and Android from one codebase. Next.js suits a public site or a dashboard that needs search traffic. We pick based on where your users are.',
      },
      {
        title: 'Backend, login and payments',
        body: 'Supabase and PostgreSQL for data, auth and file storage, with Razorpay, Stripe or in-app purchases when you need to charge.',
      },
      {
        title: 'Store release',
        body: 'I set up the App Store and Google Play listings and ship the first release with you.',
      },
      {
        title: 'Code you own',
        body: 'You get the repository and short notes, so a future hire or agency can take over without a rewrite.',
      },
    ],
    approach: [
      'A written scope first, so we both know what version one includes.',
      'A build you can tap through on a real phone every week.',
      'Business rules live on the server, so a modified app cannot get around them.',
      'I work with Claude Code to move faster, and I read every change before it reaches your repository.',
      'After launch I can stay on for fixes and the next feature, or hand everything over.',
    ],
    faqs: [
      {
        q: 'How long does an MVP take?',
        a: 'It depends on the scope. Send me a short brief and I will give you an estimate and the assumptions behind it, before you commit to anything.',
      },
      {
        q: 'I have no technical co-founder. Is that a problem?',
        a: 'No. That is who most of this work is for. I explain trade-offs in plain language and write decisions down so you can follow them.',
      },
      {
        q: 'Should I build an app or a website first?',
        a: 'If your users need push notifications, the camera or offline use, start with the app. If they will find you through search or you sell to businesses, start with the web. We settle it in the first call.',
      },
      {
        q: 'Who owns the code?',
        a: 'You do. You get the repository and the release notes at every handover.',
      },
    ],
    related: [
      { label: 'Flutter apps for startups', href: '/services/flutter-app-development-for-startups' },
      { label: 'Web apps and websites for startups', href: '/services/web-app-development-for-startups' },
      { label: 'Projects and case studies', href: '/work' },
    ],
  },
  {
    slug: 'flutter-app-development-for-startups',
    name: 'Flutter apps for startups',
    title: 'Flutter App Development for Startups | Amin Ganja',
    description:
      'Flutter developer for startups that need a first iOS and Android app. One codebase, a Supabase backend, and payments if the app needs them.',
    h1: 'Flutter app development for startups',
    summary: 'One Flutter codebase for iOS and Android, with a backend and payments when the app needs them.',
    intro: [
      'Most startups ask the same thing of a first app. Real users can install it, it works, and it can still be changed next month. Flutter fits that well because one codebase ships to both iOS and Android, so you pay for one build and chase one set of bugs.',
      "I've written Flutter for five years. The apps I've shipped include payment apps, a society management app and MVPs for early teams. I do the screens, the state management, the API work and the store release myself, so you only ever talk to one person.",
    ],
    audience:
      'Founders without a technical co-founder, and small teams who want a first version in front of users before they commit to a bigger build.',
    features: [
      {
        title: 'A first version with a clear edge',
        body: 'We agree on what goes into version one and what waits. Most first apps try to carry too much, and cutting early is the cheapest way to launch sooner.',
      },
      {
        title: 'State management that holds up',
        body: "I use BLoC with clean architecture. If your team already runs on GetX or Provider, I'm comfortable there too. Features stay easy to test and change.",
      },
      {
        title: 'Backend and login',
        body: 'Supabase and PostgreSQL for the data, with phone or email login, roles and file uploads.',
      },
      {
        title: 'Notifications and messages',
        body: 'Push notifications through OneSignal, and OTP or SMS through Twilio.',
      },
      {
        title: 'Store release and handover',
        body: 'I set up the App Store and Play Store listings, ship the first release, and hand over the code with notes your next developer can follow.',
      },
    ],
    approach: [
      'You get a build you can tap through every week, on a real phone.',
      'Business rules sit on the server, so a modified app cannot get around them.',
      'The code is split into clear layers, so another developer can take over without a rewrite.',
      'Any decision that is not obvious gets a short written note.',
      'I work with Claude Code to move faster, and I review every change it makes before it reaches your repository.',
    ],
    faqs: [
      {
        q: 'Why Flutter and not two native apps?',
        a: "For most startups one codebase is cheaper to build and easier to keep in sync. If your app leans on a heavy native feature, I'll tell you early and we can look at the options.",
      },
      {
        q: 'Can you build only part of the app?',
        a: 'Yes. I can take one module, one screen flow, or a rescue job on an existing Flutter project.',
      },
      {
        q: 'Do you build the web version too?',
        a: 'Flutter can target the web. For public pages that need search traffic I usually suggest Next.js instead, and I cover that on the web services page.',
      },
    ],
    related: [
      { label: 'SocietyLedger case study', href: '/work/society-ledger' },
      { label: 'Web apps and websites for startups', href: '/services/web-app-development-for-startups' },
    ],
  },
  {
    slug: 'web-app-development-for-startups',
    name: 'Web apps and websites',
    title: 'Web App Development for Startups | Amin Ganja',
    description:
      'Next.js, React and TypeScript web apps, dashboards and marketing sites for startups, built to load fast and be readable by search engines.',
    h1: 'Web app development for startups',
    summary: 'Marketing sites, dashboards and web apps in Next.js, built to load fast and show up in search.',
    intro: [
      'A startup usually needs two kinds of web work. One is a public site that explains the product and brings in search traffic. The other is a logged-in app or dashboard where customers or your own team get things done. I build both with Next.js, React and TypeScript.',
      "You're looking at an example. This site runs on Next.js and Tailwind CSS, is hosted on Vercel, and sends its contact form through Resend.",
    ],
    audience:
      'Early teams that need a site or a dashboard and have nobody in house to build it, and mobile startups that now need a web side.',
    features: [
      {
        title: 'Marketing and landing sites',
        body: 'Fast pages with their own titles, descriptions, sitemap and structured data, so search engines can read them.',
      },
      {
        title: 'Dashboards and admin panels',
        body: 'Screens where your team manages users, orders or content, connected to the same backend as your mobile app.',
      },
      {
        title: 'Customer web apps',
        body: 'Login, roles and forms in Next.js and React. TypeScript catches a lot of mistakes before a customer does.',
      },
      {
        title: 'Forms and email',
        body: 'Contact and signup forms that send mail through Resend, with a spam trap so your inbox stays usable.',
      },
      {
        title: 'Hosting and analytics',
        body: 'Deployment on Vercel with basic analytics, so you can see what visitors actually do.',
      },
    ],
    approach: [
      'Page speed gets checked before launch, while it is still cheap to fix.',
      'Every page has its own title, description and canonical link.',
      'Components are reusable, so a new page rarely means new code.',
      'The code lives in your repository and you own the hosting account.',
      'I build with Claude Code to move faster, and I read what it writes before it ships.',
    ],
    faqs: [
      {
        q: 'Next.js or Flutter Web?',
        a: 'If a page needs to rank in search, Next.js. If it is an app behind a login that shares code with your mobile app, Flutter Web can be enough.',
      },
      {
        q: 'Can you work from my existing design?',
        a: 'Yes, from Figma or a rough sketch. With no design at all, I can build a clean layout and we refine it together.',
      },
      {
        q: 'Will the site rank on Google?',
        a: 'I can make sure search engines can read and index it properly. Where it ranks also depends on your content and your competition, and nobody honest can promise a position.',
      },
    ],
    related: [
      { label: 'About me and my stack', href: '/about' },
      { label: 'Flutter apps for startups', href: '/services/flutter-app-development-for-startups' },
    ],
  },
  {
    slug: 'supabase-backend-development',
    name: 'Backends and APIs',
    title: 'Flutter and Supabase Developer for Hire | Amin Ganja',
    description:
      'I design Supabase and PostgreSQL backends for startups: database schema, row-level security, login, storage and server functions for your app.',
    h1: 'Supabase backend development',
    summary: 'Database design, login, access rules and server functions on Supabase and PostgreSQL.',
    intro: [
      "A backend decides whether an app can grow. A weak table design shows up months later as slow screens and awkward fixes. I design Supabase and PostgreSQL backends so the data model matches how the product really works.",
      'On SocietyLedger I started with four tables and ended up with twelve, because my first schema described who exists and said nothing about what happens. I wrote about that mistake on LinkedIn. Now I begin every backend by listing the events, then the tables.',
    ],
    audience:
      'Teams building a Flutter or web app that needs login, roles, payment records or uploads, and who want the data layer done properly the first time.',
    features: [
      {
        title: 'Schema design',
        body: "Tables built around events as well as people, so you can answer questions like who paid, who hasn't, and when.",
      },
      {
        title: 'Row-level security',
        body: "Access rules inside the database, so one user can't read another user's rows even when the app has a bug. SocietyLedger uses them on all 12 of its tables.",
      },
      {
        title: 'Server functions',
        body: 'Business logic written as PostgreSQL functions that the app calls, instead of raw queries from the phone. The SocietyLedger case study shows the pattern.',
      },
      {
        title: 'Login and roles',
        body: 'Phone OTP or email login, with admin, member and any other roles you need.',
      },
      {
        title: 'File storage',
        body: 'Uploads through Cloudinary or Supabase Storage, for things like payment proofs and documents.',
      },
    ],
    approach: [
      'The app never decides who may see what. The database does.',
      'Each table gets an access rule before the first row goes in.',
      'Changes go through migrations, so the database can be rebuilt from the repository.',
      'I write a short explanation of the schema for whoever works on it next.',
      'Claude Code drafts SQL functions with me, and I review each one line by line before it goes in.',
    ],
    faqs: [
      {
        q: 'Why Supabase and not Firebase?',
        a: "Supabase runs on PostgreSQL, which handles relational data like members, dues and payments well, and you can move the database elsewhere later. Firebase suits some apps better, and I'll say so if yours is one of them.",
      },
      {
        q: 'Can you fix an existing Supabase project?',
        a: 'Yes. I start with a review of the schema and the access rules, and tell you what looks risky before I change anything.',
      },
      {
        q: 'Do you work with other backends?',
        a: 'Supabase and PostgreSQL are my main stack. I can also connect an app to a REST API you already have.',
      },
    ],
    related: [
      { label: 'SocietyLedger case study', href: '/work/society-ledger' },
      { label: 'Flutter apps for startups', href: '/services/flutter-app-development-for-startups' },
    ],
  },
  {
    slug: 'payments-and-subscriptions-flutter',
    name: 'Payments and subscriptions',
    title: 'Payment Integration in Flutter | Amin Ganja',
    description:
      'I add Stripe, Razorpay and Cashfree payments to Flutter and web apps: checkout, subscriptions, payment records and receipts for startups.',
    h1: 'Payment integration for startups',
    summary: 'Stripe, Razorpay and Cashfree in your Flutter or web app, with records that match your books.',
    intro: [
      "Taking a payment is the easy part. The work is in what happens around it: a failed charge, a refund, a user who pays twice, a record your accountant can use. I've built payment features with Stripe, Razorpay and Cashfree, and I plan for those cases from the start.",
      'Razorpay and Cashfree are common choices for customers in India, and Stripe for international ones. Which one fits you depends on your market and the payment methods your users expect.',
    ],
    audience:
      'Startups adding paid plans, one-time purchases or fee collection to an app, in India or abroad.',
    features: [
      {
        title: 'Checkout',
        body: 'A payment flow in Flutter or on the web that works on small screens and handles a cancelled payment cleanly.',
      },
      {
        title: 'Subscriptions',
        body: "Monthly and yearly plans, trials and upgrades, using the provider's own billing tools.",
      },
      {
        title: 'Webhooks and records',
        body: "Your server hears about a payment from the provider, not from the app, and stores a record that matches the provider's dashboard.",
      },
      {
        title: 'Refunds and failures',
        body: 'Clear states for pending, paid, failed and refunded, so support can answer a customer without checking three systems.',
      },
      {
        title: 'Receipts and reports',
        body: 'Payment history screens for users and exports for admins.',
      },
    ],
    approach: [
      'The server confirms every payment. The app only shows the result.',
      'I test the awkward cases on purpose: a double tap, a lost connection, an app closed in the middle of paying.',
      "I use the provider's own checkout or SDK, so card details don't pass through your server.",
      'Secret keys stay out of the app code.',
    ],
    faqs: [
      {
        q: 'Stripe, Razorpay or Cashfree?',
        a: 'It depends on where your customers are and how they pay. Razorpay and Cashfree support UPI, which matters in India. I can compare them for your case.',
      },
      {
        q: 'What about App Store and Play Store billing rules?',
        a: 'Apple and Google have their own rules for digital goods sold inside an app, and those rules affect which provider you can use. I raise this at the start so the app does not get rejected late.',
      },
      {
        q: 'Can you add payments to an app someone else built?',
        a: 'Often, yes. I read the code first and tell you if its structure will get in the way.',
      },
    ],
    related: [
      { label: 'SocietyLedger case study', href: '/work/society-ledger' },
      { label: 'Backends and APIs', href: '/services/supabase-backend-development' },
    ],
  },
  {
    slug: 'flutter-developer-ahmedabad',
    group: 'hire',
    name: 'Flutter developer in Ahmedabad',
    title: 'Flutter Developer in Ahmedabad | Amin Ganja',
    description:
      'Flutter developer based in Ahmedabad with 5 years of experience. BLoC, Supabase and payments, for clients in India, the USA and Mexico. Open to remote work.',
    h1: 'Flutter developer in Ahmedabad',
    summary: 'A Flutter developer who lives in Ahmedabad and works with teams in India, the USA and Mexico.',
    intro: [
      "I'm a Flutter developer in Ahmedabad with five years of experience. I build iOS and Android apps with Flutter and Dart, using BLoC and Clean Architecture, and I connect them to Supabase, Firebase or a REST API.",
      "Most of my clients have been outside Ahmedabad: apps for teams in the USA, Mexico and across India. That has made me comfortable with remote work, written updates and agreed overlap hours, so where your team sits matters less than how clear the plan is.",
    ],
    audience:
      'Companies and founders who want a Flutter developer from Ahmedabad, whether for a full-time remote role or a fixed project.',
    features: [
      {
        title: 'Flutter apps on both stores',
        body: 'Apps I worked on are live on the App Store and Google Play, including client apps from the USA and Mexico.',
      },
      {
        title: 'State management and structure',
        body: 'BLoC with Clean Architecture, so a new developer can find their way around the code.',
      },
      {
        title: 'Backend and payments',
        body: 'Supabase (PostgreSQL, RPCs, Auth), Firebase, Razorpay, Stripe, Cashfree and in-app purchases.',
      },
      {
        title: 'Release and monitoring',
        body: 'Codemagic CI/CD, Shorebird patches and Sentry error tracking, as used on a client app in Mexico.',
      },
    ],
    approach: [
      'A written scope before any code, so we agree what done means.',
      'Weekly builds you can install and test.',
      'I use Claude Code to speed up drafts and review my designs, and I read every line before it ships.',
      'A handover with notes, so the app does not depend on me.',
    ],
    faqs: [
      {
        q: 'Do you work from an office in Ahmedabad?',
        a: 'I work remotely with teams anywhere. I am based in Ahmedabad, so Indian time zone overlap is easy, and I agree overlap hours with teams in other time zones.',
      },
      {
        q: 'Are you available for full-time roles?',
        a: 'I am open to remote Flutter roles. Send me the job description through the contact page and I will reply within a day.',
      },
      {
        q: 'Can I see apps you have worked on?',
        a: 'Yes. The work page lists client apps with their store links, and my CV is a download away.',
      },
    ],
    related: [
      { label: 'Projects and store links', href: '/work' },
      { label: 'Flutter apps for startups', href: '/services/flutter-app-development-for-startups' },
    ],
  },
  {
    slug: 'hire-remote-flutter-developer',
    group: 'hire',
    name: 'Hire a remote Flutter developer',
    title: 'Hire a Remote Flutter Developer | Amin Ganja',
    description:
      'Hire a remote Flutter developer with 5 years of experience: BLoC, Supabase, payments and store releases. Direct contact, no agency layer.',
    h1: 'Hire a remote Flutter developer',
    summary: 'A senior Flutter developer you talk to directly, with no agency in between.',
    intro: [
      "If you need a Flutter developer who can own a feature from screen to store release, that is the work I've done for five years. I have shipped apps for clients in the USA, Mexico and India.",
      'You deal with me directly. There is no account manager between us, so questions get answered by the person writing the code.',
    ],
    audience:
      'Startups and product teams hiring a Flutter developer for a fixed project, a long contract or a full-time remote role.',
    features: [
      {
        title: 'End-to-end ownership',
        body: 'UI, state, API or Supabase backend, CI/CD and the App Store and Google Play release.',
      },
      {
        title: 'Hard integrations',
        body: 'In-app purchases, Mux video streaming, Firebase chat and push, Google Maps and Places, and payment gateways.',
      },
      {
        title: 'Clear communication',
        body: 'Written scope, weekly builds and short updates, which suits teams in other time zones.',
      },
      {
        title: 'A fast first week',
        body: 'Send me the repo or the brief. I will tell you what I would build or change and how long I think it will take.',
      },
    ],
    approach: [
      'We agree the scope in writing first.',
      'I build in weekly slices you can test on a real phone.',
      'Claude Code helps me draft and review. A human, me, reads every line.',
      'You get the source code and release notes at every handover.',
    ],
    faqs: [
      {
        q: 'What does it cost to hire you?',
        a: 'It depends on scope and length. Send me a short brief and I will give you a number and the assumptions behind it.',
      },
      {
        q: 'Can you join an existing Flutter codebase?',
        a: 'Often, yes. I read the code first and tell you honestly what I would keep and what I would change.',
      },
      {
        q: 'How soon can you start?',
        a: 'Write to me with your dates and I will confirm what is possible.',
      },
    ],
    related: [
      { label: 'Contact me', href: '/contact' },
      { label: 'Projects and store links', href: '/work' },
    ],
  },
  {
    slug: 'pregnancy-postpartum-app-development',
    group: 'womens-health',
    name: 'Pregnancy & postpartum apps',
    title: 'Pregnancy & Postpartum App Development | Amin Ganja',
    description:
      'I build private pregnancy and postpartum apps in Flutter for femtech startups and clinics: week-by-week content, symptom logs, care-team chat and FHIR records.',
    h1: 'Pregnancy and postpartum app development',
    summary: 'Week-by-week guidance, symptom and mood logs, and a line to the care team.',
    intro: [
      "Pregnancy apps hold some of the most personal data a phone will ever store. A due date, a scan, a missed appointment or a note about low mood can tell someone's story before she is ready to tell it herself. I build pregnancy and postpartum apps in Flutter, for iOS and Android from one codebase, with that in mind from the first screen.",
      "The projects I take on usually come from early femtech teams and clinical groups running a pilot: a prenatal program that wants patients to log blood pressure at home, a postpartum service that checks in on mood during the first weeks, or a startup that needs a first version in front of real users before its next funding round.",
    ],
    audience:
      'Founders and care teams who need a working app for a pilot or launch in the coming months, and want one developer accountable for the build from design to App Store release.',
    features: [
      {
        title: 'Week-by-week journey',
        body: 'Content that follows the pregnancy week or the days since birth, written by your clinical team and editable without a new app release.',
      },
      {
        title: 'Symptom, mood and vitals logs',
        body: 'Quick daily check-ins for blood pressure, weight, sleep or mood, with screening questionnaires such as the EPDS if your clinicians use them.',
      },
      {
        title: 'Care-team view and secure messages',
        body: 'Patient and clinician roles, so a midwife or nurse can see the readings that need attention without exporting spreadsheets.',
      },
      {
        title: 'Appointments and reminders',
        body: 'Reminders for scans, visits and medication that never show health details on the lock screen.',
      },
      {
        title: 'Hospital records through FHIR',
        body: 'When the app needs lab results or visit history, I connect it to the EHR through a FHIR R4 API and SMART on FHIR sign-in.',
      },
    ],
    approach: [
      'Notifications say "You have a new update" and nothing more. The detail waits inside the app, behind login.',
      'No pregnancy or health details in crash logs, analytics events or ad SDKs.',
      'Data stored encrypted on the device and on a backend that will sign a BAA when HIPAA applies.',
      'An app lock option, for users who share a phone or a tablet with family.',
    ],
    faqs: [
      {
        q: 'How long does a pregnancy app take to build?',
        a: 'A focused pilot version usually takes weeks, not months. You get the exact timeline in writing with your fixed price, within 48 hours of our first call.',
      },
      {
        q: 'Can the app work for postpartum care only?',
        a: 'Yes. Many teams start with the fourth trimester, because that is where follow-up drops off. The same app can add prenatal features later.',
      },
      {
        q: 'Who writes the medical content?',
        a: 'Your clinical team or content partner. I build the system that shows the right content at the right week and lets you update it without waiting for an app store review.',
      },
    ],
    related: [
      { label: 'HIPAA compliant push notifications for pregnancy apps', href: '/blog/hipaa-compliant-push-notifications-pregnancy-apps' },
      { label: 'How to improve user engagement in a health tech app', href: '/blog/improve-user-engagement-health-tech-app' },
    ],
  },
  {
    slug: 'fertility-app-development',
    group: 'womens-health',
    name: 'Fertility & cycle-tracking apps',
    title: 'Fertility & Cycle Tracking App Development | Amin Ganja',
    description:
      'Flutter developer for fertility, IVF and period-tracking apps. Cycle logs, treatment reminders and clinic connections, built so sensitive data stays private.',
    h1: 'Fertility and cycle-tracking app development',
    summary: 'Cycle and symptom logs, IVF treatment reminders and clinic connections.',
    intro: [
      'Cycle and fertility data became one of the most sensitive kinds of health data an app can hold. The FTC has taken action against fertility and period apps that shared it with advertisers, and users have noticed. If your app asks someone to log her cycle, she needs a good reason to trust it.',
      'I build fertility, IVF and cycle-tracking apps in Flutter for femtech startups and fertility clinics. One codebase covers iOS and Android, and privacy decisions are made at the start of the project, when they are cheap, instead of after launch.',
    ],
    audience:
      'Femtech founders building a cycle or fertility tracker, and fertility clinics that want patients to follow treatment plans, log injections and message the clinic from one app.',
    features: [
      {
        title: 'Cycle and symptom tracking',
        body: 'Fast daily logging for periods, symptoms, basal temperature and ovulation tests, with clear calendar and history views.',
      },
      {
        title: 'IVF treatment schedules',
        body: 'Medication and injection reminders that follow the protocol your clinic sets, with discreet wording on the lock screen.',
      },
      {
        title: 'Clinic connection',
        body: 'Patient and care-team roles, secure messages, and FHIR integration when the clinic system exposes lab results or appointments.',
      },
      {
        title: 'Wearables and Health data',
        body: 'Optional import from Apple Health or Health Connect, only for the data types the user agrees to share.',
      },
    ],
    approach: [
      'No cycle, pregnancy-attempt or treatment details sent to analytics or advertising tools.',
      'Analytics event names that describe the screen, not the health state ("log_saved", never "ovulation_positive").',
      'Clear export and delete options, so users can take their data with them or remove it.',
      'Encrypted storage, and a backend that will sign a BAA when a clinic is involved.',
    ],
    faqs: [
      {
        q: 'Does a period tracker need HIPAA compliance?',
        a: 'Often not, if no clinic or health plan is involved. The FTC Health Breach Notification Rule and state privacy laws can still apply to cycle data, so the app should be built as if it were covered. A privacy lawyer should confirm which rules apply to you.',
      },
      {
        q: 'Can you build cycle predictions?',
        a: 'I can build the logic your team specifies and show it clearly in the app. Medical claims and prediction methods should be signed off by your clinical advisors.',
      },
      {
        q: 'Can the app grow from tracking into a clinic product?',
        a: 'Yes. I structure the data so care-team roles and FHIR connections can be added later without rewriting the app.',
      },
    ],
    related: [
      { label: 'HIPAA compliant push notifications for pregnancy apps', href: '/blog/hipaa-compliant-push-notifications-pregnancy-apps' },
      { label: 'Women\'s health app development pricing', href: '/pricing' },
    ],
  },
  {
    slug: 'menopause-app-development',
    group: 'womens-health',
    name: 'Menopause apps',
    title: 'Menopause App Development for Startups | Amin Ganja',
    description:
      'I build menopause and perimenopause apps in Flutter: symptom tracking, care plans, coaching and clinician check-ins, with health data kept private by default.',
    h1: 'Menopause app development',
    summary: 'Symptom tracking, care plans and check-ins with clinicians or coaches.',
    intro: [
      'Menopause care has been underserved for a long time, and a growing number of startups and clinics are building digital programs for it. These apps tend to run for months or years, so the hard part is keeping people coming back after the first week.',
      'I build menopause and perimenopause apps in Flutter for iOS and Android. The focus is on fast symptom logging, a clear picture of change over time, and an easy way to reach a clinician or coach when something gets worse.',
    ],
    audience:
      'Startups and clinical teams launching a menopause program, whether that is a coaching service, a telehealth clinic or an employer health benefit.',
    features: [
      {
        title: 'Symptom tracking that takes seconds',
        body: 'Hot flushes, sleep, mood, joint pain and cycle changes logged in a few taps, with trends a user can show her doctor.',
      },
      {
        title: 'Care plans and education',
        body: 'Programs and articles from your clinical team, delivered in the right order and editable without an app update.',
      },
      {
        title: 'Clinician and coach check-ins',
        body: 'Secure messages, appointment booking and a care-team view of the symptoms that matter.',
      },
      {
        title: 'Payments and subscriptions',
        body: 'Stripe or Razorpay for programs and consultations, kept separate from health records.',
      },
    ],
    approach: [
      'Health details kept out of notifications, logs and analytics.',
      'Encrypted storage on the device and on a backend that will sign a BAA when HIPAA applies.',
      'Role-based access, so a coach sees only what the plan needs and a clinician sees the medical record.',
    ],
    faqs: [
      {
        q: 'Can a menopause app connect to medical records?',
        a: 'Yes, if the clinic system has a FHIR R4 API. I use SMART on FHIR for sign-in and only request the record types the app needs.',
      },
      {
        q: 'Do you build for employer health programs?',
        a: 'Yes. Employer programs need extra care with privacy, because the employer must never see individual health data. I design the roles and reports with that rule from the start.',
      },
      {
        q: 'What does a menopause app cost to build?',
        a: 'It depends on the features in your first version. After a 20-minute call you get a written scope and one fixed price within 48 hours.',
      },
    ],
    related: [
      { label: 'How to improve user engagement in a health tech app', href: '/blog/improve-user-engagement-health-tech-app' },
      { label: 'How I build women\'s health apps, step by step', href: '/process' },
    ],
  },
  {
    slug: 'hipaa-compliant-flutter-app-development',
    group: 'womens-health',
    name: 'HIPAA compliant Flutter apps',
    title: 'HIPAA Compliant Flutter App Development | Amin Ganja',
    description:
      'Building a HIPAA compliant Flutter app? I build health apps to the HIPAA Security Rule safeguards, with encrypted storage, audit logs and BAA-ready backends.',
    h1: 'HIPAA compliant Flutter app development',
    summary: 'Flutter apps built to the HIPAA Security Rule safeguards, with BAA-ready backends.',
    intro: [
      'Flutter lets a small team ship one app to iOS and Android, which is why so many health startups pick it. HIPAA does not care which framework you use. It cares where patient data goes, who can see it, and whether you can prove it.',
      "There is no official HIPAA certification for an app or a developer. What I do is build to the HIPAA Security Rule safeguards, help you choose hosting and backend services that will sign a business associate agreement (BAA), and document the decisions so your compliance advisor can review them.",
    ],
    audience:
      'Health startups and clinics that work with protected health information, or expect to, and want a Flutter app that will hold up to a security review.',
    features: [
      {
        title: 'Secure sign-in',
        body: 'Strong authentication, session timeouts, optional biometric unlock, and SMART on FHIR sign-in when the app connects to an EHR.',
      },
      {
        title: 'Encryption on the device and on the server',
        body: 'Sensitive data stored in encrypted storage on the phone, and encrypted at rest and in transit on the backend.',
      },
      {
        title: 'Access control and audit logs',
        body: 'Patient, clinician and admin roles enforced on the server, with a record of who opened which record and when.',
      },
      {
        title: 'BAA-ready backend choices',
        body: 'Supabase, Google Cloud or AWS set up on plans that offer a BAA, with the HIPAA-eligible services only.',
      },
      {
        title: 'Leak checks before every release',
        body: 'A checklist for push notifications, crash reports, analytics events and third-party SDKs, the places patient data most often escapes.',
      },
    ],
    approach: [
      'Minimum necessary data: the app only collects and shows what each role needs.',
      'No protected health information in push payloads, crash logs or analytics.',
      'A written summary of the security decisions, handed over with the code.',
    ],
    faqs: [
      {
        q: 'Is Flutter HIPAA compliant?',
        a: 'Flutter is a UI framework, so compliance depends on how the app stores, sends and logs data, and on the backend and vendors you choose. A Flutter app can meet the same safeguards as a native one.',
      },
      {
        q: 'Can I use Supabase for a HIPAA app?',
        a: 'Supabase offers a BAA on its paid plans, with extra configuration required. I set it up that way and keep row-level security on every table that holds patient data.',
      },
      {
        q: 'Will I need a BAA with you?',
        a: 'Often not. In most projects I build and test with sample data only, so real patient data never reaches development. If your project does need me to handle protected health information, we cover it on our first call.',
      },
    ],
    related: [
      { label: 'HIPAA compliant push notifications for pregnancy apps', href: '/blog/hipaa-compliant-push-notifications-pregnancy-apps' },
      { label: 'Why women\'s health teams work with me', href: '/why-me' },
    ],
  },
]

export function getAllServices(): Service[] {
  return services
}

export const serviceGroups: { id: ServiceGroup; heading: string; blurb: string }[] = [
  {
    id: 'startup',
    heading: 'Startup MVPs, built with AI and reviewed by me',
    blurb: 'A first version of your app or web product, in front of real users sooner.',
  },
  {
    id: 'womens-health',
    heading: "Women's health apps",
    blurb: 'Pregnancy, fertility and menopause apps built with privacy and health data in mind.',
  },
  {
    id: 'hire',
    heading: 'Hire me',
    blurb: 'A Flutter developer for your team, remote or in Ahmedabad.',
  },
]

export function getServicesByGroup(group: ServiceGroup): Service[] {
  return services.filter((s) => (s.group ?? 'startup') === group)
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}
