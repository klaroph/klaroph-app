import { lucentoLaunchCampaign } from './lucentoLaunch'
import { v2LaunchCampaign } from './v2Launch'

export type MarketingCampaign = {
  /** Stable id used for duplicate-send protection and Resend tags. Never reuse for new content. */
  id: string
  /** Founder-facing name; never shown to recipients. */
  name: string
  subject: string
  previewText: string
  headline: string
  intro: string[]
  flow: string[]
  featuresTitle: string
  features: { title: string; body: string }[]
  /**
   * `path` is appended to the app URL, e.g. '/dashboard'. `url` (absolute) is used as is instead, for a link outside
   * KlaroPH. `badge` shows a store's official badge image as the button (store guidelines require the badge, not our
   * own button, for store links); `label` is then its alt text and the plain-text line.
   */
  cta: {
    label: string
    path?: string
    url?: string
    badge?: { imageUrl: string; width: number; height: number }
  }
  /**
   * Optional picture after the intro. Absolute URL; `alt` describes it. It links to `href` (e.g. a video) or else to the
   * call to action; `caption` is a linked line under it and the plain-text line.
   */
  heroImage?: { url: string; alt: string; width: number; height: number; href?: string; caption?: string }
  closing: string[]
  signoff: string
  postscript?: string
}

const CAMPAIGNS: readonly MarketingCampaign[] = [v2LaunchCampaign, lucentoLaunchCampaign]

export function listMarketingCampaigns(): readonly MarketingCampaign[] {
  return CAMPAIGNS
}

export function getMarketingCampaign(id: string): MarketingCampaign | null {
  return CAMPAIGNS.find((c) => c.id === id) ?? null
}
