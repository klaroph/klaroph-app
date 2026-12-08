import { describe, expect, it } from 'vitest'
import { lucentoPlacementForPath, lucentoPlayUrl } from './lucento'
import { LUCENTO_BANNER_SNOOZE_MS, shouldShowLucentoBanner } from '@/components/lucento/LucentoDashboardBanner'

describe('lucentoPlayUrl', () => {
  it('points at the Lucento listing with an encoded install referrer per placement', () => {
    const url = new URL(lucentoPlayUrl('loan-calculator'))
    expect(url.origin + url.pathname).toBe('https://play.google.com/store/apps/details')
    expect(url.searchParams.get('id')).toBe('com.lucento.app')
    expect(url.searchParams.get('referrer')).toBe('utm_source=klaroph&utm_medium=web&utm_campaign=loan-calculator')
    // The referrer must stay one parameter: its & and = are encoded.
    expect(lucentoPlayUrl('topbar')).toContain('referrer=utm_source%3Dklaroph%26utm_medium%3Dweb%26utm_campaign%3Dtopbar')
  })
})

describe('lucentoPlacementForPath', () => {
  it('maps each calculator to its own placement', () => {
    expect(lucentoPlacementForPath('/tools/salary-calculator')).toBe('salary-calculator')
    expect(lucentoPlacementForPath('/tools/loan-calculator')).toBe('loan-calculator')
    expect(lucentoPlacementForPath('/tools/13th-month-calculator')).toBe('13th-month-calculator')
    expect(lucentoPlacementForPath('/tools/financial-health-check')).toBe('financial-health-check')
    expect(lucentoPlacementForPath('/tools')).toBe('tools-hub')
  })
})

describe('shouldShowLucentoBanner', () => {
  const now = 1_800_000_000_000
  it('shows when never dismissed or the stored value is unreadable', () => {
    expect(shouldShowLucentoBanner(null, now)).toBe(true)
    expect(shouldShowLucentoBanner('garbage', now)).toBe(true)
  })
  it('stays hidden for two weeks after a dismiss, then comes back', () => {
    expect(shouldShowLucentoBanner(String(now - 1000), now)).toBe(false)
    expect(shouldShowLucentoBanner(String(now - LUCENTO_BANNER_SNOOZE_MS + 1), now)).toBe(false)
    expect(shouldShowLucentoBanner(String(now - LUCENTO_BANNER_SNOOZE_MS), now)).toBe(true)
  })
})
