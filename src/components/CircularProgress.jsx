export default function CircularProgress({
  value = 70,
  color = '#8b6df7',
  size = 44,
  strokeWidth = 3.8,
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(148, 146, 176, 0.22)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          data-gsap-ring={offset}
          data-gsap-circumference={circumference}
        />
      </svg>
      <span
        style={{
          position: 'absolute',
          fontSize: '0.68rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
        }}
      >
        {clamped}%
      </span>
    </div>
  );
}
