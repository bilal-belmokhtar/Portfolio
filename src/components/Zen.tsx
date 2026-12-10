import { profile } from '../profile'

// Sceau « hanko » aux initiales : la signature visuelle du site.
export function Hanko({ size = 34, className = '' }: { size?: number; className?: string }) {
  return (
    <svg className={`hanko ${className}`} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="5" fill="currentColor" />
      <rect x="5.5" y="5.5" width="29" height="29" rx="3" fill="none" stroke="var(--paper)" strokeWidth="1.2" opacity="0.85" />
      <text x="20" y="26.5" textAnchor="middle" fontFamily="'Shippori Mincho', serif" fontWeight="700" fontSize="15" fill="var(--paper)">
        {profile.initials}
      </text>
    </svg>
  )
}

// Ensō : cercle zen tracé d'un seul geste de pinceau, volontairement inachevé.
export function Enso({ className = '' }: { className?: string }) {
  return (
    <svg className={`enso ${className}`} viewBox="0 0 400 400" aria-hidden="true">
      <path
        d="M318 108 C 282 62 214 44 156 66 C 92 90 52 156 62 224 C 72 296 136 348 210 346 C 286 344 344 284 346 212 C 347 178 338 150 322 126"
        fill="none"
        stroke="currentColor"
        strokeWidth="22"
        strokeLinecap="round"
        opacity="0.88"
      />
      <path
        d="M300 92 C 262 60 206 50 158 70 C 100 94 64 154 72 222 C 80 288 140 336 208 334"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path d="M322 126 C 330 136 334 142 338 152" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}
