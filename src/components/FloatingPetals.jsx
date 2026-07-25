import { useMemo } from "react";
import { motion } from "framer-motion";
import "../styles/floatingPetals.css";

/**
 * FloatingPetals
 * Ambient, decorative background layer: twinkling stars, drifting
 * petals, tiny glowing particles, soft sparkles, and slow-rising
 * hearts. Purely visual — sits behind content with pointer-events
 * disabled.
 *
 * Props:
 *  - starCount: number of twinkling stars to render
 *  - petalCount: number of drifting petals to render
 *  - particleCount: number of tiny glowing particles to render
 *  - sparkleCount: number of soft sparkle bursts to render
 *  - heartCount: number of slow-rising hearts to render
 */
function FloatingPetals({
  starCount = 45,
  petalCount = 8,
  particleCount = 22,
  sparkleCount = 10,
  heartCount = 6,
}) {
  const stars = useMemo(
    () =>
      Array.from({ length: starCount }, (_, i) => ({
        id: `star-${i}`,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 6,
        duration: Math.random() * 3 + 2.5,
      })),
    [starCount]
  );

  const petals = useMemo(
    () =>
      Array.from({ length: petalCount }, (_, i) => ({
        id: `petal-${i}`,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: Math.random() * 8 + 14,
        size: Math.random() * 10 + 14,
        drift: Math.random() * 60 - 30,
      })),
    [petalCount]
  );

  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }, (_, i) => ({
        id: `particle-${i}`,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 3 + 1.5,
        delay: Math.random() * 8,
        duration: Math.random() * 6 + 5,
        drift: Math.random() * 30 - 15,
      })),
    [particleCount]
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: sparkleCount }, (_, i) => ({
        id: `sparkle-${i}`,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 5 + 4,
        delay: Math.random() * 7,
        duration: Math.random() * 2.5 + 2,
      })),
    [sparkleCount]
  );

  const hearts = useMemo(
    () =>
      Array.from({ length: heartCount }, (_, i) => ({
        id: `bg-heart-${i}`,
        left: Math.random() * 100,
        delay: Math.random() * 14,
        duration: Math.random() * 10 + 16,
        size: Math.random() * 10 + 12,
        drift: Math.random() * 40 - 20,
      })),
    [heartCount]
  );

  return (
    <div className="petals-layer" aria-hidden="true">
      {stars.map((star) => (
        <motion.span
          key={star.id}
          className="petals-layer__star"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.15, 1, 0.15] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="petals-layer__particle"
          style={{
            top: `${p.top}%`,
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -18, 0],
            x: [0, p.drift, 0],
            opacity: [0.1, 0.85, 0.1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {sparkles.map((s) => (
        <motion.span
          key={s.id}
          className="petals-layer__sparkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1.1, 0.4], rotate: [0, 90] }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 4 + 2,
            ease: "easeInOut",
          }}
        />
      ))}

      {petals.map((petal) => (
        <motion.span
          key={petal.id}
          className="petals-layer__petal"
          style={{
            left: `${petal.left}%`,
            width: petal.size,
            height: petal.size * 1.2,
          }}
          initial={{ y: "110vh", x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: "-10vh",
            x: [0, petal.drift, 0],
            opacity: [0, 0.8, 0.8, 0],
            rotate: 360,
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {hearts.map((heart) => (
        <motion.span
          key={heart.id}
          className="petals-layer__heart"
          style={{ left: `${heart.left}%`, fontSize: heart.size }}
          initial={{ y: "110vh", x: 0, opacity: 0, scale: 0.7 }}
          animate={{
            y: "-10vh",
            x: [0, heart.drift, 0],
            opacity: [0, 0.7, 0.7, 0],
            scale: 1,
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ❤
        </motion.span>
      ))}
    </div>
  );
}

export default FloatingPetals;
