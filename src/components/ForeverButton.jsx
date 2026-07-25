import { motion } from "framer-motion";
import "../styles/foreverButton.css";

/**
 * ForeverButton
 * A softly pulsing, glowing call-to-action. Meant to be the final
 * beat of the bouquet scene — clicking it releases extra petals,
 * floating hearts, and a glow around the arrangement (handled by
 * the parent via `onForever`).
 *
 * Props:
 *  - onForever: click handler
 *  - triggered: whether the "Forever" moment has already been set off
 *               (used to swap the label to a soft confirmation state)
 */
function ForeverButton({ onForever, triggered = false }) {
  return (
    <motion.button
      type="button"
      className={`forever-button ${triggered ? "is-triggered" : ""}`}
      onClick={onForever}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      aria-live="polite"
    >
      <span className="forever-button__glow" aria-hidden="true" />
      <span className="forever-button__label">
        {triggered ? "Always & Forever ❤️" : "Forever ❤️"}
      </span>
    </motion.button>
  );
}

export default ForeverButton;
