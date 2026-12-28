import { siteUrl } from '@/lib/site'

export { siteUrl }

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'note'; text: string }
  | {
      type: 'img'
      src: string
      alt: string
      caption: string
      credit: string
      creditUrl: string
    }

export type Post = {
  slug: string
  title: string
  seoTitle?: string // full <title> when "title | Amin Ganja" would run past 60 characters
  description: string
  category: string
  service?: string // slug of the matching /services page, linked from the end of the post
  datePublished: string // ISO date
  dateModified: string
  // credit is only for stock photos; leave it out for images made for the site
  cover: { src: string; alt: string; credit?: string; creditUrl?: string }
  ogImage?: string // 1200x630 share image; falls back to a crop of the cover
  sources: { label: string; href: string }[]
  body: Block[]
}

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`

const posts: Post[] = [
  {
    slug: 'flutter-project-handover',
    title: 'Can another developer finish my Flutter app?',
    seoTitle: 'Flutter App Handover Checklist for Founders | Amin Ganja',
    description: 'Switching Flutter developers? Check the source code, store access and last working build before you pay someone to finish your app.',
    category: 'Planning',
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    cover: { src: '/share.png', alt: 'Amin Ganja, mobile app developer' },
    service: 'flutter-app-repair',
    sources: [],
    body: [
      { type: 'p', text: 'Yes, if the next developer can get the app running from the code you have. Before you ask for a price to finish it, ask the outgoing developer to show you which version of the code produced the build on your phone.' },
      { type: 'h2', text: 'Ask for one demonstration' },
      { type: 'p', text: 'Imagine you’ve paid for a course app. You can watch a lesson on the demo phone. Can a new learner buy the course, close the app and come back tomorrow to watch it? Ask to see that with a test account. Write down where the demonstration stops.' },
      { type: 'p', text: 'If the lesson only plays on the demo phone, “finish the video player” may be the wrong brief. The missing piece could be the link between a purchase and the learner’s account.' },
      { type: 'h2', text: 'What to collect before the handover' },
      { type: 'ul', items: [
        'Access to the code repository, including the branch or saved version that matches the last release.',
        'Setup notes with the Flutter version, build steps and a list of outside services the app uses.',
        'The names of the people who control the Apple, Google Play and backend accounts. Keep passwords and signing keys out of the brief.',
        'A list of recurring bills. For a course app, check video hosting as well as the database.',
        'A short recording of the last working build using sample data, plus the steps that still fail.',
      ] },
      { type: 'h2', text: 'What if you only have the app on your phone?' },
      { type: 'p', text: 'You can still show what works. Start by asking whoever delivered the app where the source lives and who can invite you to the project. An installation file alone won’t let me continue from the original Flutter project.' },
      { type: 'h2', text: 'Give the first paid task a clear finish line' },
      { type: 'p', text: 'I’d ask for a build made from the handed-over code, a list of anything that blocked it and a recommendation on the first repair. Agree on the investigation fee in advance. You can then decide whether the next quote covers the work you actually need.' },
      { type: 'h2', text: 'A first email you can adapt' },
      { type: 'note', text: 'Our Android test build plays sample lessons. After a test purchase, the course is still locked. We have the repository and control the store account. Can you check whether our code matches the test build and quote the checkout fix separately?' },
    ],
  },
  {
    slug: 'first-version-of-my-app',
    title: 'What belongs in the first version of my app?',
    category: 'Planning',
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    description:
      'Use one real task to decide what to build now and what can wait. Here’s how I’d scope a payment record for a housing society.',
    cover: {
      src: '/my_society_ledger.png',
      alt: 'SocietyLedger maintenance dashboard and features',
    },
    sources: [],
    service: 'mvp-development-for-startups',
    body: [
      {
        type: 'p',
        text: 'Imagine a resident has paid the monthly maintenance bill. The treasurer still has the flat marked unpaid. What would each person need to see to clear that up?',
      },
      { type: 'h2', text: 'Write down what counts as finished' },
      {
        type: 'p',
        text: '“Upload a receipt” sounds like a complete feature. But if the treasurer has to ask which flat it came from, the resident is still waiting. I’d start with a bill that already has a flat number and a month attached. Let the resident open that bill and add the receipt there.',
      },
      { type: 'h2', text: 'Try it from the other side' },
      {
        type: 'p',
        text: 'Give someone else the treasurer’s job. Can they find the receipt, check the amount and mark the bill paid? Switch back to the resident’s phone. What does the balance say now?',
      },
      {
        type: 'p',
        text: 'Try a blurry photo next. The resident needs a way to replace it. A chart of annual collections can wait until people are recording payments reliably.',
      },
      {
        type: 'note',
        text: 'For your own idea, finish this sentence before you list features. “I’ll know it works when someone can …” Then write down how you’ll check.',
      },
    ],
  },
  {
    slug: 'mobile-app-development-cost',
    title: 'What affects the cost of a mobile app?',
    category: 'Planning',
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    description:
      'Two course apps can look identical and cost different amounts to build. Compare the work behind a single Play button.',
    cover: { src: '/share.png', alt: 'Amin Ganja, mobile app developer' },
    sources: [],
    service: 'flutter-app-development-for-startups',
    body: [
      {
        type: 'p',
        text: 'Take a lesson screen with a title, a thumbnail and a Play button. If the video is free, I can open the player as soon as someone taps it. If it’s paid, I have a few questions before I can quote.',
      },
      { type: 'h2', text: 'What has the learner bought?' },
      {
        type: 'p',
        text: 'A single course and a monthly subscription need different checks. What happens when a learner switches phones? Can they restore access? Should a downloaded lesson still play after a subscription ends? Each answer adds a scenario to build and test.',
      },
      { type: 'h2', text: 'Who puts the lessons online?' },
      {
        type: 'p',
        text: 'If you already have a course website, send a description of how you publish a lesson. I’ll check whether the app can use that system. Building a new editor for instructors would be a separate piece of work.',
      },
      { type: 'h2', text: 'Compare the same scope' },
      {
        type: 'p',
        text: 'Ask each developer to price the same example, including a purchase on one phone and a restore on another. Check whether store submission and fixes after launch are included. Put recurring video hosting costs on a separate line so you can budget for the second month too.',
      },
    ],
  },

  {
    slug: 'flutter-in-app-purchase-product-not-found',
    title: 'Flutter in_app_purchase: Why Your Product Is Not Found',
    seoTitle: 'Flutter in_app_purchase: Product Not Found, Causes and Fixes',
    description:
      'queryProductDetails returns empty or lists your ID under notFoundIDs? A checklist of the usual causes on iOS and Android, in the order I would check them.',
    category: 'Flutter',
    service: 'payments-and-subscriptions-flutter',
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
    cover: {
      src: '/share.png',
      alt: 'Amin Ganja, Flutter developer',
    },
    sources: [
      {
        label:
          'Apple Developer Forums, In-App Purchase products suddenly not returned by queryProductDetails',
        href: 'https://developer.apple.com/forums/thread/788681',
      },
      {
        label: 'flutter_inapp_purchase troubleshooting guide',
        href: 'https://hyochan.github.io/flutter_inapp_purchase/troubleshooting',
      },
      {
        label:
          'RevenueCat community, Flutter iOS "couldn\'t find product" error',
        href: 'https://community.revenuecat.com/general-questions-7/flutter-ios-platform-exception-couldn-t-find-product-cannot-be-resolved-1985',
      },
    ],
    body: [
      {
        type: 'p',
        text: 'You call queryProductDetails, and the response comes back empty. Or your product ID sits in notFoundIDs and the paywall has nothing to show. I have wired in-app purchases into a Flutter education app, and this is the error that costs the most time, because the code is usually fine and the setup is not.',
      },
      {
        type: 'p',
        text: 'These are the causes developers report most often, in the order I would check them. Everything here comes from the threads listed under Sources. I have not reproduced each one myself.',
      },
      { type: 'h2', text: '1. Print notFoundIDs first' },
      {
        type: 'p',
        text: 'The response from queryProductDetails has a notFoundIDs list. Log it. If your ID is in there, the store does not know that product under that exact string, and the problem is on the store side, not in your widget code.',
      },
      { type: 'h2', text: '2. The product ID is not the reference name' },
      {
        type: 'p',
        text: 'In App Store Connect, a product has a reference name and a product ID. The reference name is only for your own reports. One developer in the Apple forums hit "not found" because they queried the reference name. Copy the product ID character by character.',
      },
      { type: 'h2', text: '3. The product is not ready yet' },
      {
        type: 'ul',
        items: [
          'The product status should be Ready to Submit or better.',
          'The paid apps agreement and your bank and tax details must be complete in App Store Connect.',
          'A new product can take up to 24 hours to propagate.',
        ],
      },
      { type: 'h2', text: '4. Subscriptions behave differently' },
      {
        type: 'p',
        text: 'An Apple support reply in one thread says a subscription may need to be attached to an app version submitted for review before it loads in production. Sandbox testing for subscriptions also differs from one-time purchases, so test them with StoreKit testing or TestFlight and not only on a simulator.',
      },
      { type: 'h2', text: '5. It works in Xcode but not in TestFlight' },
      {
        type: 'p',
        text: 'One developer found products loaded with a local StoreKit configuration file in Xcode but came back empty over TestFlight. A local file hides store-side problems. If TestFlight is empty, the setup in App Store Connect is the likely cause.',
      },
      { type: 'h2', text: '6. If you use RevenueCat' },
      {
        type: 'p',
        text: 'With purchases_flutter the same problem shows up as "Couldn\'t find product". Threads suggest checking the identifier mapping, upgrading the package, and, for some people, turning off StoreKit 2 support. Results were mixed, so change one thing at a time.',
      },
      { type: 'h2', text: 'The order I would check' },
      {
        type: 'ul',
        items: [
          'Log notFoundIDs and compare each ID with App Store Connect or Play Console.',
          'Confirm the product status and the agreements.',
          'Wait a day if the product is new.',
          'Test on a real device through TestFlight or an internal test track.',
          'Only then suspect the package.',
        ],
      },
      {
        type: 'p',
        text: 'If you are adding paid plans to a Flutter app and want help with the store setup, [get in touch](/contact), or read how I handle [payments and subscriptions](/services/payments-and-subscriptions-flutter).',
      },
    ],
  },
  {
    slug: 'supabase-vs-firebase-for-flutter',
    title: 'Supabase vs Firebase for Flutter: How to Choose',
    seoTitle: 'Supabase vs Firebase for Flutter: How to Choose',
    description:
      'Supabase or Firebase for a Flutter app? The deciding questions: relational data, offline needs, access rules and cost. From a developer who ships both.',
    category: 'Flutter',
    service: 'supabase-backend-development',
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
    cover: {
      src: '/share.png',
      alt: 'Amin Ganja, Flutter developer',
    },
    sources: [
      {
        label: 'Supabase, Supabase vs Firebase',
        href: 'https://supabase.com/alternatives/supabase-vs-firebase',
      },
      {
        label: 'LogRocket, Firebase vs Supabase: which is better?',
        href: 'https://blog.logrocket.com/firebase-vs-supabase-which-is-better/',
      },
      {
        label: 'Supabase docs, Row Level Security',
        href: 'https://supabase.com/docs/guides/database/row-level-security',
      },
    ],
    body: [
      {
        type: 'p',
        text: 'I have used both. Supabase is the backend for my own SocietyLedger app and for a client app in Mexico, and Firebase handled push notifications and chat on another client project. So this is a choice I make on real projects, and the answer changes with the app.',
      },
      { type: 'h2', text: 'Choose Supabase when the data has relationships' },
      {
        type: 'p',
        text: 'Supabase is built on PostgreSQL. If your app has users, groups, payments and reports that join across tables, SQL does that naturally. You also get row-level security, which lets the database decide who may read or change each row. Supabase documents this in its guide to Row Level Security, and I use it on every project.',
      },
      { type: 'h2', text: 'Choose Firebase when offline use comes first' },
      {
        type: 'p',
        text: 'Firestore has local caching and offline reads and writes built in on mobile. With Supabase you can get realtime events, but an offline-first app needs a local cache, a write queue and a plan for conflicts that you build yourself. If your users work in places with weak signal, count that cost before you choose.',
      },
      { type: 'h2', text: 'The questions I ask a client' },
      {
        type: 'ul',
        items: [
          'Is the data mostly tables that relate to each other, such as users, orders and payments? That points to Supabase.',
          'Must the app work well with no connection for long stretches? That points to Firebase.',
          'Do you need reports and exports? SQL makes those easier.',
          'Might you move hosting later? Supabase is open source and can be self-hosted.',
          'How many reads and writes will you have? Check each pricing page against your real numbers before you commit.',
        ],
      },
      { type: 'h2', text: 'You can use both' },
      {
        type: 'p',
        text: 'They are not exclusive. I have used Firebase for push notifications and chat next to a different main backend. Pick the main database by the shape of your data, and add the other service for the feature it does best.',
      },
      {
        type: 'p',
        text: 'If you are choosing a backend for a Flutter app, I can look at your feature list and tell you which way I would go. [Get in touch](/contact) or see my [Flutter and Supabase work](/services/supabase-backend-development).',
      },
      {
        type: 'note',
        text: 'Pricing and features of both platforms change often, so check their current docs. The comparison above follows the sources listed below and my own project experience.',
      },
    ],
  },
  {
    slug: 'supabase-row-level-security-flutter-roles',
    title: 'Supabase Row Level Security for a Multi-Role Flutter App',
    seoTitle: 'Supabase Row Level Security for a Multi-Role Flutter App',
    description:
      'How I keep three user roles apart in a Flutter and Supabase app: RLS on every table, roles in app_metadata, and server functions instead of raw queries.',
    category: 'Flutter',
    service: 'supabase-backend-development',
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
    cover: {
      src: '/share.png',
      alt: 'Amin Ganja, Flutter developer',
    },
    sources: [
      {
        label: 'Supabase docs, Row Level Security',
        href: 'https://supabase.com/docs/guides/database/row-level-security',
      },
      {
        label: 'Supabase blog, Flutter authorization with RLS',
        href: 'https://supabase.com/blog/flutter-authorization-with-rls',
      },
    ],
    body: [
      {
        type: 'p',
        text: "SocietyLedger has three kinds of users: a super admin, a society admin and a member. They open the same app and must never see each other's data. The database has 12 tables and more than 44 PostgreSQL functions, and this is how I keep the roles apart.",
      },
      { type: 'h2', text: 'Turn on RLS for every table' },
      {
        type: 'p',
        text: "Once row level security is on, the API returns nothing for a table until you add a policy. That default is what you want: a forgotten table leaks nothing. Supabase's docs recommend this approach, and I treat any table without a policy as a bug.",
      },
      { type: 'h2', text: 'Keep the role where users cannot edit it' },
      {
        type: 'p',
        text: 'Community guides on Supabase roles suggest storing the role in app_metadata and not in user_metadata, because users can edit their own user_metadata. I follow that. The app reads the role to decide which screens to show, but the database decides what data comes back.',
      },
      { type: 'h2', text: 'Let the server run the logic' },
      {
        type: 'p',
        text: "The app does not run raw queries. Each action, such as recording a payment or listing dues, calls a PostgreSQL function that checks the caller's role and society first. If the phone is modified or the app is reverse engineered, the function still refuses.",
      },
      { type: 'h2', text: 'What I test' },
      {
        type: 'ul',
        items: [
          "Log in as each role and try to read another role's rows. The result must be empty.",
          'Call each function with the wrong role. It must fail.',
          'Check that a member of one society cannot see another society.',
        ],
      },
      {
        type: 'p',
        text: 'The same pattern fits any app with several kinds of users, such as patients and clinicians or buyers and sellers. Read the full [SocietyLedger case study](/work/societyledger), or [get in touch](/contact) if you need a backend like this.',
      },
      {
        type: 'note',
        text: 'This is how I build it on my own project. Check the current Supabase docs for your setup, because policy syntax and auth features change between versions.',
      },
    ],
  },
  {
    slug: 'hipaa-compliant-push-notifications-pregnancy-apps',
    title: 'HIPAA Compliant Push Notifications for Pregnancy Apps',
    seoTitle: 'HIPAA Compliant Push Notifications for Pregnancy Apps',
    description:
      "HIPAA compliant push notifications for pregnancy and women's health apps, plus two quieter leaks founders miss: crash logs and analytics event names.",
    category: 'Privacy',
    datePublished: '2026-10-23',
    dateModified: '2026-10-23',
    cover: {
      src: '/blog/hipaa-compliant-push-notifications-pregnancy-apps.jpg',
      alt: 'Two pregnancy app push notifications on a locked phone: one leaks "Week 7: your baby is the size of a blueberry", the private one says "You have a new update"',
    },
    ogImage: '/blog/hipaa-compliant-push-notifications-pregnancy-apps-og.jpg',
    sources: [
      {
        label:
          "FTC (2021), Developer of Popular Women's Fertility-Tracking App Settles FTC Allegations that It Misled Consumers About the Disclosure of their Health Data (Flo Health)",
        href: 'https://www.ftc.gov/news-events/news/press-releases/2021/01/developer-popular-womens-fertility-tracking-app-settles-ftc-allegations-it-misled-consumers-about',
      },
      {
        label:
          'FTC (2023), Ovulation Tracking App Premom Will be Barred from Sharing Health Data for Advertising Under Proposed FTC Order',
        href: 'https://www.ftc.gov/news-events/news/press-releases/2023/05/ovulation-tracking-app-premom-will-be-barred-sharing-health-data-advertising-under-proposed-ftc',
      },
      {
        label:
          "FTC (2023), FTC Enforcement Action to Bar GoodRx from Sharing Consumers' Sensitive Health Info for Advertising",
        href: 'https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising',
      },
      {
        label:
          'FTC (2024), FTC Finalizes Changes to the Health Breach Notification Rule',
        href: 'https://www.ftc.gov/news-events/news/press-releases/2024/04/ftc-finalizes-changes-health-breach-notification-rule',
      },
      {
        label:
          'Android Developers, Create a notification: Set lock screen visibility',
        href: 'https://developer.android.com/develop/ui/views/notifications/build-notification',
      },
      {
        label:
          'Apple Developer Documentation, hiddenPreviewsBodyPlaceholder (UNNotificationCategory)',
        href: 'https://developer.apple.com/documentation/usernotifications/unnotificationcategory/hiddenpreviewsbodyplaceholder',
      },
      {
        label: 'Courier, HIPAA-compliant notifications',
        href: 'https://www.courier.com/blog/hipaa-compliant-notifications',
      },
      {
        label:
          'Google Cloud, HIPAA compliance on Google Cloud (list of covered products)',
        href: 'https://docs.cloud.google.com/docs/security/compliance/hipaa',
      },
      {
        label:
          "Hassan et al. (2024), What is in Your App? Uncovering Privacy Risks of Female Health Applications, CHI EA '24 (arXiv 2310.14490)",
        href: 'https://ar5iv.labs.arxiv.org/html/2310.14490',
      },
    ],
    body: [
      {
        type: 'p',
        text: 'A pregnancy app sends a friendly reminder: "Week 8: your baby is the size of a raspberry." It lands on a locked phone lying face up on a desk at work. Anyone walking past now knows something the user may not have told her own family yet.',
      },
      {
        type: 'p',
        text: "That leak came from a push notification, and it's one of the easiest privacy mistakes to make in a women's health app. If you're a founder trying to get HIPAA compliant push notifications right, most of the fix is about what goes in the message and where the details live. I'm Amin, a Flutter developer who builds patient apps that connect to clinical data. This post covers push notifications first, then two quieter leaks: crash logs and analytics event names.",
      },
      {
        type: 'h2',
        text: 'Why HIPAA compliant push notifications start with the lock screen',
      },
      {
        type: 'p',
        text: "Once a notification arrives, the phone decides where it shows up: the lock screen, a smartwatch, or a tablet the whole family shares, and your login screen can't stop any of that.",
      },
      {
        type: 'p',
        text: "The message also travels through Apple's or Google's push service. Courier, a notification company, points out that you usually have no business associate agreement (BAA) with those services, and that this covers the hidden data fields in the payload too.",
      },
      {
        type: 'p',
        text: 'In women\'s health, one line can say a lot. "Time for your progesterone shot" tells a coworker that someone is going through IVF.',
      },
      { type: 'h3', text: 'The Android detail most teams miss' },
      {
        type: 'p',
        text: "Android lets an app choose how much of a notification shows on the lock screen. Google's documentation describes three levels. VISIBILITY_PUBLIC shows everything and VISIBILITY_SECRET shows nothing. VISIBILITY_PRIVATE is the one most teams pick, and it still shows the app icon and the notification title. Only the body is hidden.",
      },
      {
        type: 'p',
        text: 'So if your title says "Your glucose test result is ready", private mode does not protect you. The title has to be safe on its own. Android also lets you attach a second, safe version with setPublicVersion, and the lock screen shows that one instead. Google notes that the user always has final control over the lock screen, so don\'t depend on their settings either.',
      },
      { type: 'h3', text: 'What I would do on iOS' },
      {
        type: 'p',
        text: "iPhone users can hide notification previews, but as Courier puts it, that setting isn't yours to control. Apple gives developers hiddenPreviewsBodyPlaceholder, a property on a notification category that sets the placeholder text shown when previews are disabled. Set it, then write every notification as if previews are on.",
      },
      { type: 'h3', text: 'The pattern that works on both' },
      {
        type: 'ul',
        items: [
          'Write generic text, like "You have a new update from your care team" or "Time for today\'s check-in".',
          'Send a data-only push that carries an ID and nothing clinical, and let the app fetch the real content after the user logs in.',
          'Show the details inside the app, behind login or a biometric lock.',
          'If users can pick their reminder wording, make the most discreet option the default.',
        ],
      },
      {
        type: 'img',
        src: unsplash('photo-1514464750060-00e6e34c8b8c', 1400),
        alt: 'A person holding a smartphone in one hand',
        caption:
          'Assume someone else can see the screen, and write every notification for that moment.',
        credit: 'Jamie Street on Unsplash',
        creditUrl:
          'https://unsplash.com/photos/person-holding-phone-33oxtOMk6Ac',
      },
      { type: 'h2', text: 'Leak two: PHI in crash logs' },
      {
        type: 'p',
        text: 'Crash reporting tools like Crashlytics and Sentry record what the app was doing when it broke. Courier notes that they can capture request payloads and stack traces automatically. If a developer left a debug print with a patient name or a blood pressure reading, it can end up in a dashboard your whole team can open.',
      },
      {
        type: 'p',
        text: "Google Cloud publishes the list of products covered by its HIPAA BAA. When I checked it this week, Firestore was on it, but Firebase Analytics, Crashlytics and Cloud Messaging were not. The same page says that if you can't disable a service, you must not use it for PHI. You can still use Crashlytics, as long as nothing you send it is health data. That means a logger that redacts by default, no full API responses in logs, and internal IDs in place of names.",
      },
      { type: 'h2', text: 'Leak three: analytics event names' },
      {
        type: 'p',
        text: 'A developer adds an analytics event called pregnancy_week_8_viewed because it makes the funnel easy to read. Now an analytics vendor holds a list of pregnant users.',
      },
      {
        type: 'p',
        text: 'That is close to what the FTC described in the Flo Health case in 2021. Flo, a period and ovulation app used by more than 100 million people, sent health data, including the fact of a user\'s pregnancy, to companies such as Facebook and Google as "app events". The settlement required Flo to get users\' consent before sharing their health information.',
      },
      {
        type: 'p',
        text: "In 2023 the FTC said the fertility app Premom shared users' sexual and reproductive health data with AppsFlyer and Google through SDKs. Its developer agreed to pay a $100,000 civil penalty under the Health Breach Notification Rule. Earlier that year GoodRx agreed to a $1.5 million civil penalty in the FTC's first action under the same rule, for sharing health information with Facebook, Google and other companies.",
      },
      {
        type: 'p',
        text: 'A study presented at CHI 2024 looked at seven popular female health apps on Android. Five included Firebase Analytics, and none followed the principle of data minimization.',
      },
      {
        type: 'p',
        text: 'The fix is simple. Use neutral event names like content_viewed with an ID that only your own server can map back, and keep conditions and pregnancy weeks out of property values.',
      },
      {
        type: 'h2',
        text: 'HIPAA or the FTC Health Breach Notification Rule: which applies to you?',
      },
      {
        type: 'p',
        text: 'Plenty of consumer pregnancy and period apps aren\'t covered by HIPAA at all, and they still have rules to follow. The FTC updated its Health Breach Notification Rule in 2024 and said it applies to health apps and similar technologies that HIPAA does not cover. Under this rule a "breach" includes an unauthorized disclosure as well as a security incident. Sending pregnancy data to an ad platform without permission can count. Notices to users must go out within 60 calendar days of discovery, and if 500 or more people are affected, the FTC has to be told at the same time.',
      },
      {
        type: 'p',
        text: "If your app works with clinicians, or pulls a patient's records from a clinic's system over SMART on FHIR, HIPAA may apply as well, depending on your contracts with those clinics. Check where you sit with a qualified lawyer. The engineering advice is the same either way.",
      },
      { type: 'h2', text: "What I'm doing in BloomCare" },
      {
        type: 'p',
        text: "I'm building BloomCare, a prenatal blood pressure monitoring demo. It connects to a SMART on FHIR sandbox with synthetic test patients, so there are no real patients in it, and it's only a demo. I still treat the data as real, because habits carry over to client work.",
      },
      {
        type: 'ul',
        items: [
          'All logging goes through one small logger that redacts by default, so a reading or a patient name never reaches a crash report.',
          "Login tokens live in the phone's secure storage (Keychain on iOS, Keystore on Android).",
          'The app shows a blank screen in the app switcher and asks for Face ID or a fingerprint when you come back.',
          'This version sends no notifications. If it did, they would say "New readings to review" and nothing more.',
        ],
      },
      { type: 'h2', text: 'A 10-minute privacy check for founders' },
      {
        type: 'p',
        text: "All you need is a test phone and your developer, and you won't have to read any code.",
      },
      {
        type: 'ul',
        items: [
          'Lock the phone and trigger every notification type the app sends. Read each one as a stranger would.',
          'On Android, read the title by itself. That is what private mode still shows.',
          'Ask for the list of analytics event names and screen names. Look for pregnancy weeks, conditions, medications or symptoms.',
          'Open the crash reporting dashboard and read three recent crashes. Look for names, readings or whole API responses.',
          'List every SDK in the app. For each one that could see health data, ask whether you have a BAA with that vendor or whether the data is stripped out first.',
        ],
      },
      { type: 'h2', text: 'Questions founders ask' },
      { type: 'h3', text: 'Can a push notification contain PHI?' },
      {
        type: 'p',
        text: "It can, but it shouldn't. The text can appear on a lock screen or a smartwatch where others see it, and the payload passes through Apple's or Google's push service, which usually has no BAA with you. Send a generic message, then load the health details inside the app after the user logs in.",
      },
      { type: 'h3', text: 'Does HIPAA apply to my pregnancy app?' },
      {
        type: 'p',
        text: "It depends on who you serve and what your contracts say. Many consumer pregnancy and period apps are outside HIPAA, but the FTC's Health Breach Notification Rule covers health apps that HIPAA doesn't, and it treats unauthorized sharing as a breach. Apps that work with clinics may face both. Check your case with a qualified lawyer.",
      },
      { type: 'h3', text: 'Is Firebase Crashlytics HIPAA compliant?' },
      {
        type: 'p',
        text: "Crashlytics was not on Google Cloud's list of BAA-covered products when I checked in October 2026, and Google says not to use services outside that list for PHI. You can still use it for crash reports if no health data reaches it. Redact logs, breadcrumbs and custom keys before anything is sent.",
      },
      {
        type: 'h3',
        text: 'How do I hide notification content on the lock screen?',
      },
      {
        type: 'p',
        text: "On Android, use private visibility with a safe public version, and remember the title still shows. On iOS, set a placeholder for hidden previews, but don't count on users hiding them. On both, the safest setup is a generic message plus a data-only push that fetches the details after login.",
      },
      {
        type: 'p',
        text: "If you're building a pregnancy, fertility, postpartum or menopause app and want someone to run this check with you, [book a 20-minute call](/contact). We'll go through your app together and I'll tell you what I would change first. You can also read about [my Flutter and backend work for startups](/services), or message me on LinkedIn.",
      },
      {
        type: 'note',
        text: 'This is engineering guidance, not legal advice. The case details and penalty figures come from the FTC pages listed under Sources. Rules and vendor BAA lists change, so check the current versions before you rely on them.',
      },
    ],
  },
  {
    slug: 'improve-user-engagement-health-tech-app',
    title: 'How to Improve User Engagement in a Health Tech App',
    seoTitle: 'Health App User Engagement: What Works | Amin Ganja',
    description:
      "Most people stop using health apps within weeks. Here's what the research says about why, and the practical changes that help users stick around.",
    category: 'Health Tech',
    datePublished: '2026-10-07',
    dateModified: '2026-10-07',
    cover: {
      src: unsplash('photo-1762768767074-e491f1eebdfc'),
      alt: 'A smartphone and a smartwatch showing health data side by side',
      credit: 'Amanz on Unsplash',
      creditUrl:
        'https://unsplash.com/photos/smartphone-and-smartwatch-displaying-apps-on-screen-data-EmMbG6H-6Cc',
    },
    sources: [
      {
        label:
          'Amagai et al. (2022), Challenges in Participant Engagement and Retention Using Mobile Health Apps: Literature Review, Journal of Medical Internet Research',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9092233/',
      },
      {
        label:
          'Jakob et al. (2022), Factors Influencing Adherence to mHealth Apps for Prevention or Management of Noncommunicable Diseases: Systematic Review, Journal of Medical Internet Research',
        href: 'https://www.jmir.org/2022/5/e35371',
      },
      {
        label:
          'Lee et al. (2018), Effect of self-monitoring on long-term patient engagement with mobile health applications, PLoS ONE',
        href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6062090/',
      },
    ],
    body: [
      {
        type: 'p',
        text: 'Here is a number that should bother anyone building a health app. A 2022 review of mobile health research by Amagai and colleagues cites an estimate that around 71% of app users disengage within 90 days.',
      },
      {
        type: 'p',
        text: "That's the default outcome, and a nicer colour palette won't change it. So the useful question is why people leave, and what gives them a reason to stay. I build mobile apps for founders, so I went through the research to see what holds up and what is just folklore.",
      },
      { type: 'h2', text: 'Why people drift away' },
      {
        type: 'p',
        text: "The same review looked at 62 studies. Only 9% of the apps fully kept participants engaged, 67% managed it partly, and 21% failed. One well-known example is Stanford's MyHeart Counts study, where the average person used the app for just 4.1 days, even though thousands signed up.",
      },
      { type: 'p', text: 'The reasons that come up again and again:' },
      {
        type: 'ul',
        items: [
          'No support built in: no reminders, no coach, no way to talk to another person.',
          'Bugs and technical problems that make the app feel unreliable.',
          'An easy exit. Nothing stops someone from just not opening it tomorrow.',
          'Reminders that feel intrusive, or apps with no emotional connection at all (Jakob et al., 2022).',
          'Success. When someone reaches their goal, like quitting smoking, they have no reason left to open the app.',
        ],
      },
      { type: 'h2', text: 'What actually helps' },
      {
        type: 'p',
        text: 'Jakob and colleagues reviewed apps for chronic disease prevention and management, and found four factors that helped adherence across health areas: personalised content, individual push reminders, a user-friendly and stable app, and some personal support alongside the app. None of that is glamorous, which is sort of the point.',
      },
      { type: 'h3', text: '1. Get one real win into the first session' },
      {
        type: 'p',
        text: 'This one is my opinion, not a study finding. Let people do the core action once before you ask for everything else. If the app tracks blood pressure, let them log a reading and see where it sits in the first two minutes. A person who has already got something back is far more likely to return than one who has only filled in a profile.',
      },
      { type: 'h3', text: '2. Find the one habit and build around it' },
      {
        type: 'p',
        text: 'A 2018 study in PLoS ONE followed 1,439 users of a personal health record app for 18 months. Viewing charts made up 68% of all usage, while self-monitoring (logging your own data) made up only 9%. Yet self-monitoring was the thing that slowed drop-off. Users who logged seven times a week had roughly 80% retention at 40 weeks, against about 60% for people who never used the feature.',
      },
      {
        type: 'p',
        text: "It is an observational study, so motivated people may simply log more. Still, the lesson is useful. Passive features are easy to use and easy to forget. Find the active thing that makes the app part of someone's routine, and make that action fast.",
      },
      {
        type: 'img',
        src: unsplash('photo-1434494878577-86c23bcb06b9', 1400),
        alt: 'A person tapping the screen of a smartwatch',
        caption:
          'Logging should take seconds. If it takes a minute, people stop.',
        credit: 'Luke Chesser on Unsplash',
        creditUrl:
          'https://unsplash.com/photos/person-clicking-apple-watch-smartwatch-rCOWMC8qf8A',
      },
      { type: 'h3', text: '3. Personalise, even a little' },
      {
        type: 'p',
        text: "You don't need a machine learning model on day one. Ask for the person's goal and when they prefer to be reminded, then change what the home screen shows based on the answers. Generic content is easy to ignore, and a screen that mentions someone's own goal is not.",
      },
      { type: 'h3', text: '4. Treat reminders like a conversation' },
      {
        type: 'p',
        text: 'One study cited in the Amagai review found users were most likely to open the app within 24 hours when prompted at midday on the weekend. That is one population, so test your own timing rather than copying it. The bigger point is in the barriers: reminders that feel stigmatising or intrusive push people away.',
      },
      {
        type: 'ul',
        items: [
          'Let users choose the time and how often.',
          'Write about what they did ("You logged 5 days this week"), not what they missed.',
          'Back off if they ignore three in a row.',
        ],
      },
      { type: 'h3', text: '5. Put a human somewhere in the loop' },
      {
        type: 'p',
        text: "Support from a person came up in both reviews. In one study cited by Amagai, 90% of participants who downloaded the app completed four months of coaching. Most startups can't afford a coach for every user, so start smaller: a message from the care team, a community space, or a weekly summary a real person wrote and signed.",
      },
      {
        type: 'img',
        src: unsplash('photo-1576091160399-112ba8d25d1d', 1400),
        alt: 'A healthcare worker in scrubs with a stethoscope looking at a phone',
        caption: 'Even a little human contact changes how an app feels.',
        credit: 'National Cancer Institute on Unsplash',
        creditUrl:
          'https://unsplash.com/photos/person-wearing-lavatory-gown-with-green-stethoscope-on-neck-using-phone-while-standing-L8tWZT4CcVQ',
      },
      { type: 'h3', text: '6. Keep it fast, stable and honest' },
      {
        type: 'p',
        text: "Bugs are on the list of reasons people quit, so a crash during logging does more damage than a missing feature. Gamification gets talked about the most. Personalised feedback and rewards have been linked with better adherence in some apps, but I'd be careful with streaks. A streak that resets to zero after one bad week can feel like being told off, which is exactly the kind of tone the research warns about.",
      },
      { type: 'h2', text: 'Plan for the day the user succeeds' },
      {
        type: 'p',
        text: "Some people will do what the app was for. They'll quit smoking, hit a target or recover. If your product only has one mode, they leave, and honestly that's fine. But you can do better by offering a lighter maintenance mode, like a monthly check-in instead of a daily one, and by making it easy to come back later.",
      },
      { type: 'h2', text: 'Where I would start on the build' },
      {
        type: 'p',
        text: 'If I were scoping this as a Flutter and Supabase MVP, I would do these things in the first sprint:',
      },
      {
        type: 'ul',
        items: [
          'Add event tracking before launch, so you can see exactly which screen people drop off at.',
          'Set up push notifications early, and keep the reminder schedule on the server so users can change it without an app update.',
          'Use row level security in the database from day one. Health data deserves it, and you should check what HIPAA or GDPR requires for your market with someone qualified.',
          'Ship the one core action first and polish it, before adding extra features.',
        ],
      },
      {
        type: 'p',
        text: 'I use the same approach on every MVP, and you can see how I [plan and price the work](/process). My [SocietyLedger case study](/work/societyledger) is a different domain, but the lesson carries over. The whole product depends on members doing one small thing every month, which is paying and uploading proof. Find that one action and protect it.',
      },
      { type: 'h2', text: 'A quick checklist' },
      {
        type: 'ul',
        items: [
          'Can a new user get a real result in the first two minutes?',
          'Is there one active habit the app is built around?',
          'Do users choose when and how they are reminded?',
          'Is there some human contact, even a small amount?',
          'Does the app have a plan for people who succeed?',
          'Can you see where users drop off?',
        ],
      },
      {
        type: 'p',
        text: "If you're building a health app and want a second pair of eyes on the engagement side, [get in touch](/contact). I'm happy to look at what you have, even if it's just a rough idea. You can also see [what I build for startups](/services).",
      },
      {
        type: 'note',
        text: 'The statistics above come from the three papers listed under Sources, and I have kept to what those papers report. Studies on health apps vary a lot by condition and population, so treat the numbers as a guide, not a promise.',
      },
    ],
  },
]

export function getAllPosts(): Post[] {
  return [...posts].sort((a, b) =>
    b.datePublished.localeCompare(a.datePublished),
  )
}

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}

export function formatDate(iso: string): string {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function readingMinutes(post: Post): number {
  const words = post.body
    .map((b) => {
      if (b.type === 'ul') return b.items.join(' ')
      if (b.type === 'img') return ''
      return b.text
    })
    .join(' ')
    .split(/\s+/).length
  return Math.max(1, Math.round(words / 220))
}
