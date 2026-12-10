// Petits dessins au trait, façon feutre, propres au portfolio.
const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function DoodleCode({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 220 180" aria-hidden="true">
      <g {...stroke}>
        {/* écran */}
        <path d="M38 34 C80 30 140 31 182 35 C185 62 184 98 181 122 C140 125 82 126 40 123 C36 96 35 62 38 34 Z" />
        <path d="M22 140 C80 136 140 137 198 141" />
        <path d="M30 140 C34 132 38 128 44 126 M190 140 C186 132 182 128 176 126" />
        {/* code */}
        <path d="M84 62 L66 79 L85 96" />
        <path d="M136 62 L154 79 L135 96" />
        <path d="M118 56 L102 102" />
      </g>
      <g {...stroke} strokeWidth={2}>
        <path d="M196 22 L200 10 M206 30 L218 26 M204 16 L212 8" />
        <path d="M14 60 C6 56 6 46 14 44 C20 43 22 50 16 54" />
        <circle cx="20" cy="96" r="3" />
        <circle cx="206" cy="66" r="2.5" />
      </g>
    </svg>
  )
}

export function DoodleSparkles({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 160 160" aria-hidden="true">
      <g {...stroke}>
        <path d="M70 20 C72 48 78 58 104 62 C78 66 72 76 70 104 C68 76 62 66 36 62 C62 58 68 48 70 20 Z" />
        <path d="M122 92 C123 106 127 111 140 113 C127 115 123 120 122 134 C121 120 117 115 104 113 C117 111 121 106 122 92 Z" />
        <path d="M30 112 C31 120 33 123 41 124 C33 125 31 128 30 136 C29 128 27 125 19 124 C27 123 29 120 30 112 Z" />
      </g>
      <g {...stroke} strokeWidth={2}>
        <circle cx="128" cy="34" r="3" />
        <circle cx="16" cy="40" r="2.5" />
      </g>
    </svg>
  )
}

export function DoodleRocket({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 180 200" aria-hidden="true">
      <g {...stroke}>
        <path d="M90 18 C116 40 124 78 116 122 L64 122 C56 78 64 40 90 18 Z" />
        <circle cx="90" cy="66" r="13" />
        <path d="M64 96 C48 104 42 118 44 136 L64 124 M116 96 C132 104 138 118 136 136 L116 124" />
        <path d="M76 132 C78 148 84 158 90 168 C96 158 102 148 104 132" />
        <path d="M86 142 C88 150 90 154 90 156" />
      </g>
      <g {...stroke} strokeWidth={2}>
        <path d="M24 70 L34 66 M20 90 L32 90 M150 60 L160 54 M150 84 L162 86" />
        <path d="M30 170 C40 162 52 166 50 176 C48 184 36 182 40 174" />
        <circle cx="156" cy="150" r="3" />
      </g>
    </svg>
  )
}

export function Squiggle({ className = '' }: { className?: string }) {
  return (
    <svg className={`squiggle ${className}`} viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
      <path d="M4 14 C40 4 70 18 106 9 C142 1 170 17 206 9 C238 2 266 14 296 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function Wave({ className = '' }: { className?: string }) {
  return (
    <svg className={`wave ${className}`} viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 34 C120 22 200 40 320 30 C450 20 520 44 660 32 C790 22 860 40 1000 30 C1130 20 1220 42 1340 30 C1390 26 1420 28 1440 30 L1440 60 L0 60 Z"
        fill="currentColor"
      />
    </svg>
  )
}
