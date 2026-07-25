import { useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import "../styles/burstEffects.css";

/**
 * BurstEffects
 * A one-shot celebration layer: extra petals and floating hearts that
 * rise and drift away. Meant to fire once when the "Forever" button
 * is pressed, layered on top of the ambient FloatingPetals.
 *
 * Props:
 *  - run: when true, the burst plays
 *  - onComplete: called once, after the longest piece finishes
 */
function BurstEffects({ run = false, onComplete }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: `burst-heart-${i}`,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        duration: Math.random() * 2.5 + 3.5,
        size: Math.random() * 14 + 14,
        drift: Math.random() * 50 - 25,
      })),
    [run]
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: `burst-petal-${i}`,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: Math.random() * 3 + 3,
        size: Math.random() * 10 + 12,
        drift: Math.random() * 80 - 40,
      })),
    [run]
  );

  useEffect(() => {
    if (!run) return undefined;
    const all = [...hearts, ...petals];
    const maxDuration = Math.max(...all.map((p) => p.delay + p.duration)) * 1000;
    const timer = window.setTimeout(() => onComplete?.(), maxDuration + 150);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);

  if (!run) return null;

  return (
    <div className="burst-layer" aria-hidden="true">
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="burst-layer__petal"
          style={{ left: `${p.left}%`, width: p.size, height: p.size * 1.2 }}
          initial={{ y: "10vh", x: 0, opacity: 0, rotate: 0, scale: 0.6 }}
          animate={{
            y: "-90vh",
            x: [0, p.drift, p.drift * 1.4],
            opacity: [0, 0.9, 0.9, 0],
            rotate: 360,
            scale: 1,
          }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeOut" }}
        />
      ))}

      {hearts.map((h) => (
        <motion.span
          key={h.id}
          className="burst-layer__heart"
          style={{ left: `${h.left}%`, fontSize: h.size }}
          initial={{ y: "20vh", x: 0, opacity: 0, scale: 0.4 }}
          animate={{
            y: "-95vh",
            x: [0, h.drift, h.drift * 0.6],
            opacity: [0, 1, 1, 0],
            scale: [0.4, 1, 1],
          }}
          transition={{ duration: h.duration, delay: h.delay, ease: "easeOut" }}
        >
          ❤
        </motion.span>
      ))}
    </div>
  );
}

export default BurstEffects;
