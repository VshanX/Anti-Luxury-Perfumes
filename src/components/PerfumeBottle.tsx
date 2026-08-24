import { useId } from "react";

interface PerfumeBottleProps {
  glass?: string;
  glassDeep?: string;
  liquid?: string;
  cap?: "crystal" | "gold" | "dome";
  label?: string;
  sublabel?: string;
  className?: string;
}

/**
 * Hand-drawn signature bottle illustration. Every product across the site
 * shares this silhouette but is recolored per scent, so the catalog reads
 * as one consistent "hand" rather than stock photography.
 */
export default function PerfumeBottle({
  glass = "#e7b9c2",
  glassDeep = "#c9748a",
  liquid = "#d98ea0",
  cap = "crystal",
  label,
  sublabel,
  className = "",
}: PerfumeBottleProps) {
  const instanceId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gid = `${instanceId}-${glass}-${cap}`.replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg
      viewBox="0 0 200 320"
      className={className}
      role="img"
      aria-label={label ? `${label} perfume bottle` : "Perfume bottle illustration"}
    >
      <defs>
        <linearGradient id={`glass-${gid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={glass} stopOpacity="0.95" />
          <stop offset="55%" stopColor={glass} stopOpacity="0.8" />
          <stop offset="100%" stopColor={glassDeep} stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={`shine-${gid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`liquid-${gid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={liquid} stopOpacity="0.35" />
          <stop offset="100%" stopColor={liquid} stopOpacity="0.62" />
        </linearGradient>
        <radialGradient id={`shadow-${gid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#150b0e" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#150b0e" stopOpacity="0" />
        </radialGradient>
        <filter id={`dropshadow-${gid}`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#2c0e16" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* ground shadow */}
      <ellipse cx="100" cy="300" rx="55" ry="10" fill={`url(#shadow-${gid})`} />

      <g filter={`url(#dropshadow-${gid})`}>
        {/* bottle body */}
        <rect
          x="40"
          y="120"
          width="120"
          height="160"
          rx="14"
          fill={`url(#glass-${gid})`}
          stroke={glassDeep}
          strokeWidth="2"
        />
        {/* liquid fill with gentle shimmer */}
        <rect x="40" y="190" width="120" height="90" rx="14" fill={`url(#liquid-${gid})`}>
          <animate attributeName="opacity" values="0.85;1;0.85" dur="4s" repeatCount="indefinite" />
        </rect>
        <path d={`M40 191 q30 -5 60 0 t60 0`} stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.5" fill="none" />

      {/* label plate */}
      <rect x="58" y="165" width="84" height="58" rx="3" fill="#fbf4ee" opacity="0.94" />
      <line x1="70" y1="188" x2="130" y2="188" stroke={glassDeep} strokeWidth="1" opacity="0.6" />
      {label && (
        <text
          x="100"
          y="184"
          textAnchor="middle"
          fontSize="12"
          fontFamily="Playfair Display, serif"
          fill="#3f1622"
          fontWeight="600"
        >
          {label}
        </text>
      )}
      {sublabel && (
        <text
          x="100"
          y="208"
          textAnchor="middle"
          fontSize="7"
          letterSpacing="1.5"
          fontFamily="Poppins, sans-serif"
          fill="#6f5a5e"
        >
          {sublabel}
        </text>
      )}

      {/* neck */}
      <rect x="82" y="90" width="36" height="34" rx="4" fill={`url(#glass-${gid})`} stroke={glassDeep} strokeWidth="2" />

      {/* cap variants */}
      {cap === "crystal" && (
        <>
          <path d="M70 55 L130 55 L118 92 L82 92 Z" fill="#f3e9de" stroke="#c9a15a" strokeWidth="2" />
          <path d="M100 30 L118 55 L82 55 Z" fill="#faf3ea" stroke="#c9a15a" strokeWidth="2" />
          <rect x="88" y="82" width="24" height="10" rx="2" fill="#c9a15a" />
        </>
      )}
      {cap === "gold" && (
        <>
          <rect x="72" y="62" width="56" height="30" rx="6" fill="#c9a15a" />
          <rect x="72" y="62" width="56" height="8" rx="4" fill="#dcb975" />
        </>
      )}
      {cap === "dome" && (
        <>
          <path d="M72 92 Q72 50 100 50 Q128 50 128 92 Z" fill="#f3e9de" stroke="#c9a15a" strokeWidth="2" />
          <rect x="88" y="82" width="24" height="10" rx="2" fill="#c9a15a" />
        </>
      )}

      {/* shine */}
      <rect x="48" y="128" width="18" height="140" rx="9" fill={`url(#shine-${gid})`} />

      {/* cap sparkle */}
      <g fill="#ffffff">
        <circle cx="112" cy="42" r="1.6">
          <animate attributeName="opacity" values="0;1;0" dur="2.6s" repeatCount="indefinite" begin="0.2s" />
        </circle>
        <circle cx="120" cy="66" r="1.2">
          <animate attributeName="opacity" values="0;1;0" dur="2.6s" repeatCount="indefinite" begin="1.4s" />
        </circle>
      </g>
      </g>
    </svg>
  );
}
