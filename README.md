<<<<<<< HEAD
# 🌸 EverBloom

**A hand-arranged bouquet of love notes, made just for someone.**

EverBloom is a premium, interactive digital bouquet built entirely with React and hand-crafted SVG artwork — no external illustrations, no stock icons, no audio files. Every petal, leaf, ribbon, and note is code. It's designed as a personal, giftable experience: a gentle "open me" landing screen that dissolves into a flower-by-flower reveal, with ten tappable blooms hiding ten personal reasons, a generative ambient piano soundtrack, and a closing "Forever" moment complete with confetti and a burst of floating hearts.

Built as a showcase of interaction design, motion choreography, and accessible front-end engineering.

---

## ✨ Features

- **Cinematic two-screen reveal** — an elegant landing "gate" transitions into a fully choreographed bouquet growth animation (wrap → stems → leaves → baby's breath → blooms, each staggered in sequence).
- **Ten hand-drawn SVG flower species** — roses, tulips, orchids, dahlias, daisies, daffodils, and baby's breath, each built from shared, reusable petal primitives rather than duplicated artwork.
- **Interactive love notes** — every flower is clickable and opens a floating glassmorphism card containing a personal note, intelligently anchored beside the flower and clamped to stay within the viewport on any screen size.
- **Generative ambient soundtrack** — a self-contained Web Audio API "piano" plays a soft, looping chord progression with no external audio file required. Never plays automatically; the listener always presses play first.
- **Layered ambient effects** — twinkling stars, drifting petals, glowing particles, sparkles, and rising hearts sit quietly behind the scene throughout.
- **Celebration moments** — a one-shot confetti drop once every flower has bloomed, and a "Forever ❤️" button that triggers a second burst of hearts and petals with a soft glow around the arrangement.
- **Typewriter-revealed closing message**, followed by a second note once the line finishes.
- **Fully responsive** — reflows gracefully from small phones to large desktop monitors, with dedicated breakpoints for short/landscape viewports.
- **Accessible by design** — semantic landmarks and headings, full keyboard navigation, visible focus states, `aria-label`s on every interactive control, Escape-to-close and focus management on the note cards, and `prefers-reduced-motion` support throughout (including the typewriter effect).

---

## 🛠 Technologies used

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev) | Component architecture & UI state |
| [Vite](https://vite.dev) | Dev server & production build tooling |
| [Framer Motion](https://motion.dev) | Enter/exit transitions, staggered choreography, gesture animations |
| Hand-authored SVG | Every flower, leaf, ribbon, and wrap illustration |
| Web Audio API | Generative ambient piano soundtrack (no audio files) |
| Plain CSS (custom properties) | Design tokens, glassmorphism, layout, and all styling |
| [Oxlint](https://oxc.rs) | Fast linting |

No UI framework, animation-library-generated art, icon packs, or third-party audio assets are used — the entire visual and audio experience is generated in code.

---

## 📁 Folder structure

```
everbloom/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Bouquet.jsx          # The reveal screen: layout, timing, and orchestration
│   │   ├── BouquetWrap.jsx      # Kraft-paper wrap + ribbon bow at the base
│   │   ├── BurstEffects.jsx     # One-shot hearts/petals burst ("Forever" moment)
│   │   ├── Confetti.jsx         # One-shot confetti drop (all blooms finished)
│   │   ├── FloatingPetals.jsx   # Ambient background layer (stars, petals, sparkles, hearts)
│   │   ├── Flower.jsx           # Shared bloom component — all 7 species + palettes
│   │   ├── FlowerCard.jsx       # Floating glassmorphism note, smart-anchored to its flower
│   │   ├── ForeverButton.jsx    # Pulsing closing call-to-action
│   │   ├── Landing.jsx          # Entry screen with ripple CTA
│   │   ├── Leaf.jsx             # Reusable leaf illustration
│   │   ├── Message.jsx          # Second closing note
│   │   ├── MusicPlayer.jsx      # Floating music control + generative piano synth
│   │   ├── Stems.jsx            # Animated stem fan connecting the wrap to each bloom
│   │   └── Typewriter.jsx       # Character-by-character text reveal
│   ├── data/
│   │   └── messages.js          # The ten love notes, one per flower
│   ├── styles/                  # One stylesheet per component + shared tokens
│   │   └── variables.css        # Design tokens: colors, type scale, spacing, motion
│   ├── App.jsx                  # View switcher (landing ⇄ bouquet)
│   └── main.jsx                 # React entry point
├── index.html
├── vite.config.js
└── package.json
```

---

## 🚀 Installation

**Prerequisites:** [Node.js](https://nodejs.org) 18 or newer, and npm.

```bash
# 1. Clone or download this repository
git clone <your-repo-url>
cd everbloom

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`) — open it in your browser.

### Other scripts

```bash
npm run build     # Production build → dist/
npm run preview   # Preview the production build locally
npm run lint       # Run Oxlint
```

---

## 📸 Screenshots

> _Add screenshots or a short screen recording here once the project is deployed — e.g. the landing screen, the full bloom, an open flower note, and the "Forever" celebration._

| Landing | In Full Bloom | Flower Note | Forever |
|---|---|---|---|
| _screenshot_ | _screenshot_ | _screenshot_ | _screenshot_ |

---

## 💌 Credits

Designed and built by **[Your Name]**.

- Flower illustrations, motion design, and generative soundtrack: original work, built from scratch in SVG, Framer Motion, and the Web Audio API.
- Fonts: [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) & [Jost](https://fonts.google.com/specimen/Jost) via Google Fonts.
- Built with [React](https://react.dev) and [Vite](https://vite.dev).

---

<p align="center">Made with 🌸 for someone worth the trouble.</p>
=======
# Fudge-s_flower_shop
It is an elegant interactive digital bouquet experience designed to create a memorable romantic surprise. The project combines smooth animations, cinematic transitions, floating petals, glowing effects, background music, and a beautifully arranged bouquet to deliver an immersive user experience.

## ✨ Features

- Animated landing screen
- Cinematic bouquet reveal
- Realistic bouquet wrapping
- Beautiful flower arrangement
- Floating petals animation
- Romantic message carousel
- Background music
- Particle effects
- Confetti celebration
- Responsive design
- Smooth Framer Motion animations
- Elegant modern UI

- ## 🛠 Tech Stack

- React
- Vite
- JavaScript (ES6+)
- CSS3
- Framer Motion

## 📂 Project Structure

``text
Fudge's flower shop/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

>>>>>>> d852277d1392f01e4c47c50d494bede379a824cf
