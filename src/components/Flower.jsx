import { useId } from "react";
import { motion } from "framer-motion";
import "../styles/flower.css";

const BLOOM_EASE = [0.34, 1.56, 0.64, 1];

/* -------------------------------------------------------------------- */
/* Shared petal primitives — every bloom below is composed from these,  */
/* so no flower shape is ever hand-duplicated point-by-point.           */
/* -------------------------------------------------------------------- */

function petalPath(cx, cy, length, baseWidth, curve) {
  const tipY = cy - length;
  const bowY = cy - length * curve;
  return `M ${cx} ${cy} Q ${cx - baseWidth} ${bowY} ${cx} ${tipY} Q ${cx + baseWidth} ${bowY} ${cx} ${cy} Z`;
}

function Petal({ cx, cy, length, baseWidth, curve = 0.55, angle = 0, fill, opacity = 1 }) {
  return (
    <path
      d={petalPath(cx, cy, length, baseWidth, curve)}
      fill={fill}
      opacity={opacity}
      transform={`rotate(${angle} ${cx} ${cy})`}
    />
  );
}

function PetalRing({
  cx,
  cy,
  count,
  length,
  baseWidth,
  curve = 0.55,
  angleOffset = 0,
  spread = 360,
  fill,
  opacity = 1,
}) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Petal
          key={i}
          cx={cx}
          cy={cy}
          length={length}
          baseWidth={baseWidth}
          curve={curve}
          angle={(spread / count) * i + angleOffset}
          fill={fill}
          opacity={opacity}
        />
      ))}
    </>
  );
}

/* -------------------------------------------------------------------- */
/* Bloom variants                                                       */
/* -------------------------------------------------------------------- */

function RoseBloom({ g }) {
  return (
    <g>
      <PetalRing cx={32} cy={48} count={6} length={19} baseWidth={10} curve={0.62} angleOffset={0} fill={g.light} opacity={0.95} />
      <PetalRing cx={32} cy={45} count={6} length={15} baseWidth={8} curve={0.55} angleOffset={30} fill={g.mid} />
      <PetalRing cx={32} cy={42} count={5} length={10.5} baseWidth={6} curve={0.5} angleOffset={12} fill={g.deep} />
      <ellipse cx={32} cy={39} rx={3} ry={4} fill={g.deep} opacity={0.9} />
    </g>
  );
}

function TulipBloom({ g }) {
  const angles = [-30, -14, 0, 14, 30];
  return (
    <g>
      {angles.map((a, i) => (
        <Petal
          key={a}
          cx={32}
          cy={50}
          length={i === 2 ? 30 : 27}
          baseWidth={8.5}
          curve={0.4}
          angle={a}
          fill={i % 2 === 0 ? g.mid : g.light}
          opacity={0.97}
        />
      ))}
      <Petal cx={32} cy={50} length={20} baseWidth={5} curve={0.35} angle={0} fill={g.deep} opacity={0.5} />
    </g>
  );
}

function OrchidBloom({ g }) {
  const petalAngles = [18, 90, 162, 234, 306];
  return (
    <g>
      {petalAngles.map((a) => (
        <Petal key={a} cx={32} cy={46} length={17} baseWidth={9} curve={0.6} angle={a} fill={g.light} opacity={0.95} />
      ))}
      <Petal cx={32} cy={46} length={13} baseWidth={7.5} curve={0.55} angle={90} fill={g.mid} opacity={0.98} />
      <circle cx={32} cy={40} r={2.6} fill={g.throat} />
      <circle cx={30.5} cy={38.5} r={0.7} fill={g.deep} opacity={0.7} />
      <circle cx={33.5} cy={38.5} r={0.7} fill={g.deep} opacity={0.7} />
    </g>
  );
}

function DahliaBloom({ g }) {
  return (
    <g>
      <PetalRing cx={32} cy={49} count={14} length={19} baseWidth={4} curve={0.28} fill={g.light} opacity={0.95} />
      <PetalRing cx={32} cy={46} count={10} length={13} baseWidth={3.2} curve={0.26} angleOffset={18} fill={g.mid} />
      <circle cx={32} cy={44} r={2.4} fill={g.deep} />
    </g>
  );
}

function DaisyBloom({ g }) {
  const dots = [
    [30, 42], [34, 42], [32, 44.5], [29.5, 45], [34.5, 45],
  ];
  return (
    <g>
      <PetalRing cx={32} cy={48} count={13} length={18} baseWidth={2.8} curve={0.3} fill={g.light} opacity={0.98} />
      <circle cx={32} cy={44} r={4.2} fill={g.center} />
      {dots.map(([dx, dy], i) => (
        <circle key={i} cx={dx} cy={dy} r={0.55} fill={g.centerDeep} opacity={0.6} />
      ))}
    </g>
  );
}

function DaffodilBloom({ g }) {
  return (
    <g>
      <PetalRing cx={32} cy={47} count={6} length={16} baseWidth={7} curve={0.55} fill={g.light} opacity={0.95} />
      <path
        d="M26 45 C25 40 27 34 27 31 A5 3 0 0 0 37 31 C37 34 39 40 38 45 Z"
        fill={g.mid}
      />
      <ellipse cx={32} cy={31} rx={5} ry={2.2} fill={g.deep} opacity={0.85} />
    </g>
  );
}

function BabysBreathCluster({ g }) {
  const dots = [
    [32, 46, 2.6], [26, 42, 2.1], [38, 42, 2.1],
    [22, 48, 1.8], [42, 48, 1.8], [32, 36, 2.2],
    [28, 32, 1.6], [36, 32, 1.6],
  ];
  return (
    <g>
      {dots.map(([dx, dy, r], i) => (
        <g key={i}>
          <line x1={32} y1={54} x2={dx} y2={dy} stroke="var(--color-stem)" strokeWidth={0.5} opacity={0.6} />
          <circle cx={dx} cy={dy} r={r} fill={g.light} opacity={0.95} />
        </g>
      ))}
    </g>
  );
}

const BLOOMS = {
  rose: RoseBloom,
  tulip: TulipBloom,
  orchid: OrchidBloom,
  dahlia: DahliaBloom,
  daisy: DaisyBloom,
  daffodil: DaffodilBloom,
  babysbreath: BabysBreathCluster,
};

const PALETTES = {
  rose: { light: "var(--flower-rose-light)", mid: "var(--flower-rose)", deep: "var(--flower-rose-deep)" },
  tulip: { light: "var(--flower-tulip-light)", mid: "var(--flower-tulip)", deep: "var(--flower-tulip-deep)" },
  orchid: { light: "var(--flower-orchid-light)", mid: "var(--flower-orchid)", deep: "var(--flower-orchid-deep)", throat: "var(--flower-orchid-throat)" },
  dahlia: { light: "var(--flower-dahlia-light)", mid: "var(--flower-dahlia)", deep: "var(--flower-dahlia-deep)" },
  daisy: { light: "var(--flower-daisy-petal)", mid: "var(--flower-daisy-shade)", center: "var(--flower-daisy-center)", centerDeep: "var(--flower-daisy-center-deep)" },
  daffodil: { light: "var(--flower-daffodil-petal)", mid: "var(--flower-daffodil-petal-deep)", deep: "var(--flower-daffodil-trumpet)" },
  babysbreath: { light: "var(--flower-babysbreath)" },
};

/**
 * Flower
 * Reusable bloom used for every species in the bouquet (rose, tulip,
 * orchid, dahlia, daisy, daffodil, baby's breath). The `variant` prop
 * selects the SVG artwork + palette; all animation, hover-glow and
 * click behaviour is shared so no flower type duplicates logic.
 *
 * Props:
 *  - variant: one of the BLOOMS keys
 *  - x, y: position within the bouquet stage, in percent (0-100)
 *  - rotate: resting rotation in degrees
 *  - size: uniform scale multiplier
 *  - delay: bloom-in animation delay in seconds
 *  - interactive: whether it glows on hover / opens a card on click
 *  - label: accessible name + card title (e.g. "Flower 3")
 *  - index: this flower's position in the FLOWERS array, used to look
 *           up its message
 *  - onOpen: called with `{ index, label, rect }` when clicked, where
 *            `rect` is the flower's bounding box for anchoring the card
 */
function Flower({
  variant = "rose",
  x = 50,
  y = 50,
  rotate = 0,
  size = 1,
  delay = 0,
  interactive = true,
  label,
  index,
  onOpen,
}) {
  const uid = useId();
  const Bloom = BLOOMS[variant] || RoseBloom;
  const palette = PALETTES[variant] || PALETTES.rose;

  const Tag = interactive ? motion.button : motion.div;

  return (
    <Tag
      className={`flower flower--${variant} ${interactive ? "flower--interactive" : ""}`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        "--flower-rotate": `${rotate}deg`,
        "--flower-scale": size,
      }}
      initial={{ opacity: 0, scale: 0.15, rotate: rotate - 10, y: 10 }}
      animate={{ opacity: 1, scale: 1, rotate, y: 0 }}
      transition={{ duration: 0.9, delay, ease: BLOOM_EASE }}
      whileHover={interactive ? { scale: 1.08 } : undefined}
      whileTap={interactive ? { scale: 0.97 } : undefined}
      onClick={
        interactive
          ? (event) =>
              onOpen?.({
                index,
                label,
                rect: event.currentTarget.getBoundingClientRect(),
              })
          : undefined
      }
      type={interactive ? "button" : undefined}
      aria-label={interactive ? `Open ${label}` : undefined}
      aria-hidden={interactive ? undefined : "true"}
    >
      <svg viewBox="0 0 64 70" className="flower__svg" id={`bloom-${uid}`}>
        <line x1={32} y1={68} x2={32} y2={54} stroke="var(--color-stem)" strokeWidth={2} strokeLinecap="round" />
        <g className="flower__bloom-shape">
          <Bloom g={palette} />
        </g>
      </svg>
    </Tag>
  );
}

export default Flower;
