import { useEffect, useRef, useState } from "react";
import "../styles/typewriter.css";

/**
 * Typewriter
 * Reveals `text` one character at a time, then calls `onComplete`
 * once, after a short pause. A soft blinking cursor sits at the
 * writing edge and disappears when the line is finished.
 *
 * Props:
 *  - text: the string to type out
 *  - speed: ms between characters
 *  - startDelay: ms to wait before the first character appears
 *  - onComplete: called once, after typing + a brief pause
 *  - className: optional extra class for the wrapping <p>
 */
function Typewriter({ text = "", speed = 38, startDelay = 300, onComplete, className = "" }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const firedRef = useRef(false);

  useEffect(() => {
    setCount(0);
    setDone(false);
    firedRef.current = false;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let charTimer;
    const startTimer = window.setTimeout(() => {
      if (prefersReducedMotion) {
        setCount(text.length);
        setDone(true);
        return;
      }

      let i = 0;
      charTimer = window.setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) {
          window.clearInterval(charTimer);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(charTimer);
    };
  }, [text, speed, startDelay]);

  useEffect(() => {
    if (done && !firedRef.current) {
      firedRef.current = true;
      const pause = window.setTimeout(() => onComplete?.(), 650);
      return () => window.clearTimeout(pause);
    }
  }, [done, onComplete]);

  return (
    <p className={`typewriter ${className}`}>
      <span className="typewriter__text" aria-hidden="true">{text.slice(0, count)}</span>
      {!done && <span className="typewriter__cursor" aria-hidden="true" />}
      <span className="sr-only">{text}</span>
    </p>
  );
}

export default Typewriter;
