export function Logo({ size = 32 }: { size?: number }) {
  const s = size
  return (
    <svg width={s * 4.5} height={s} viewBox="0 0 180 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shield */}
      <path
        d="M8 6 L20 2 L32 6 L32 22 Q20 30 8 22 Z"
        stroke="#00ff41"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      />
      {/* Lock inside shield */}
      <rect x="16" y="14" width="8" height="6" rx="1" stroke="#00ff41" strokeWidth="1.5" fill="none" />
      <path d="M16 14 V11 A4 4 0 0 1 24 11 V14" stroke="#00ff41" strokeWidth="1.5" fill="none" />
      {/* Scan line */}
      <line x1="11" y1="18" x2="14" y2="18" stroke="#00d4ff" strokeWidth="1" opacity="0.8" />
      <line x1="11" y1="21" x2="14" y2="21" stroke="#00d4ff" strokeWidth="1" opacity="0.5" />

      {/* Divider */}
      <line x1="40" y1="8" x2="40" y2="32" stroke="#00ff41" strokeWidth="1" opacity="0.3" />

      {/* Text: CYBER */}
      <text x="50" y="22" fontFamily="monospace" fontSize="14" fontWeight="bold" fill="#00ff41" letterSpacing="4">
        CYBER
      </text>
      {/* Text: BRIEF */}
      <text x="50" y="36" fontFamily="monospace" fontSize="14" fontWeight="bold" fill="#00d4ff" letterSpacing="6" opacity="0.9">
        BRIEF
      </text>

      {/* Glow dot */}
      <circle cx="172" cy="6" r="2" fill="#00ff41" opacity="0.6">
        <animate attributeName="opacity" values="0.6;0.2;0.6" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
