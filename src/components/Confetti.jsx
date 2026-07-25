import { useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import "../styles/confetti.css";

const COLORS = [
  "var(--color-rose)",
  "var(--color-rose-deep)",
  "var(--color-gold)",
  "var(--color-lavender)",
  "var(--flower-daisy-petal)",
  "var(--flower-dahlia-light)",
];

/**
 * Confetti
 * A one-shot, DOM-only (no <canvas>) confetti burst — small rectangles
 * and circles that fall and tumble from the top of the screen. Meant
 * to fire once, e.g. when the whole bouquet finishes blooming.
 *
 * Props:
 *  - run: when true, the burst plays
 *  - pieceCount: how many pieces to render
 *  - onComplete: called once, after the longest piece finishes falling
 */
function Confetti({ run = false, pieceCount = 70, onComplete }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: pieceCount }, (_, i) => {
        const isCircle = Math.random() > 0.55;
        const size = Math.random() * 7 + 6;
        return {
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 0.5,
          duration: Math.random() * 1.8 + 2.6,
          drift: Math.random() * 140 - 70,
          rotateTo: Math.random() * 720 - 360,
          size,
          isCircle,
          color: COLORS[i % COLORS.length],
        };
      }),
    [pieceCount, run]
  );

  useEffect(() => {
    if (!run) return undefined;
    const maxDuration = Math.max(...pieces.map((p) => p.delay + p.duration)) * 1000;
    const timer = window.setTimeout(() => onComplete?.(), maxDuration + 150);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);

  if (!run) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className={`confetti-piece ${p.isCircle ? "is-circle" : "is-rect"}`}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.isCircle ? p.size : p.size * 1.5,
            background: p.color,
          }}
          initial={{ y: "-8vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: "108vh",
            x: [0, p.drift * 0.5, p.drift],
            rotate: p.rotateTo,
            opacity: [0, 1, 1, 0.9, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.33, 0, 0.67, 1],
          }}
        />
      ))}
    </div>
  );
}

export default Confetti;
