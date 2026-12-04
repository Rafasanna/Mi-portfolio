export function PushPin({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} focusable="false" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pin-body" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#d3a3b0" />
          <stop offset="0.3" stopColor="#f5dfe5" />
          <stop offset="0.55" stopColor="#e9c7d0" />
          <stop offset="1" stopColor="#c48f9e" />
        </linearGradient>
        <linearGradient id="pin-face" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fbeef1" />
          <stop offset="1" stopColor="#ecd0d7" />
        </linearGradient>
        <linearGradient id="pin-needle" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7c7b82" />
          <stop offset="0.35" stopColor="#f4f4f6" />
          <stop offset="0.6" stopColor="#b9b8be" />
          <stop offset="1" stopColor="#6e6d73" />
        </linearGradient>
      </defs>

      {/* needle */}
      <path d="M93 150 L107 150 L101.5 232 Q100 238 98.5 232 Z" fill="url(#pin-needle)" />

      {/* bottom flange */}
      <path d="M36 128 L36 146 A64 18 0 0 0 164 146 L164 128 Z" fill="url(#pin-body)" />
      <ellipse cx="100" cy="128" fill="url(#pin-face)" rx="64" ry="18" />

      {/* body */}
      <path d="M70 50 Q75 90 66 128 A34 9 0 0 0 134 128 Q125 90 130 50 Z" fill="url(#pin-body)" />

      {/* top cap */}
      <path d="M50 34 L50 50 A50 14 0 0 0 150 50 L150 34 Z" fill="url(#pin-body)" />
      <ellipse cx="100" cy="34" fill="url(#pin-face)" rx="50" ry="14" />
      <ellipse cx="84" cy="30" fill="#ffffff" opacity="0.55" rx="20" ry="4" />
    </svg>
  );
}
