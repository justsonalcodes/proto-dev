type KribHeroIllustrationProps = {
  className?: string;
};

/** Stylized hero scene: homeowner welcoming a Helper at the door. */
export function KribHeroIllustration({ className }: KribHeroIllustrationProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 640"
      preserveAspectRatio="xMinYMid slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="hero-sky" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3a0d0d" />
          <stop offset="45%" stopColor="#8b1f1f" />
          <stop offset="100%" stopColor="#c9913a" />
        </linearGradient>
        <linearGradient id="hero-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e8b86d" />
          <stop offset="100%" stopColor="#c9913a" />
        </linearGradient>
        <radialGradient id="hero-lantern-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe4a8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#e8b86d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-interior" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fdf6ef" />
          <stop offset="100%" stopColor="#f5e6d8" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="1440" height="640" fill="url(#hero-sky)" />

      {/* Exterior wall */}
      <rect x="520" y="0" width="920" height="640" fill="url(#hero-wall)" />

      {/* Doorway interior */}
      <rect x="700" y="80" width="280" height="560" fill="url(#hero-interior)" />
      <rect x="700" y="80" width="12" height="560" fill="#8b6914" />
      <rect x="968" y="80" width="12" height="560" fill="#8b6914" />
      <rect x="700" y="80" width="280" height="12" fill="#8b6914" />

      {/* Interior details */}
      <rect x="760" y="140" width="80" height="60" rx="4" fill="#d4c4b0" />
      <rect x="770" y="150" width="60" height="40" rx="2" fill="#b8a898" />
      <ellipse cx="820" cy="480" rx="35" ry="50" fill="#4a7c59" />
      <ellipse cx="800" cy="500" rx="25" ry="35" fill="#3d6b4a" />

      {/* Lantern glow */}
      <circle cx="640" cy="200" r="90" fill="url(#hero-lantern-glow)" />
      <rect x="620" y="170" width="40" height="55" rx="4" fill="#2a2a2a" />
      <rect x="628" y="178" width="24" height="32" rx="2" fill="#ffe4a8" opacity="0.85" />
      <rect x="634" y="240" width="12" height="8" fill="#2a2a2a" />

      {/* Ivy planter */}
      <rect x="1050" y="420" width="120" height="40" rx="4" fill="#8b6914" />
      <ellipse cx="1080" cy="400" rx="50" ry="35" fill="#4a7c59" />
      <ellipse cx="1120" cy="390" rx="40" ry="30" fill="#3d6b4a" />
      <ellipse cx="1140" cy="410" rx="35" ry="25" fill="#4a7c59" />

      {/* Homeowner (left, smiling) */}
      <ellipse cx="780" cy="310" rx="42" ry="48" fill="#e8c4a0" />
      <path
        d="M748 295 Q760 275 785 280 Q810 275 822 295"
        fill="#4a3728"
      />
      <ellipse cx="768" cy="305" rx="4" ry="5" fill="#3a2a1a" />
      <ellipse cx="792" cy="305" rx="4" ry="5" fill="#3a2a1a" />
      <path
        d="M762 325 Q780 340 798 325"
        stroke="#8b5a3c"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M738 360 L738 520 L822 520 L822 360 Q780 340 738 360"
        fill="#fdf6ef"
      />
      <path d="M738 400 L822 400" stroke="#e8ddd0" strokeWidth="1" />

      {/* Helper (right, polo shirt) */}
      <ellipse cx="920" cy="300" rx="40" ry="46" fill="#d4b896" />
      <path d="M890 288 Q905 270 925 275 Q945 270 955 288" fill="#2a2a2a" />
      <path
        d="M880 350 L880 520 L960 520 L960 350 Q920 330 880 350"
        fill="#9ca3af"
      />
      <path
        d="M880 350 L960 350 L960 370 L880 370 Z"
        fill="#8b1f1f"
      />
      <path
        d="M880 370 L890 370 L890 520 L880 520 Z"
        fill="#8b1f1f"
      />
      <path
        d="M950 370 L960 370 L960 520 L950 520 Z"
        fill="#8b1f1f"
      />

      {/* Handshake */}
      <ellipse cx="850" cy="370" rx="28" ry="18" fill="#e8c4a0" />
      <ellipse cx="870" cy="372" rx="26" ry="17" fill="#d4b896" />
      <path
        d="M830 365 Q850 355 870 365 Q890 375 900 370"
        stroke="#c9a882"
        strokeWidth="2"
        fill="none"
      />

      {/* Ground shadow */}
      <ellipse cx="850" cy="530" rx="120" ry="12" fill="#000" opacity="0.12" />
    </svg>
  );
}
