import Image from 'next/image'
import { lucentoPlayUrl, LUCENTO_PRIVACY_URL, type LucentoPlacement } from '@/lib/lucento'
import lucentoIcon from '@/public/lucento/apple-touch-icon.png'
import playBadge from '@/public/lucento/get-it-on-google-play-en.png'
import dashboardScreen from '@/public/lucento/s-dashboard-560.webp'
import budgetScreen from '@/public/lucento/s-budget-560.webp'
import goalsScreen from '@/public/lucento/s-goals-560.webp'

/**
 * Lucento promotion blocks for KlaroPH's public pages. Rules in lib/lucento.ts: same maker, positive framing, Google's
 * badge for the Play link, sample-data screens labelled as such, KlaroPH data stays in KlaroPH.
 */

function PlayBadge({ placement, width = 180 }: { placement: LucentoPlacement; width?: number }) {
  return (
    <a
      href={lucentoPlayUrl(placement)}
      className="lucento-play-badge"
      target="_blank"
      rel="noopener"
      aria-label="Get Lucento on Google Play (opens in a new tab)"
    >
      <Image src={playBadge} alt="" width={width} height={Math.round((width * 250) / 646)} />
    </a>
  )
}

/** Slim bar above the page navigation on public pages. The whole bar is one link to the Play listing. */
export function LucentoTopBar({ placement = 'topbar' }: { placement?: LucentoPlacement }) {
  return (
    <a
      href={lucentoPlayUrl(placement)}
      className="lucento-topbar"
      target="_blank"
      rel="noopener"
      aria-label="New from the KlaroPH team: Lucento, the budget app for Android. Get it free on Google Play (opens in a new tab)"
    >
      <Image src={lucentoIcon} alt="" width={20} height={20} className="lucento-topbar-icon" />
      <span className="lucento-topbar-text lucento-topbar-text--long">
        <strong>New from the KlaroPH team:</strong> Lucento, the budget app for Android
      </span>
      <span className="lucento-topbar-text lucento-topbar-text--short" aria-hidden="true">
        New: Lucento for Android
      </span>
      <span className="lucento-topbar-cta">Get it free →</span>
    </a>
  )
}

const BAND_POINTS = [
  {
    title: 'Type it like a text',
    body: '"Coffee 180, lunch 250, taxi 240" becomes three entries with amounts and categories. Check them, then save with one tap.',
  },
  {
    title: "See what's safe to spend",
    body: 'Lucento takes your unspent budget, sets aside the bills still due this month, and shows what is left, and how much that is a day.',
  },
  {
    title: 'Wallets, debts and goals in one view',
    body: 'Cash, banks, e-wallets, cards and loans side by side, with what you have next to what you owe.',
  },
  {
    title: 'Private by design',
    body: 'Works offline and never asks for your bank login. Cloud sync is optional (Lucento Pro).',
  },
]

/** The homepage band: the full Lucento pitch with a real store screen (sample data). */
export function LucentoBand({ placement = 'home-band' }: { placement?: LucentoPlacement }) {
  return (
    <section id="lucento" className="lucento-band" aria-labelledby="lucento-band-title">
      <div className="lucento-band-inner">
        <div className="lucento-band-copy">
          <p className="lucento-eyebrow">
            <Image src={lucentoIcon} alt="" width={24} height={24} />
            New from the KlaroPH team
          </p>
          <h2 id="lucento-band-title" className="lucento-band-title">
            Meet Lucento: your budget, on your Android phone.
          </h2>
          <p className="lucento-band-lead">
            Lucento is our budget app for Android. Record spending in seconds, see what you can safely spend today, and keep
            every wallet, bill, debt and goal in one clear view.
          </p>
          <div className="lucento-band-actions">
            <PlayBadge placement={placement} width={200} />
            <p className="lucento-fine">Free to download · Android · Optional Pro plan</p>
          </div>
          <ul className="lucento-band-points">
            {BAND_POINTS.map((p) => (
              <li key={p.title}>
                <strong>{p.title}</strong>
                <span>{p.body}</span>
              </li>
            ))}
          </ul>
          <p className="lucento-fine lucento-band-note">
            KlaroPH keeps working on the web. Lucento is a separate app, so your KlaroPH account and data stay in KlaroPH.{' '}
            <a href={LUCENTO_PRIVACY_URL} target="_blank" rel="noopener">
              How Lucento handles your data
            </a>
          </p>
        </div>
        <figure className="lucento-band-phone">
          <Image
            src={dashboardScreen}
            alt="Lucento's home screen: net worth, assets, debts and loans, and the monthly budget gauge"
            sizes="(max-width: 768px) 240px, 300px"
          />
          <figcaption>Lucento on Android, with sample data</figcaption>
        </figure>
      </div>
    </section>
  )
}

type ToolPitch = {
  title: string
  body: string
  screen: typeof dashboardScreen
  alt: string
}

const TOOL_PITCHES: Partial<Record<LucentoPlacement, ToolPitch>> = {
  'salary-calculator': {
    title: 'Now give your take-home pay a plan',
    body: 'Put your net pay into a monthly budget in Lucento. It shows how much you can safely spend each day for the rest of the month, after the bills still due.',
    screen: budgetScreen,
    alt: "Lucento's budget screen: spent so far, budget remaining, and safe to spend per day",
  },
  'loan-calculator': {
    title: 'Taking this loan? Track it to the last payment',
    body: 'Add the loan to Lucento and record each payment. You see what you still owe next to what you have, and how many installments are left.',
    screen: dashboardScreen,
    alt: "Lucento's home screen: assets, debts and loans, and net worth",
  },
  '13th-month-calculator': {
    title: 'Decide where your 13th month goes, before it lands',
    body: 'Set a goal in Lucento, like an emergency fund or a trip, and see when you will reach it at your current pace.',
    screen: goalsScreen,
    alt: "Lucento's goals screen: emergency fund and trip goals with progress and dates",
  },
  'financial-health-check': {
    title: 'Keep this number up to date, every day',
    body: 'Lucento keeps your net worth current as you record spending and payments: what you have next to what you owe, on your phone.',
    screen: dashboardScreen,
    alt: "Lucento's home screen: net worth, assets, and debts and loans",
  },
  'tools-hub': {
    title: 'Track it every month on your phone',
    body: 'Lucento is our budget app for Android: record spending in seconds and see what is safe to spend each day.',
    screen: dashboardScreen,
    alt: "Lucento's home screen: net worth and the monthly budget gauge",
  },
}

/** Calculators with a right-hand rail: on wide screens the card sits there, beside the inputs. */
export const LUCENTO_RAIL_PLACEMENTS: readonly LucentoPlacement[] = [
  'salary-calculator',
  'loan-calculator',
  '13th-month-calculator',
]

/**
 * A calculator-specific pitch with the matching Lucento screen. `slot` says where it sits: `rail` (right column, wide
 * screens only), `inline` (after the page content; hidden on wide screens when the rail has it) or `standalone`.
 */
export function LucentoToolCard({
  placement,
  slot = 'standalone',
}: {
  placement: LucentoPlacement
  slot?: 'rail' | 'inline' | 'standalone'
}) {
  const pitch = TOOL_PITCHES[placement] ?? TOOL_PITCHES['tools-hub']!
  const headingId = `lucento-tool-${placement}-${slot}`
  return (
    <aside className={`lucento-tool-card lucento-tool-card--${slot}`} aria-labelledby={headingId}>
      <div className="lucento-tool-copy">
        <p className="lucento-eyebrow">
          <Image src={lucentoIcon} alt="" width={20} height={20} />
          Lucento · from the KlaroPH team
        </p>
        <h2 id={headingId} className="lucento-tool-title">
          {pitch.title}
        </h2>
        <p className="lucento-tool-body">{pitch.body}</p>
        <PlayBadge placement={placement} width={168} />
        <p className="lucento-fine">Free on Google Play · Android</p>
      </div>
      <figure className="lucento-tool-phone">
        <Image src={pitch.screen} alt={pitch.alt} sizes="160px" />
        <figcaption>Sample data</figcaption>
      </figure>
    </aside>
  )
}
