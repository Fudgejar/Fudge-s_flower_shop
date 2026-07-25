import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingPetals from "./FloatingPetals";
import BouquetWrap from "./BouquetWrap";
import Stems from "./Stems";
import Leaf from "./Leaf";
import Flower from "./Flower";
import FlowerCard from "./FlowerCard";
import MusicPlayer from "./MusicPlayer";
import Typewriter from "./Typewriter";
import Message from "./Message";
import Confetti from "./Confetti";
import BurstEffects from "./BurstEffects";
import ForeverButton from "./ForeverButton";
import MESSAGES, { BABYS_BREATH_MESSAGES } from "../data/messages";
import "../styles/bouquet.css";

/* -------------------------------------------------------------------- */
/* Static arrangement layout — positions are percentages of the stage.  */
/* -------------------------------------------------------------------- */

const FLOWERS = [
  { variant: "rose", x: 32, y: 24, rotate: -8, size: 1.18 },
  { variant: "rose", x: 64, y: 19, rotate: 6, size: 1.12 },
  { variant: "tulip", x: 45, y: 13, rotate: -3, size: 1.95 },
  { variant: "tulip", x: 59, y: 30, rotate: 10, size: 1.12 },
  { variant: "orchid", x: 50, y: 16, rotate: 0, size: 1.25 },
  { variant: "dahlia", x: 35, y: 13, rotate: -12, size: 2.25 },
  { variant: "daisy", x: 58, y: 32, rotate: 14, size: 0.95 },
  { variant: "daisy", x: 38, y: 28, rotate: -10, size: 0.95 },
  { variant: "daffodil", x: 20, y: 17, rotate: -16, size: 1.01 },
  { variant: "daffodil", x: 56, y: 23, rotate: 16, size: 1.01 },
  { variant: "rose", x: 43, y: 26, rotate: -4, size: 1.15 },
];

/* -------------------------------------------------------------------- */
/* LEAVES: Updated positions to tuck them safely inside the bouquet wrap */
/* -------------------------------------------------------------------- */
const LEAVES = [
  { x: 27, y: 38, rotate: -25, size: 0.95, flip: true },  /* Left outer leaf: pulled inward */
  { x: 54, y: 38, rotate: 25, size: 0.95, flip: false },  /* Right outer leaf: pulled inward */
  { x: 30, y: 34, rotate: -15, size: 0.85, flip: true },
  { x: 70, y: 34, rotate: 15, size: 0.85, flip: false },
  { x: 50, y: 42, rotate: 0, size: 0.9, flip: false },     /* Center leaf: moved higher than wrap bottom */
  { x: 38, y: 44, rotate: -8, size: 0.8, flip: true },
  { x: 54, y: 44, rotate: 8, size: 0.8, flip: false },
  { x: 50, y: 30, rotate: -4, size: 0.75, flip: true },
];

const BABYS_BREATH = [
  { x: 30, y: 30, size: 0.55 }, // Index 0
  { x: 38, y: 21, size: 0.55 }, // Index 1
  { x: 50, y: 30, size: 0.5 },  // Index 2
  { x: 46, y: 21, size: 0.5 },  // Index 3
  { x: 62, y: 40, size: 0.55 }, // Index 4
  { x: 26, y: 21, size: 0.55 }, // Index 5

  { x: 20, y: 28, size: 0.45 }, // Index 6: Far Left Gap
  { x: 66, y: 30, size: 0.45 }, // Index 7: Far Right Gap
  { x: 36, y: 42, size: 0.45 }, // Index 8: Lower Center Gap
];

/* -------------------------------------------------------------------- */
/* Timing — the whole reveal is choreographed by these offsets.         */
/* -------------------------------------------------------------------- */

const WRAP_DELAY = 0.1;
const STEMS_DELAY = 0.35;
const LEAVES_START = 0.5;
const LEAVES_STAGGER = 0.09;
const BABYS_BREATH_START = 0.7;
const BABYS_BREATH_STAGGER = 0.08;
const FLOWERS_START = 1.15;
const FLOWERS_STAGGER = 0.14;
const FLOWER_BLOOM_DURATION = 0.9;
const SWAY_DELAY =
  FLOWERS_START + FLOWERS.length * FLOWERS_STAGGER + 1.1;

// Every bloom is finished by this point — the cue for the confetti drop.
const ALL_BLOOMED_DELAY_MS =
  (FLOWERS_START + (FLOWERS.length - 1) * FLOWERS_STAGGER + FLOWER_BLOOM_DURATION + 0.35) * 1000;

const SECOND_MESSAGE = "And every day since, I keep finding new ones — this bouquet just made ten of them easier to count.";

/**
 * Bouquet
 * The reveal screen: a premium, hand-arranged bouquet built entirely
 * from SVG components. Grows from the wrapped base, blooms flower by
 * flower, then settles into a slow, continuous sway. Every flower is
 * clickable and opens a floating glassmorphism note anchored beside it.
 *
 * Props:
 *  - onBack: optional callback to return to the Landing screen.
 */
function Bouquet({ onBack }) {
  const [activeFlower, setActiveFlower] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [typewriterDone, setTypewriterDone] = useState(false);
  const [foreverTriggered, setForeverTriggered] = useState(false);
  const [showBurst, setShowBurst] = useState(false);
  const [bouquetGlowing, setBouquetGlowing] = useState(false);

  // Once every flower has finished blooming, celebrate with confetti.
  useEffect(() => {
    const timer = window.setTimeout(() => setShowConfetti(true), ALL_BLOOMED_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const handleForever = () => {
    setForeverTriggered(true);
    setShowBurst(true);
    setBouquetGlowing(true);
    window.setTimeout(() => setBouquetGlowing(false), 3200);
  };

  return (
    <motion.section
      className="bouquet"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <FloatingPetals starCount={30} petalCount={5} particleCount={22} sparkleCount={10} heartCount={6} />

      <Confetti run={showConfetti} onComplete={() => setShowConfetti(false)} />
      <BurstEffects run={showBurst} onComplete={() => setShowBurst(false)} />

      <MusicPlayer />

      <div className="bouquet__content">
        <p className="bouquet__eyebrow">your bouquet</p>
        <h1 className="bouquet__title">In full bloom</h1>
        <p className="bouquet__note">Tap a flower to read its note.</p>

        <div className="bouquet-stage">
          <motion.div
            className={`bouquet-arrangement ${bouquetGlowing ? "bouquet-arrangement--glow" : ""}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div
              className="bouquet-sway"
              style={{ "--sway-delay": `${SWAY_DELAY}s` }}
            >
              <Stems points={FLOWERS} delay={STEMS_DELAY} />

              {LEAVES.map((leaf, i) => (
                <Leaf
                  key={i}
                  {...leaf}
                  delay={LEAVES_START + i * LEAVES_STAGGER}
                />
              ))}

              {/* --- Interactive Baby's Breath Layer --- */}
              {BABYS_BREATH.map((b, i) => (
                <Flower
                  key={`bb-${i}`}
                  variant="babysbreath"
                  x={b.x}
                  y={b.y}
                  size={b.size}
                  index={`bb-${i}`}
                  label={`Baby's Breath ${i + 1}`}
                  interactive={true}
                  delay={BABYS_BREATH_START + i * BABYS_BREATH_STAGGER}
                  onOpen={(data) => {
                    setActiveFlower({
                      ...data,
                      isBabysBreath: true,
                      bbIndex: i,
                    });
                  }}
                />
              ))}

              {/* --- Interactive Flowers Layer --- */}
              {FLOWERS.map((flower, i) => (
                <Flower
                  key={i}
                  {...flower}
                  index={i}
                  label={`Flower ${i + 1}`}
                  delay={FLOWERS_START + i * FLOWERS_STAGGER}
                  onOpen={setActiveFlower}
                />
              ))}

              <BouquetWrap delay={WRAP_DELAY} />
            </div>
          </motion.div>
        </div>

        <div className="bouquet-message">
          <Typewriter
            text="Every flower represents a reason I'm grateful for you."
            startDelay={ALL_BLOOMED_DELAY_MS}
            onComplete={() => setTypewriterDone(true)}
          />

          <AnimatePresence>
            {typewriterDone && <Message key="second-message" text={SECOND_MESSAGE} />}
          </AnimatePresence>
        </div>

        <ForeverButton onForever={handleForever} triggered={foreverTriggered} />

        {onBack && (
          <button type="button" className="bouquet__back" onClick={onBack}>
            ← back to the garden gate
          </button>
        )}
      </div>

      <AnimatePresence>
        {activeFlower && (
          <FlowerCard
            key={activeFlower.index}
            eyebrow={
              activeFlower.isBabysBreath
                ? BABYS_BREATH_MESSAGES?.[activeFlower.bbIndex]?.eyebrow ?? "Baby's Breath"
                : MESSAGES[activeFlower.index]?.eyebrow ?? activeFlower.label
            }
            message={
              activeFlower.isBabysBreath
                ? BABYS_BREATH_MESSAGES?.[activeFlower.bbIndex]?.text ?? "A little detail of my love."
                : MESSAGES[activeFlower.index]?.text ?? `${activeFlower.label}'s note will bloom here.`
            }
            anchorRect={activeFlower.rect}
            onClose={() => setActiveFlower(null)}
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}

export default Bouquet;