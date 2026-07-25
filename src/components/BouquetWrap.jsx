import { motion } from "framer-motion";
import "../styles/bouquetWrap.css";

/**
 * BouquetWrap
 * The kraft-paper wrap and tied ribbon bow at the base of the
 * arrangement. Grows upward from the tied point, with the ribbon
 * fading in once the paper has unfurled.
 *
 * Props:
 *  - delay: when the paper begins growing, in seconds
 */
function BouquetWrap({ delay = 0 }) {
  return (
    <div className="bouquet-wrap" aria-hidden="true">
      <motion.svg
        viewBox="0 0 200 220"
        className="bouquet-wrap__svg"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          <linearGradient id="paperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-paper-light)" />
            <stop offset="100%" stopColor="var(--color-paper-deep)" />
          </linearGradient>
          <linearGradient id="paperShade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#000" stopOpacity="0.16" />
            <stop offset="45%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--color-ribbon-light)" />
            <stop offset="100%" stopColor="var(--color-ribbon-deep)" />
          </linearGradient>
        </defs>

        {/* paper cone */}
        <path
          d="M100,214 L10,48 Q100,16 190,48 Z"
          fill="url(#paperGrad)"
        />
        <path d="M100,214 L10,48 Q100,16 190,48 Z" fill="url(#paperShade)" />
        <path
          d="M100,214 L48,44 M100,214 L100,26 M100,214 L152,44"
          stroke="var(--color-paper-deep)"
          strokeWidth="1"
          opacity="0.35"
          fill="none"
        />

        {/* ribbon band + bow, appears once paper has unfurled */}
        <motion.g
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: delay + 0.55, ease: [0.34, 1.56, 0.64, 1] }}
          style={{ transformOrigin: "100px 150px" }}
        >
          <path
            d="M62,140 Q100,124 138,140 L134,164 Q100,150 66,164 Z"
            fill="url(#ribbonGrad)"
          />
          {/* bow loops */}
          <path
            d="M100,150 C78,140 62,142 58,156 C55,168 70,174 100,156 Z"
            fill="var(--color-ribbon-light)"
            stroke="var(--color-ribbon-deep)"
            strokeWidth="0.6"
          />
          <path
            d="M100,150 C122,140 138,142 142,156 C145,168 130,174 100,156 Z"
            fill="var(--color-ribbon)"
            stroke="var(--color-ribbon-deep)"
            strokeWidth="0.6"
          />
          {/* tails */}
          <path d="M92,158 L82,196 L92,190 L98,198 Z" fill="var(--color-ribbon)" />
          <path d="M108,158 L118,196 L108,190 L102,198 Z" fill="var(--color-ribbon-light)" />
          {/* knot */}
          <rect x="93" y="147" width="14" height="14" rx="3" fill="var(--color-ribbon-deep)" transform="rotate(45 100 154)" />
        </motion.g>
      </motion.svg>
    </div>
  );
}

export default BouquetWrap;
