/**
 * Lucento cross-promotion: Lucento is the Android budget app from the KlaroPH team, on Google Play.
 *
 * Every Play link carries an install referrer (utm_source=klaroph, utm_medium=web, utm_campaign=<placement>) so Play
 * Console's acquisition report shows which KlaroPH page sent each install. Copy rules (same as the launch email):
 * same maker, positive framing, never calls KlaroPH worse, KlaroPH data never goes to Lucento, Google's own badge for
 * the store link, and screens shown are Lucento's store screens with sample data.
 */

export const LUCENTO_PACKAGE = 'com.lucento.app'

/** Where on KlaroPH the link sits. Kept short: it lands in Play Console as the campaign name. */
export type LucentoPlacement =
  | 'topbar'
  | 'home-hero'
  | 'home-band'
  | 'nav'
  | 'tools-hub'
  | 'salary-calculator'
  | 'loan-calculator'
  | '13th-month-calculator'
  | 'financial-health-check'
  | 'dashboard'

export function lucentoPlayUrl(placement: LucentoPlacement): string {
  const referrer = `utm_source=klaroph&utm_medium=web&utm_campaign=${placement}`
  return `https://play.google.com/store/apps/details?id=${LUCENTO_PACKAGE}&referrer=${encodeURIComponent(referrer)}`
}

export const LUCENTO_SITE_URL = 'https://www.lucentoapp.com/?utm_source=klaroph&utm_medium=web'
export const LUCENTO_PRIVACY_URL = 'https://www.lucentoapp.com/privacy'

/** Tool pages: which placement and which pitch a calculator path gets. */
export function lucentoPlacementForPath(pathname: string): LucentoPlacement {
  if (pathname.includes('salary-calculator')) return 'salary-calculator'
  if (pathname.includes('loan-calculator')) return 'loan-calculator'
  if (pathname.includes('13th-month-calculator')) return '13th-month-calculator'
  if (pathname.includes('financial-health-check')) return 'financial-health-check'
  return 'tools-hub'
}
