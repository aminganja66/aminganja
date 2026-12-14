export type Project = {
  slug: string
  name: string
  tag: string // small label on the card, for example "Education · USA"
  summary: string // one or two sentences for cards
  thumbnail?: string
  href?: string // set when the project has its own hand-written page
  facts: { label: string; value: string }[]
  about: string[] // what the app is, from the public store listing
  built: string[] // what I did, from my CV
  stack: string[]
  stores: { label: string; href: string }[]
  // App icon from the store listing, used as the card thumbnail. It belongs to the app's owner.
  thumbnailSource?: { label: string; href: string }
}

// "about" comes from the public App Store and Google Play listings, checked in December 2026.
// "built" comes from my CV and must not claim more than it says.
export const projects: Project[] = [
  {
    slug: 'the-asl-shop',
    thumbnail: '/projects/the-asl-shop.webp',
    thumbnailSource: { label: 'Google Play listing', href: 'https://play.google.com/store/apps/details?id=com.theaslshop' },
    name: 'The ASL Shop',
    tag: 'Education · USA',
    summary:
      'A Flutter app for learning American Sign Language, with paid video courses, in-app purchases and video streaming.',
    facts: [
      { label: 'Client', value: 'The ASL Shop, LLC (USA)' },
      { label: 'My role', value: 'Sr. Flutter Developer' },
      { label: 'Platforms', value: 'iOS and Android' },
      { label: 'Category', value: 'Education' },
    ],
    about: [
      'The ASL Shop teaches American Sign Language through video courses taught by Deaf instructors. The publisher describes the business as Deaf-owned, and Deaf culture is part of the lessons.',
      'Learners follow self-paced courses with saved progress, look up signs in a dictionary of more than 2,000 videos, practice fingerspelling and join live practice sessions. A community area lets them post and reply. Access runs on subscription plans, and live group classes are sold separately.',
    ],
    built: [
      'Built the Flutter app with BLoC state management.',
      'Integrated in-app purchases, so paid content unlocks after a purchase.',
      'Integrated Mux for video streaming.',
    ],
    stack: ['Flutter', 'Dart', 'BLoC', 'In-app purchases', 'Mux'],
    stores: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/the-asl-shop/id6738464451' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.theaslshop' },
    ],
  },
  {
    slug: 'dyshez',
    thumbnail: '/projects/dyshez.webp',
    thumbnailSource: { label: 'Google Play listing', href: 'https://play.google.com/store/apps/details?id=com.dyshez.app' },
    name: 'Dyshez',
    tag: 'Food and restaurants · Mexico',
    summary:
      'A food app for diners and restaurants in Mexico, built on Supabase with Google Maps and a full CI/CD and monitoring setup.',
    facts: [
      { label: 'Client', value: 'Dyshez Solutions (Mexico)' },
      { label: 'My role', value: 'Sr. Flutter Developer' },
      { label: 'Platforms', value: 'iOS and Android' },
      { label: 'Category', value: 'Food and drink' },
    ],
    about: [
      'Dyshez connects diners with restaurants, chefs and food entrepreneurs. It works as a marketplace with sales and customer-loyalty tools, and the publisher is Dyshez Solutions SAPI de CV.',
      'Recent versions of the app mention QR validation, a social feed, a leaderboard, rewards, a referral system and restaurant suggestions. The Android listing shows more than 5,000 downloads.',
    ],
    built: [
      'Built the app on a Supabase backend.',
      'Added Google Maps.',
      'Set up Codemagic CI/CD for builds and releases.',
      'Set up Shorebird, so fixes can reach users as over-the-air patches without a full store release.',
      'Added Sentry for error monitoring.',
    ],
    stack: ['Flutter', 'Dart', 'Supabase', 'Google Maps', 'Codemagic', 'Shorebird', 'Sentry'],
    stores: [
      { label: 'App Store (Mexico)', href: 'https://apps.apple.com/mx/app/dyshez/id6474236767' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.dyshez.app' },
    ],
  },
  {
    slug: 'society-ledger',
    name: 'SocietyLedger',
    tag: 'Own product · Flutter and Supabase',
    summary:
      'A society management app for maintenance dues, payment tracking and expenses. Built on my own, from the database to the release.',
    thumbnail: '/my_society_ledger.png',
    href: '/work/society-ledger',
    facts: [],
    about: [],
    built: [],
    stack: ['Flutter', 'Supabase', 'Cloudinary', 'Twilio'],
    stores: [],
  },
  {
    slug: 'sindhu-bhavan-ahmedabad',
    thumbnail: '/projects/sindhu-bhavan-ahmedabad.webp',
    thumbnailSource: { label: 'Google Play listing', href: 'https://play.google.com/store/apps/details?id=com.sindhusevasamaj' },
    name: 'Sindhu Bhavan Ahmedabad',
    tag: 'Community · India',
    summary: 'A Flutter app for a cultural and charitable hub in Ahmedabad, live on Google Play.',
    facts: [
      { label: 'Region', value: 'Ahmedabad, India' },
      { label: 'My role', value: 'Flutter Developer' },
      { label: 'Platform', value: 'Android' },
      { label: 'Category', value: 'Community' },
    ],
    about: [
      'The Google Play listing describes Sindhu Bhavan Ahmedabad as a cultural and charitable hub that promotes unity and heritage. The listing showed more than 1,000 downloads when I checked.',
    ],
    built: ['Built the Flutter app, which is live on Google Play.'],
    stack: ['Flutter', 'Dart'],
    stores: [{ label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.sindhusevasamaj' }],
  },
  {
    slug: 'social-entertainment-app',
    name: 'Social and entertainment app',
    tag: 'Social media · India · current',
    summary: 'A social media and entertainment app for a client in India. I am working on it now.',
    facts: [
      { label: 'Region', value: 'India' },
      { label: 'My role', value: 'Flutter Developer' },
      { label: 'Platforms', value: 'iOS and Android' },
      { label: 'Status', value: 'Current project' },
    ],
    about: [
      'This is a social media and entertainment app for a client in India, and it is my current project. I have not listed its name or a store link here.',
    ],
    built: [
      'Built app screens and integrated REST APIs.',
      'Added Firebase push notifications and Firebase chat.',
      'Added Google Places search.',
    ],
    stack: ['Flutter', 'Dart', 'REST APIs', 'Firebase (FCM, Chat)', 'Google Places'],
    stores: [],
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
