export default function CourseThumbnail({ flagCode = 'FR', size = 56 }) {
  if (flagCode === 'FR') {
    return (
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        style={{ borderRadius: 14, flexShrink: 0, boxShadow: '0 4px 12px rgba(32, 41, 79, 0.12)' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="skyParis" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9ec8f8" />
            <stop offset="100%" stopColor="#e8f1fb" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="url(#skyParis)" />
        {/* Eiffel silhouette */}
        <path d="M45 58 L48 34 L50 22 L51 22 L53 34 L56 58 Z" fill="#4f5f7a" opacity="0.72" />
        <rect x="47" y="42" width="7" height="2" fill="#9ec8f8" />
        {/* Ground */}
        <rect y="50" width="64" height="14" fill="#687a5b" opacity="0.75" />
        {/* French Flag */}
        <line x1="20" y1="16" x2="20" y2="54" stroke="#2d3448" strokeWidth="2.5" strokeLinecap="round" />
        <g transform="translate(21, 18)">
          <rect width="9" height="19" fill="#1d4ed8" />
          <rect x="9" width="9" height="19" fill="#ffffff" />
          <rect x="18" width="9" height="19" fill="#dc2626" />
        </g>
      </svg>
    );
  }

  if (flagCode === 'ES') {
    return (
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        style={{ borderRadius: 14, flexShrink: 0, boxShadow: '0 4px 12px rgba(32, 41, 79, 0.12)' }}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" fill="#fef3c7" />
        <rect y="0" width="64" height="18" fill="#dc2626" />
        <rect y="18" width="64" height="28" fill="#facc15" />
        <rect y="46" width="64" height="18" fill="#dc2626" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      style={{ borderRadius: 14, flexShrink: 0, boxShadow: '0 4px 12px rgba(32, 41, 79, 0.12)' }}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#dbeafe" />
      <rect x="26" y="0" width="12" height="64" fill="#ef4444" />
      <rect x="0" y="26" width="64" height="12" fill="#ef4444" />
    </svg>
  );
}
