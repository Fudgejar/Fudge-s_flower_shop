import { motion } from "framer-motion";
import "../styles/stems.css";

/**
 * Stems
 * Draws the fan of stems from the ribbon's neck point up to every
 * bloom in `points`, animated as if being drawn/growing into place.
 *
 * Props:
 *  - points: array of { x, y } positions (percent) matching the
 *            Flower/Leaf placements they should connect to
 *  - delay: when the first stem starts drawing, in seconds
 */
const NECK = { x: 50, y: 90 };

function Stems({ points = [], delay = 0 }) {
  return (
    <svg viewBox="0 0 100 100" className="stems" preserveAspectRatio="none" aria-hidden="true">
      {points.map((p, i) => {
        const ctrlX = (p.x + NECK.x) / 2;
        const ctrlY = (p.y + NECK.y) / 2 - 5;
        const startY = p.y + 3;

        return (
          <motion.path
            key={i}
            d={`M${p.x},${startY} Q${ctrlX},${ctrlY} ${NECK.x},${NECK.y}`}
            fill="none"
            stroke="var(--color-stem)"
            strokeWidth="0.55"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ duration: 0.8, delay: delay + i * 0.03, ease: "easeOut" }}
          />
        );
      })}
    </svg>
  );
}

export default Stems;