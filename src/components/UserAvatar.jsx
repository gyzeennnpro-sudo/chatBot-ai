export default function UserAvatar({ size = 40, className = '' }) {
  return (
    <div
      className={`kane-avatar ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        flexShrink: 0,
        background: 'linear-gradient(145deg, #dfe6f6 0%, #c6d3ec 100%)',
        border: '2px solid rgba(255, 255, 255, 0.9)',
        boxShadow: '0 4px 12px rgba(34, 30, 68, 0.12)',
        display: 'grid',
        placeItems: 'center',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" width={size} height={size}>
        <defs>
          <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2f354d" />
            <stop offset="100%" stopColor="#1b1e2f" />
          </linearGradient>
          <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f4c7a5" />
            <stop offset="100%" stopColor="#e2aa83" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" fill="#d8e2f3" />
        {/* Shoulders & Suit */}
        <path d="M10 64 C10 47, 20 43, 32 43 C44 43, 54 47, 54 64 Z" fill="url(#suitGrad)" />
        {/* Shirt & Tie */}
        <path d="M25 43 L32 56 L39 43 Z" fill="#ffffff" />
        <path d="M30.5 46 L32 56 L33.5 46 Z" fill="#7c5dfa" />
        {/* Neck */}
        <rect x="27" y="36" width="10" height="9" rx="4" fill="#dfaa85" />
        {/* Head */}
        <ellipse cx="32" cy="27" rx="11.5" ry="13" fill="url(#skinGrad)" />
        {/* Hair */}
        <path
          d="M20 25 C19.5 14, 27 10, 34 11 C41 11.5, 44.5 17, 43.5 25 C42 20, 38 18, 32 18.5 C26 19, 22 21, 20 25 Z"
          fill="#262335"
        />
        {/* Subtle smile & eyes */}
        <circle cx="27.5" cy="27" r="1.4" fill="#231f33" />
        <circle cx="36.5" cy="27" r="1.4" fill="#231f33" />
        <path
          d="M28.5 32.5 Q32 35 35.5 32.5"
          stroke="#9d644b"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
