import { cn } from "@/lib/utils"

interface BrandIconProps {
  className?: string
}

/**
 * Custom kekayaan.id Key / Recovery icon (replaces 🔑)
 * Theme-adaptive for both Dark and Light modes.
 */
export function BrandKeyIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={cn("w-8 h-8", className)} aria-hidden="true">
      <rect x="4" y="4" width="40" height="40" rx="12" className="fill-indigo-500/15 stroke-indigo-500/35" strokeWidth="1.5" />
      <circle cx="19" cy="24" r="6" className="stroke-indigo-400" strokeWidth="2.5" />
      <circle cx="19" cy="24" r="2" className="fill-amber-400" />
      <path d="M25 24H35M32 24V28M35 24V27" className="stroke-indigo-400" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Custom kekayaan.id Mail Sent icon (replaces 📬)
 */
export function BrandMailSentIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={cn("w-14 h-14", className)} aria-hidden="true">
      <rect x="6" y="14" width="52" height="36" rx="10" className="fill-indigo-500/15 stroke-indigo-500/40" strokeWidth="2" />
      <path d="M10 18L32 34L54 18" className="stroke-indigo-400" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="49" cy="17" r="7" className="fill-emerald-500" />
      <path d="M46 17L48.2 19.2L52.5 15" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Custom kekayaan.id Shield Lock icon (replaces 🔐)
 */
export function BrandShieldLockIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={cn("w-8 h-8", className)} aria-hidden="true">
      <rect x="4" y="4" width="40" height="40" rx="12" className="fill-indigo-500/15 stroke-indigo-500/35" strokeWidth="1.5" />
      <rect x="15" y="22" width="18" height="13" rx="3.5" className="fill-indigo-500/25 stroke-indigo-400" strokeWidth="2" />
      <path d="M19 22V18.5C19 15.7386 21.2386 13.5 24 13.5C26.7614 13.5 29 15.7386 29 18.5V22" className="stroke-indigo-400" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="28.5" r="2" className="fill-emerald-400" />
    </svg>
  )
}

/**
 * Custom kekayaan.id Success Badge icon (replaces ✅ / 🎉)
 */
export function BrandSuccessIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={cn("w-14 h-14", className)} aria-hidden="true">
      <circle cx="32" cy="32" r="26" className="fill-emerald-500/15 stroke-emerald-500/40" strokeWidth="2" />
      <circle cx="32" cy="32" r="18" className="fill-emerald-500/20" />
      <path d="M23 32.5L29 38.5L41.5 26" className="stroke-emerald-400" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="14" cy="14" r="2.5" className="fill-indigo-400" />
      <circle cx="52" cy="18" r="2" className="fill-amber-400" />
      <circle cx="50" cy="50" r="2.5" className="fill-emerald-400" />
    </svg>
  )
}

/**
 * Custom kekayaan.id Empty Wallet / Assets icon (replaces 💼)
 */
export function BrandWalletEmptyIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={cn("w-14 h-14 mx-auto", className)} aria-hidden="true">
      <rect x="10" y="18" width="44" height="30" rx="8" className="fill-indigo-500/15 stroke-indigo-500/35" strokeWidth="2" />
      <path d="M16 18V15C16 12.7909 17.7909 11 20 11H40C42.2091 11 44 12.7909 44 15V18" className="stroke-indigo-400/70" strokeWidth="2" />
      <rect x="38" y="28" width="16" height="10" rx="4" className="fill-indigo-500/25 stroke-indigo-400" strokeWidth="1.8" />
      <circle cx="44" cy="33" r="2" className="fill-emerald-400" />
    </svg>
  )
}

/**
 * Custom kekayaan.id Empty Target / Goals icon (replaces 🎯)
 */
export function BrandTargetEmptyIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={cn("w-14 h-14 mx-auto", className)} aria-hidden="true">
      <circle cx="32" cy="32" r="24" className="fill-indigo-500/10 stroke-indigo-500/35" strokeWidth="2" />
      <circle cx="32" cy="32" r="15" className="stroke-indigo-400/60" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="32" cy="32" r="6" className="fill-emerald-400/30 stroke-emerald-400" strokeWidth="2" />
      <circle cx="32" cy="32" r="2.2" className="fill-emerald-400" />
    </svg>
  )
}

/**
 * Custom kekayaan.id Compass Search icon (replaces 🔍 on 404)
 */
export function BrandCompassIcon({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={cn("w-16 h-16 mx-auto", className)} aria-hidden="true">
      <circle cx="29" cy="29" r="18" className="fill-indigo-500/15 stroke-indigo-400" strokeWidth="2.5" />
      <path d="M42 42L54 54" className="stroke-indigo-400" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M29 21L32.5 28.5L29 36L25.5 28.5L29 21Z" className="fill-amber-400/80" />
    </svg>
  )
}
