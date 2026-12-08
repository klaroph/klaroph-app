'use client'

import { useSyncExternalStore } from 'react'
import Image from 'next/image'
import { lucentoPlayUrl } from '@/lib/lucento'
import lucentoIcon from '@/public/lucento/apple-touch-icon.png'

const DISMISS_KEY = 'klaroph.lucentoBanner.dismissedAt'
/** A dismissed banner comes back after this long. */
export const LUCENTO_BANNER_SNOOZE_MS = 14 * 24 * 60 * 60 * 1000

export function shouldShowLucentoBanner(dismissedAt: string | null, now: number): boolean {
  if (!dismissedAt) return true
  const at = Number(dismissedAt)
  if (!Number.isFinite(at)) return true
  return now - at >= LUCENTO_BANNER_SNOOZE_MS
}

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function readDismissedAt(): string | null {
  try {
    return window.localStorage.getItem(DISMISS_KEY)
  } catch {
    return null
  }
}

/** In private mode localStorage throws: a dismiss then holds for this page view only. */
let dismissedThisView = false

function getSnapshot(): boolean {
  return !dismissedThisView && shouldShowLucentoBanner(readDismissedAt(), Date.now())
}

/** Server render and hydration: hidden, so the banner never flashes in for someone who dismissed it. */
function getServerSnapshot(): boolean {
  return false
}

function dismiss() {
  dismissedThisView = true
  try {
    window.localStorage.setItem(DISMISS_KEY, String(Date.now()))
  } catch {
    // Private mode: dismissedThisView covers this visit.
  }
  listeners.forEach((l) => l())
}

/** Signed-in dashboard: one banner about Lucento, dismissible for two weeks. */
export default function LucentoDashboardBanner() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  if (!visible) return null

  return (
    <aside className="lucento-dash-banner" aria-label="Lucento, from the KlaroPH team">
      <Image src={lucentoIcon} alt="" width={40} height={40} className="lucento-dash-banner-icon" />
      <div className="lucento-dash-banner-copy">
        <p className="lucento-dash-banner-title">On Android? Try Lucento, from the KlaroPH team.</p>
        <p className="lucento-dash-banner-body">
          Type what you spent like a text and see what&apos;s safe to spend today. Free on Google Play. It&apos;s a separate
          app, so your KlaroPH data stays here.
        </p>
      </div>
      <div className="lucento-dash-banner-actions">
        <a
          href={lucentoPlayUrl('dashboard')}
          target="_blank"
          rel="noopener"
          className="lucento-dash-banner-cta"
        >
          Get Lucento
        </a>
        <button type="button" className="lucento-dash-banner-close" onClick={dismiss} aria-label="Hide for two weeks">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </aside>
  )
}
