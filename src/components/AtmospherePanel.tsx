import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface AtmospherePanelProps {
  tone?: "blush" | "wine" | "gold" | "cream";
  className?: string;
  label?: string;
  children?: ReactNode;
}

const tones: Record<string, { from: string; via: string; to: string; blob: string; blob2: string }> = {
  blush: { from: "#f3ddd8", via: "#e7b6bb", to: "#cf8a94", blob: "#fdf6f2", blob2: "#96324f" },
  wine: { from: "#7a3244", via: "#4a1a28", to: "#150b0e", blob: "#c9748c", blob2: "#c9a15a" },
  gold: { from: "#efdcb8", via: "#dcb975", to: "#a97b3a", blob: "#fdf6f2", blob2: "#96324f" },
  cream: { from: "#fdf6f2", via: "#f0d6d2", to: "#dba6ab", blob: "#e7b9c2", blob2: "#c9a15a" },
};

/**
 * Stand-in for lifestyle/product photography: a layered, gently animated
 * gradient mesh in the site's palette, rather than a static flat gradient.
 * Swap the inner content for a real <img> when photography is available.
 */
export default function AtmospherePanel({ tone = "blush", className = "", label, children }: AtmospherePanelProps) {
  const t = tones[tone];
  return (
    <div
      className={`relative isolate overflow-hidden ${className}`}
      style={{ background: `linear-gradient(150deg, ${t.from}, ${t.via} 55%, ${t.to})` }}
      role="img"
      aria-label={label}
    >
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full"
        initial={{ opacity: 0.5 }}
        animate={{ rotate: [0, 6, -4, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M60 120 C130 40 300 30 350 130 C400 230 330 340 220 360 C110 380 -10 320 20 220 C35 175 20 155 60 120 Z"
          fill={t.blob}
          opacity="0.32"
        />
      </motion.svg>
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full"
        animate={{ rotate: [0, -8, 5, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <circle cx="300" cy="90" r="90" fill={t.blob2} opacity="0.18" />
      </motion.svg>

      {/* fine diagonal sheen for glassy depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(115deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 35%)" }}
      />

      {children}
    </div>
  );
}
