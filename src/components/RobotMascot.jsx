export default function RobotMascot() {
  return (
    <svg
      className="goal-robot-float"
      viewBox="0 0 110 120"
      width="86"
      height="94"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="robotBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#e5eaf5" />
          <stop offset="100%" stopColor="#c5d0e6" />
        </linearGradient>
        <linearGradient id="visorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1d2538" />
          <stop offset="100%" stopColor="#0d111d" />
        </linearGradient>
        <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8ff8ff" />
          <stop offset="60%" stopColor="#35c8ff" />
          <stop offset="100%" stopColor="#0284c7" />
        </radialGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="55" cy="113" rx="26" ry="4.5" fill="rgba(74, 70, 120, 0.14)" />

      {/* Antenna */}
      <line x1="55" y1="12" x2="55" y2="21" stroke="#9eaac4" strokeWidth="3" strokeLinecap="round" />
      <circle cx="55" cy="10" r="4" fill="#8b6df7" />

      {/* Side ear pods */}
      <rect x="20" y="34" width="8" height="18" rx="4" fill="#cbd5e8" />
      <rect x="82" y="34" width="8" height="18" rx="4" fill="#cbd5e8" />

      {/* Head */}
      <rect x="25" y="20" width="60" height="44" rx="20" fill="url(#robotBody)" stroke="#dce4f4" strokeWidth="1.5" />
      {/* Visor */}
      <rect x="33" y="29" width="44" height="25" rx="12" fill="url(#visorGrad)" />
      {/* Glowing eyes */}
      <circle cx="45" cy="41.5" r="5.5" fill="url(#eyeGlow)" />
      <circle cx="65" cy="41.5" r="5.5" fill="url(#eyeGlow)" />
      <circle cx="43.5" cy="39.5" r="1.8" fill="#ffffff" />
      <circle cx="63.5" cy="39.5" r="1.8" fill="#ffffff" />

      {/* Left arm waving / thumbs up */}
      <path
        d="M32 70 C21 67, 17 59, 19 52"
        stroke="url(#robotBody)"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="19" cy="50" r="5" fill="#d5deef" />
      {/* Right arm */}
      <path
        d="M78 70 C88 73, 91 81, 87 88"
        stroke="url(#robotBody)"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="87" cy="89" r="4.8" fill="#d5deef" />

      {/* Torso */}
      <rect x="34" y="64" width="42" height="32" rx="14" fill="url(#robotBody)" stroke="#dce4f4" strokeWidth="1.5" />
      {/* Chest screen */}
      <rect x="44" y="72" width="22" height="14" rx="6" fill="#171d2e" />
      <circle cx="55" cy="79" r="3.5" fill="#38bdf8" />

      {/* Legs */}
      <rect x="41" y="94" width="10" height="15" rx="5" fill="#cfd8ea" />
      <rect x="59" y="94" width="10" height="15" rx="5" fill="#cfd8ea" />
    </svg>
  );
}
