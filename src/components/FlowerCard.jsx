import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import "../styles/flowerCard.css";

const CARD_WIDTH = 300;
const FALLBACK_HEIGHT = 190;
const GAP = 20;
const MARGIN = 16;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * computeCardPlacement
 * Picks the best side (right/left/bottom/top) for the card relative
 * to the clicked flower, then clamps the card so it never spills off
 * the viewport. Returns the card's fixed-position coordinates plus
 * which edge the speech-bubble arrow should sit on, and how far along
 * that edge it should be offset to keep pointing at the flower.
 */
function computeCardPlacement(anchor, cardHeight) {
  const viewportW = window.innerWidth;
  const viewportH = window.innerHeight;
  const cardWidth = Math.min(CARD_WIDTH, viewportW - MARGIN * 2);

  const spaceRight = viewportW - (anchor.left + anchor.width) - MARGIN;
  const spaceLeft = anchor.left - MARGIN;
  const spaceBottom = viewportH - (anchor.top + anchor.height) - MARGIN;
  const spaceTop = anchor.top - MARGIN;

  let side;
  if (spaceRight >= cardWidth + GAP) side = "right";
  else if (spaceLeft >= cardWidth + GAP) side = "left";
  else if (spaceBottom >= cardHeight + GAP) side = "bottom";
  else if (spaceTop >= cardHeight + GAP) side = "top";
  else side = spaceRight >= spaceLeft ? "right" : "left";

  let left;
  let top;
  let arrowSide;

  if (side === "right" || side === "left") {
    left =
      side === "right"
        ? anchor.left + anchor.width + GAP
        : anchor.left - GAP - cardWidth;
    top = anchor.top + anchor.height / 2 - cardHeight / 2;
    arrowSide = side === "right" ? "left" : "right";
  } else {
    left = anchor.left + anchor.width / 2 - cardWidth / 2;
    top =
      side === "bottom"
        ? anchor.top + anchor.height + GAP
        : anchor.top - GAP - cardHeight;
    arrowSide = side === "bottom" ? "top" : "bottom";
  }

  const clampedLeft = clamp(left, MARGIN, Math.max(MARGIN, viewportW - cardWidth - MARGIN));
  const clampedTop = clamp(top, MARGIN, Math.max(MARGIN, viewportH - cardHeight - MARGIN));

  let arrowOffset;
  if (arrowSide === "left" || arrowSide === "right") {
    const anchorCenterY = anchor.top + anchor.height / 2;
    arrowOffset = clamp(anchorCenterY - clampedTop, 22, cardHeight - 22);
  } else {
    const anchorCenterX = anchor.left + anchor.width / 2;
    arrowOffset = clamp(anchorCenterX - clampedLeft, 22, cardWidth - 22);
  }

  return {
    left: clampedLeft,
    top: clampedTop,
    width: cardWidth,
    arrowSide,
    arrowOffset,
  };
}

/**
 * FlowerCard
 * A floating, glassmorphism love-note that appears right next to the
 * flower the user clicked — never centered on screen, never off the
 * edge of it. Points back at its flower with a small speech-bubble
 * arrow, and closes on its own × button or a click/tap anywhere
 * outside the card (clicking a different flower switches straight to
 * its note instead of closing first).
 *
 * Props:
 *  - eyebrow: small label at the top of the card (e.g. "Reason No. 3")
 *  - message: the note body text
 *  - anchorRect: a DOMRect-like { top, left, width, height } for the
 *                flower that was clicked, in viewport coordinates
 *  - onClose: callback to dismiss the card
 */
function FlowerCard({ eyebrow, message, anchorRect, onClose }) {
  const cardRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previouslyFocusedRef = useRef(null);
  const [placement, setPlacement] = useState(null);

  useLayoutEffect(() => {
    if (!anchorRect) return;

    const measure = () => {
      const height = cardRef.current?.offsetHeight || FALLBACK_HEIGHT;
      setPlacement(computeCardPlacement(anchorRect, height));
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [anchorRect]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (cardRef.current && cardRef.current.contains(event.target)) return;
      // Clicking straight onto another flower should switch notes,
      // not close this one first — let that flower's own click handler
      // take over instead of swallowing the interaction here.
      if (event.target.closest?.(".flower--interactive")) return;
      onClose?.();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [onClose]);

  // Keyboard users get an Escape shortcut, matching the click-outside
  // behaviour available to pointer users.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Move focus into the card on open, and return it to whichever flower
  // triggered it once the card closes — so keyboard users never lose
  // their place in the bouquet.
  useEffect(() => {
    previouslyFocusedRef.current = document.activeElement;
    closeButtonRef.current?.focus();

    return () => {
      previouslyFocusedRef.current?.focus?.();
    };
  }, []);

  return (
    <motion.div
      ref={cardRef}
      className={`flower-card ${placement ? `flower-card--${placement.arrowSide}` : "flower-card--pending"}`}
      style={
        placement
          ? {
              left: placement.left,
              top: placement.top,
              width: placement.width,
              "--arrow-offset": `${placement.arrowOffset}px`,
            }
          : { visibility: "hidden" }
      }
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="false"
      aria-label={eyebrow}
    >
      <span className="flower-card__arrow" aria-hidden="true" />

      <button
        ref={closeButtonRef}
        type="button"
        className="flower-card__close"
        onClick={onClose}
        aria-label="Close note"
      >
        ×
      </button>

      <p className="flower-card__eyebrow">{eyebrow}</p>
      <p className="flower-card__message">{message}</p>
    </motion.div>
  );
}

export default FlowerCard;
