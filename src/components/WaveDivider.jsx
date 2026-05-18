import { motion } from "framer-motion";

/**
 * Two SVG wave layers sliding horizontally in opposite directions —
 * gives a perpetual "ripple" feel without expensive path morphing.
 */
export default function WaveDivider({ className = "" }) {
  return (
    <div className={`relative h-24 w-full overflow-hidden ${className}`} aria-hidden>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="wave-grad-1" x1="0" x2="1">
            <stop offset="0%" stopColor="#0F4C9F" stopOpacity=".55" />
            <stop offset="100%" stopColor="#22A06B" stopOpacity=".55" />
          </linearGradient>
          <linearGradient id="wave-grad-2" x1="0" x2="1">
            <stop offset="0%" stopColor="#22A06B" stopOpacity=".35" />
            <stop offset="100%" stopColor="#0F4C9F" stopOpacity=".35" />
          </linearGradient>
        </defs>

        {/* Back layer — slides left */}
        <motion.g
          animate={{ x: [0, -720] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        >
          <path
            d="M0,80 C180,40 360,120 540,80 C720,40 900,120 1080,80 C1260,40 1440,120 1620,80 L1620,120 L0,120 Z"
            fill="url(#wave-grad-2)"
          />
          <path
            d="M1440,80 C1620,40 1800,120 1980,80 C2160,40 2340,120 2520,80 C2700,40 2880,120 3060,80 L3060,120 L1440,120 Z"
            fill="url(#wave-grad-2)"
          />
        </motion.g>

        {/* Front layer — slides right */}
        <motion.g
          animate={{ x: [-720, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: "linear" }}
        >
          <path
            d="M0,60 C180,100 360,20 540,60 C720,100 900,20 1080,60 C1260,100 1440,20 1620,60 L1620,120 L0,120 Z"
            fill="url(#wave-grad-1)"
          />
          <path
            d="M1440,60 C1620,100 1800,20 1980,60 C2160,100 2340,20 2520,60 C2700,100 2880,20 3060,60 L3060,120 L1440,120 Z"
            fill="url(#wave-grad-1)"
          />
        </motion.g>
      </svg>
    </div>
  );
}
