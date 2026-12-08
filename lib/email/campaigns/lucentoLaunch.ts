import type { MarketingCampaign } from './index'

/**
 * Lucento launch announcement to KlaroPH users (December 2026): Lucento, the Android budget app from the same maker,
 * is on Google Play. Sent once, as KlaroPH, only to users who haven't unsubscribed (the sender's usual rules).
 *
 * Rules for this email (Lucento's TRUTH_RULES T30–T33 and T43): same maker, positive framing ("KlaroPH on the web,
 * Lucento on your phone"), never calls KlaroPH worse; KlaroPH users' data never goes to Lucento; Google Play's own
 * badge for the store link; the film (YouTube, narrated with an AI voice and labelled so there) shows demo data. Copy only: no balances or user data here.
 */
const PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.lucento.app&referrer=utm_source%3Dklaroph%26utm_medium%3Demail%26utm_campaign%3Dlaunch'

export const lucentoLaunchCampaign: MarketingCampaign = {
  id: 'lucento-launch-2026-12',
  name: 'Lucento on Google Play (launch, Dec 2026)',
  subject: 'New from the KlaroPH team: Lucento, now on Google Play',
  previewText: "Type what you spent like a text and see what's safe to spend. Free to download for Android.",
  headline: 'Meet Lucento, from the KlaroPH team.',
  intro: [
    "You were one of the first people to trust KlaroPH with your money plans, so you're one of the first to hear this.",
    "We've built Lucento, a budget app for Android phones, and it's now on Google Play.",
  ],
  heroImage: {
    url: 'https://klaroph.com/email/lucento-film.jpg',
    alt: "Play the Lucento film on YouTube (1 minute 39 seconds): \"See your money clearly\", with Lucento's home screen.",
    width: 496,
    height: 279,
    href: 'https://youtu.be/ROYCpEJtmyg',
    caption: 'Watch Lucento in 1½ minutes',
  },
  flow: ['Type it', 'Check it', 'Save it'],
  featuresTitle: "Why you'll like it",
  features: [
    {
      title: 'Type your spending like a text',
      body: '"Coffee 180, lunch 250, taxi 240" becomes three entries, each with an amount and a category. Check them, then save them all with one tap.',
    },
    {
      title: "See what's safe to spend",
      body: "Lucento takes your unspent budget, sets aside the bills still to come this month, and shows what's left, and how much that is a day.",
    },
    {
      title: 'Everything in one clear view',
      body: 'Wallets, budgets, bills, debts and goals in one place, with what you have next to what you owe.',
    },
    {
      title: 'Private by design',
      body: 'Lucento works offline and never asks for your bank login. Cloud sync is optional (Lucento Pro).',
    },
  ],
  cta: {
    label: 'Get it on Google Play',
    url: PLAY_URL,
    badge: { imageUrl: 'https://www.lucentoapp.com/badges/get-it-on-google-play-en.png', width: 200, height: 77 },
  },
  closing: [
    'Lucento is free to download, with an optional Pro plan.',
    'KlaroPH stays right where it is. Lucento is a separate app, so your KlaroPH account and data stay in KlaroPH.',
  ],
  signoff: '— The KlaroPH Team',
  postscript:
    'P.S. Lucento is for Android phones. On an iPhone or a computer, KlaroPH keeps working on the web. How Lucento handles your data: lucentoapp.com/privacy',
}
