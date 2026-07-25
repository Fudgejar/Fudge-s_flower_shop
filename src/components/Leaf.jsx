import { motion } from "framer-motion";
import "../styles/leaf.css";

/**
 * Leaf
 * Reusable green leaf used to fill out the bouquet arrangement.
 * Unfolds from the stem with a gentle scale + rotate reveal.
 *
 * Props:
 *  - x, y: position within the bouquet stage, in percent (0-100)
 *  - rotate: resting rotation in degrees
 *  - size: uniform scale multiplier
 *  - flip: mirror the leaf horizontally
 *  - delay: unfold animation delay in seconds
 */
function Leaf({ x = 50, y = 50, rotate = 0, size = 1, flip = false, delay = 0 }) {
  return (
    <motion.div
      className="leaf"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        "--leaf-rotate": `${rotate}deg`,
        "--leaf-scale": size,
        "--leaf-flip": flip ? -1 : 1,
      }}
      initial={{ opacity: 0, scaleX: 0.15, scaleY: 0.5, rotate: rotate - 18 }}
      animate={{ opacity: 1, scaleX: 1, scaleY: 1, rotate }}
      transition={{ duration: 0.9, delay, ease: "easeOut" }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 44 90"
        className="leaf__svg"
        style={{ transform: `scaleX(${flip ? -1 : 1})` }}
      >
        <defs>
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-leaf-light)" />
            <stop offset="100%" stopColor="var(--color-leaf-deep)" />
          </linearGradient>
        </defs>
        <path
          d="M22 88 C4 66 2 34 22 2 C42 34 40 66 22 88 Z"
          fill="url(#leafGrad)"
        />
        <path
          d="M22 84 C22 60 22 30 22 6"
          fill="none"
          stroke="var(--color-leaf-deep)"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M22 30 C16 26 10 24 6 24 M22 30 C28 26 34 24 38 24 M22 50 C15 46 9 45 4 46 M22 50 C29 46 35 45 40 46 M22 68 C17 65 12 64 8 65 M22 68 C27 65 32 64 36 65"
          fill="none"
          stroke="var(--color-leaf-deep)"
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>
    </motion.div>
  );
}

export default Leaf;
