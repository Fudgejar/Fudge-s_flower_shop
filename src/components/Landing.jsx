import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingPetals from "./FloatingPetals";
import "../styles/landing.css";

/**
 * Landing
 * The entry screen. Elegant dark stage, glowing call-to-action button
 * with a ripple-on-click effect, dissolving into the Bouquet reveal.
 *
 * Props:
 *  - onOpen: callback fired when the button is clicked to transition views and start music immediately.
 */
function Landing({ onOpen }) {
  const [ripples, setRipples] = useState([]);

  const handleClick = (event) => {
    // User gesture ke sath turant audio aur view switch start karein
    onOpen();

    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const isKeyboardActivation = event.detail === 0;
    const originX = isKeyboardActivation ? rect.width / 2 : event.clientX - rect.left;
    const originY = isKeyboardActivation ? rect.height / 2 : event.clientY - rect.top;
    const ripple = {
      id: Date.now(),
      x: originX - size / 2,
      y: originY - size / 2,
      size,
    };

    setRipples((prev) => [...prev, ripple]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
    }, 700);
  };

  return (
    <motion.section
      className="landing"
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="landing__gradient" aria-hidden="true" />
      <FloatingPetals starCount={55} petalCount={7} />

      <div className="landing__content">
        <motion.p
          className="landing__eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        >
          a bloom, made for you
        </motion.p>

        <motion.h1
          className="landing__title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        >
          Fudge's Flower Shop
        </motion.h1>

        <motion.p
          className="landing__subtitle"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        >
          Someone kept a small garden waiting for you.
        </motion.p>

        <motion.button
          type="button"
          className="landing__cta"
          onClick={handleClick}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
        >
          <span className="landing__cta-label">Open Your Bouquet 🌸</span>

          <AnimatePresence>
            {ripples.map((ripple) => (
              <motion.span
                key={ripple.id}
                className="landing__ripple"
                style={{
                  width: ripple.size,
                  height: ripple.size,
                  left: ripple.x,
                  top: ripple.y,
                }}
                initial={{ opacity: 0.45, scale: 0 }}
                animate={{ opacity: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
              />
            ))}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.section>
  );
}

export default Landing;