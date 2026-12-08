'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LUCENTO_RAIL_PLACEMENTS, LucentoToolCard } from '@/components/lucento/LucentoPromo'
import { lucentoPlacementForPath } from '@/lib/lucento'

const TOOL_LINKS = [
  { href: '/tools/salary-calculator', label: 'Salary Calculator Philippines' },
  { href: '/tools/loan-calculator', label: 'Loan Calculator Philippines' },
  { href: '/tools/13th-month-calculator', label: '13th Month Pay Calculator Philippines' },
] as const

export default function ToolsCalcColumn({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? ''
  const otherTools = TOOL_LINKS.filter(({ href }) => pathname !== href)
  const lucentoPlacement = lucentoPlacementForPath(pathname)
  const railHasLucento = LUCENTO_RAIL_PLACEMENTS.includes(lucentoPlacement)

  return (
    <div className="tools-calc-column">
      <h2 className="tools-section-title tools-section-title-calc">Free Financial Tool</h2>
      {children}
      <LucentoToolCard placement={lucentoPlacement} slot={railHasLucento ? 'inline' : 'standalone'} />
      <p className="tools-explore-label">Explore other free tools:</p>
      <div className="tools-explore-chips">
        {otherTools.map(({ href, label }) => (
          <Link key={href} href={href} className="tools-explore-chip">
            {label}
          </Link>
        ))}
      </div>
      <div className="tools-cta-block">
        <p className="tools-cta-text">Prefer the web? Track your money in your browser with a free KlaroPH account.</p>
        <div className="tools-cta-buttons">
          <Link href="/#login" className="tools-cta-primary">
            Create Free Account
          </Link>
          <Link href="/#pricing" className="tools-cta-secondary">
            View Pricing
          </Link>
        </div>
      </div>
    </div>
  )
}
