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
    summary: 'What would your first customer pay for? I’ll help you choose a single task to test and build the mobile or web app around it.',
    intro: [
      "Say you want to sell a course. If you already have an audience and a website, you might learn more from selling one lesson there than from building an entire app. I’d start by asking where your first ten learners will come from.",
      "If those learners need to watch on the train without a connection, the first version changes. Now I’d look at a Flutter app and test whether a paid lesson still opens offline. We’ll put that test in the plan before I quote development.",
    ],
    audience:
      'Non-technical founders, solo founders and small early-stage teams who need a first app or web product and have no in-house developer yet.',
    features: [
      {
        title: 'Scope the smallest useful version',
        body: 'We’ll agree on one task to test with a customer. For the course example, a learner buys a lesson and watches it. Ratings and recommendations can wait.',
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
        title: 'Code and handover notes',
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
        a: 'If your users need push notifications, the camera or offline use, start with the app. If they will find you through search or you sell to businesses, start with the web. Tell me how your first customers will find you and I’ll suggest where to start.',
      },
      {
        q: 'Who owns the code?',
        a: 'You control the repository. Our written agreement covers rights to the custom code, and third-party libraries keep their own licences.',
      },
    ],
    related: [
      { label: 'Flutter apps for startups', href: '/services/flutter-app-development-for-startups' },
      { label: 'Web apps and websites for startups', href: '/services/web-app-development-for-startups' },
      { label: 'What belongs in a first release?', href: '/blog/first-version-of-my-app' },
    ],
  },
  {
    slug: 'flutter-app-development-for-startups',
    name: 'Flutter apps for startups',
    title: 'Flutter App Development for Startups | Amin Ganja',
    description:
      'Flutter developer for startups that need a first iOS and Android app. One codebase, a Supabase backend, and payments if the app needs them.',
    h1: 'Flutter app development for startups',
    summary: 'I’ll build your first iOS and Android release in Flutter. Each week you can try it on your phone and tell me what needs to change.',
    intro: [
      'When I built SocietyLedger, I put the upload button next to the amount a resident owed. A resident paying maintenance could see which bill the receipt belonged to without searching through a separate list of payments.',
      "I’ll ask you to walk me through a task like that in your own app. Flutter lets me share much of the code between iOS and Android. I’ll flag where the platforms need separate work, especially for purchases and permissions.",
    ],
    audience:
      'Founders without a technical co-founder, and small teams who want a first version in front of users before they commit to a bigger build.',
    features: [
      {
        title: 'A first release you can test',
        body: 'For a receipt upload, I’d include the confirmation screen and the option to retry an interrupted upload in the first estimate.',
      },
      {
        title: 'Keeping track of progress',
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
      'I check access on the server, including what each signed-in user can view and edit.',
      'I separate the screens from the rules behind them and include setup notes for the next developer.',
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
      { label: 'What affects the cost of a mobile app?', href: '/blog/mobile-app-development-cost' },
      { label: 'Get an existing Flutter app ready for release', href: '/services/flutter-app-repair' },
    ],
  },
  {
    slug: 'flutter-app-repair',
    name: 'Flutter app repair and takeover',
    title: 'Flutter App Repair & Project Takeover | Amin Ganja',
    description: 'Stuck with a Flutter app that crashes, fails at checkout or won’t pass store review? Send the symptoms and I’ll explain what I’d check first.',
    h1: 'Flutter app repair and project takeover',
    summary: 'If your last developer left or a release is stuck, tell me the last thing that worked and what changed. I’ll help you decide what’s worth keeping.',
    intro: [
      '“Customers paid but the lesson is still locked.” That’s enough for a first message. I’d ask if the buyer got a receipt, whether the lesson opens after signing in again and which phone they used.',
      'Those answers help me decide where to look. If the purchase went through, I’d check how the app grants access before changing checkout. In The ASL Shop, connecting a purchase to the right course was my part of the build.',
    ],
    audience: 'You have an existing Flutter project and a specific problem, or a half-finished build and a deadline. If you only have an installed app, tell me who holds the source code so we can start there.',
    features: [
      { title: 'A build that won’t run', body: 'I check which version last shipped and try to build it from the repository. That tells us whether the next job is setup work or a change to the app.' },
      { title: 'A crash after an update', body: 'I follow the steps on the affected platform and compare them with the last working release. We’ll use those steps to check the fix.' },
      { title: 'A purchase with no access', body: 'I trace a test order from the store receipt to the account that should have access, then check what happens when the buyer returns.' },
      { title: 'An App Store or Google Play rejection', body: 'Share the review message with private details removed. I’ll check whether the reviewer needs clearer instructions or the app needs a change before resubmission.' },
    ],
    approach: [
      'I’ll reply by email with the first questions I’d ask. That reply is free.',
      'If I need to inspect the code to quote a repair, we’ll agree on the investigation fee and what you’ll get from it first.',
      'We’ll write down the repair, price and a test you can repeat. For a locked lesson, that might mean reopening the app and playing the video without paying again.',
      'You’ll try the updated build. If submission is part of the work, I’ll prepare the update and explain any store feedback.',
    ],
    faqs: [
      { q: 'Can you finish an app another developer started?', a: 'Usually the first question is whether the code you have matches the build you’ve seen. I’ll check that before estimating the unfinished work.' },
      { q: 'What will a Flutter repair cost?', a: 'A bug I can reproduce from a few steps is easier to quote than an occasional crash. I’ll separate the cost of finding the cause from the cost of fixing it when both are needed.' },
      { q: 'Do I need to send you a password?', a: 'No. A description is enough for the first email. If I need access later, we’ll agree on which project permissions the work requires.' },
      { q: 'Can you guarantee store approval?', a: 'Apple and Google make that decision. We’ll agree on which review changes the quote covers before I start.' },
    ],
    related: [
      { label: 'What to collect before switching Flutter developers', href: '/blog/flutter-project-handover' },
      { label: 'How I connected purchases to lessons in The ASL Shop', href: '/work/the-asl-shop' },
      { label: 'What I charge for planning and repairs', href: '/process' },
    ],
  },
  {
    slug: 'web-app-development-for-startups',
    name: 'Web apps and websites',
    title: 'Web App Development for Startups | Amin Ganja',
    description:
      'Next.js, React and TypeScript web apps, dashboards and marketing sites for startups, built to load fast and be readable by search engines.',
    h1: 'Web app development for startups',
    summary: 'I build Next.js sites where customers can sign up and dashboards where your team can manage their accounts.',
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
      { label: 'How to compare app development quotes', href: '/blog/mobile-app-development-cost' },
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
    summary: 'Who can see a payment receipt? Who can change it? I build those rules into your Supabase database alongside login and file storage.',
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
      { label: 'SocietyLedger case study', href: '/work/societyledger' },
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
    summary: 'I connect Stripe, Razorpay or Cashfree to your Flutter or web app so customers can pay and your team can check what happened to each order.',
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
      { label: 'SocietyLedger case study', href: '/work/societyledger' },
      { label: 'Backends and APIs', href: '/services/supabase-backend-development' },
    ],
  },
  {
    slug: 'flutter-developer-ahmedabad',
    group: 'hire',
    name: 'Flutter developer in Ahmedabad',
    title: 'Flutter Developer in Ahmedabad | Amin Ganja',
    description:
      'Flutter developer based in Ahmedabad. BLoC, Supabase and payments, for clients in India, the USA and Mexico. Open to remote work.',
    h1: 'Flutter developer in Ahmedabad',
    summary: 'I’m based in Ahmedabad, India. I build Flutter apps for local founders and work remotely with teams in the US and Mexico.',
    intro: [
      "I'm a Flutter developer in Ahmedabad. I build iOS and Android apps with Flutter and Dart, using BLoC and Clean Architecture, and I connect them to Supabase, Firebase or a REST API.",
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
        a: 'I am open to remote Flutter roles. Send me the job description through the contact page and I’ll reply by email.',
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
      'Hire a remote Flutter developer for BLoC, Supabase, payments and store releases. Work directly with Amin Ganja.',
    h1: 'Hire a remote Flutter developer',
    summary: 'I work directly with your team. Send the feature you need shipped, the state of the codebase and the hours you need to overlap.',
    intro: [
      "I take Flutter features from the first screen through store review. I have shipped apps for clients in the USA, Mexico and India.",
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
        a: 'A weekly reading guide takes less time than a pilot that also connects patients with a clinic. Tell me what the pilot needs to test and I’ll outline the work and estimated dates in writing.',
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
      { label: 'How I price development work', href: '/process' },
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
        a: 'A personal symptom log and a tool that shares records with a clinician involve different permissions and testing. I’ll quote the features you choose for the first release in writing.',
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
      { label: 'About me and my work', href: '/#about' },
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
