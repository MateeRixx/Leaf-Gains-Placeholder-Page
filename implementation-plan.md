# LeafGains — Hero Page Implementation Plan
> Fan Card Carousel + Navbar + Ticker Strip using React + GSAP

---

## 🗂️ Tech Stack

| Tool | Purpose |
|---|---|
| React (Vite) | UI framework |
| GSAP + ScrollTrigger | All animations |
| GSAP Draggable | Drag interaction on cards |
| React Router DOM | Page navigation |
| CSS Modules | Scoped styling |

Install command:
```bash
npm create vite@latest leafgains-site -- --template react
cd leafgains-site
npm install gsap react-router-dom
```

---

## 🎨 Design Tokens (from Figma Palette 2)

Paste these in a `src/styles/tokens.css` file and import globally:

```css
:root {
  /* Colors */
  --green-deep:   #1B4332;
  --green-mid:    #2D6A4F;
  --green-fresh:  #52B788;
  --green-light:  #B7E4C7;
  --green-pale:   #D8F3DC;
  --cream:        #F9F6EF;
  --ink:          #1A1A1A;
  --ink-soft:     #4A4A4A;
  --gold:         #C9A84C;
  --white:        #FFFFFF;

  /* Typography */
  --font-display: 'DM Serif Display', serif;
  --font-body:    'Inter', sans-serif;
  --font-label:   'Space Grotesk', sans-serif;

  /* Spacing (8px grid) */
  --space-xs:  4px;
  --space-sm:  8px;
  --space-md:  16px;
  --space-lg:  24px;
  --space-xl:  48px;
  --space-2xl: 80px;

  /* Radius */
  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 32px;
}
```

Google Fonts import (add to `index.html` `<head>`):
```html
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
```

---

## 📁 Folder Structure

```
src/
├── styles/
│   └── tokens.css
├── components/
│   ├── Navbar/
│   │   ├── Navbar.jsx
│   │   └── Navbar.module.css
│   ├── FanCarousel/
│   │   ├── FanCarousel.jsx
│   │   └── FanCarousel.module.css
│   ├── MarketCard/
│   │   ├── MarketCard.jsx
│   │   └── MarketCard.module.css
│   └── TickerStrip/
│       ├── TickerStrip.jsx
│       └── TickerStrip.module.css
├── pages/
│   └── Home.jsx
├── data/
│   └── cards.js
├── App.jsx
└── main.jsx
```

---

## 🧩 Component Breakdown

---

### 1. `Navbar.jsx`

**What it does:** Fixed top navbar with logo, nav links, CTA button. Shrinks + gets background blur on scroll.

**GSAP animation:**
- On page load → slide down from `y: -80` to `y: 0`, `opacity: 0 → 1`, duration `0.6s`, ease `power2.out`
- On scroll → use `ScrollTrigger` to add class `.scrolled` which changes background to `rgba(27, 67, 50, 0.92)` with `backdrop-filter: blur(12px)`

**Structure:**
```
<nav>
  <div class="logo">🌿 LeafGains</div>
  <ul class="links">
    <li>Home</li>
    <li>About</li>
    <li>Blog</li>
    <li>Contact</li>
  </ul>
  <button class="cta">Get Started</button>
  <button class="hamburger">☰</button>  ← mobile only
</nav>
```

**CSS notes:**
- `position: fixed`, `z-index: 100`, `width: 100%`
- Default: `background: transparent`
- `.scrolled` state: `background: rgba(27,67,50,0.92)`, `backdrop-filter: blur(12px)`
- Mobile: hamburger replaces links, slide-down menu on click

---

### 2. `cards.js` — Data File

```js
// src/data/cards.js
export const marketCards = [
  {
    id: 1,
    tag: "Market",
    tagColor: "#52B788",
    title: "NIFTY 50 Today",
    subtitle: "Index up 0.8% — IT and Banking lead gains",
    value: "+0.8%",
    trend: "up",
    bg: "linear-gradient(135deg, #1B4332, #2D6A4F)",
  },
  {
    id: 2,
    tag: "Mutual Funds",
    tagColor: "#C9A84C",
    title: "SIP of the Week",
    subtitle: "Mirae Asset Large Cap Fund — Consistent 5yr returns",
    value: "12.4% CAGR",
    trend: "up",
    bg: "linear-gradient(135deg, #2D6A4F, #52B788)",
  },
  {
    id: 3,
    tag: "Equity",
    tagColor: "#B7E4C7",
    title: "Stock Spotlight",
    subtitle: "HDFC Bank — Strong Q2 results, analysts bullish",
    value: "₹1,842",
    trend: "up",
    bg: "linear-gradient(135deg, #1B4332, #40916C)",
  },
  {
    id: 4,
    tag: "Economy",
    tagColor: "#F9F6EF",
    title: "Macro Update",
    subtitle: "RBI holds repo rate at 6.5% — inflation cooling",
    value: "6.5%",
    trend: "neutral",
    bg: "linear-gradient(135deg, #081C15, #1B4332)",
  },
  {
    id: 5,
    tag: "Learn",
    tagColor: "#D8F3DC",
    title: "Beginner's Corner",
    subtitle: "What is an Index Fund? Explained simply",
    value: "5 min read",
    trend: "neutral",
    bg: "linear-gradient(135deg, #40916C, #74C69D)",
  },
];
```

---

### 3. `MarketCard.jsx`

**What it does:** Single card in the fan carousel. Displays tag, title, subtitle, value badge.

**Props:** `{ card, isActive, index, totalCards, onClick }`

**CSS notes:**
- Size: `width: 320px`, `height: 420px` on desktop
- `border-radius: var(--radius-xl)`
- Background: gradient from `card.bg`
- Active card: `scale(1.08)`, full opacity, `box-shadow: 0 32px 64px rgba(0,0,0,0.3)`
- Inactive cards: `scale(0.88)`, `opacity: 0.7`
- Tag badge: `font-family: var(--font-label)`, pill shape, colored background
- Value badge: bottom-left, gold color, large `DM Serif Display` font
- Trend arrow: ↑ green / → grey based on `card.trend`
- `cursor: pointer` on inactive, `cursor: grab` on active

---

### 4. `FanCarousel.jsx` — CORE COMPONENT

**What it does:** Renders all cards in a fanned layout. Handles drag, click, keyboard navigation. GSAP animates card positions.

#### 4a. Initial Fan Layout Logic

Each card gets a position calculated from `activeIndex`:

```js
// For each card, calculate offset from active
const offset = index - activeIndex;

// Position values based on offset
const x      = offset * 180;          // horizontal spread (px)
const rotate = offset * 8;            // rotation (deg)
const scale  = offset === 0 ? 1.08 : 1 - Math.abs(offset) * 0.08;
const zIndex = totalCards - Math.abs(offset);
const opacity= Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.15;
const y      = Math.abs(offset) * 12; // vertical drop for non-active
```

#### 4b. GSAP Card Animation

On every `activeIndex` change, loop through card refs and animate:

```js
import { gsap } from "gsap";

const animateCards = (activeIndex) => {
  cardRefs.current.forEach((card, index) => {
    const offset = index - activeIndex;
    gsap.to(card, {
      x:        offset * 180,
      rotation: offset * 8,
      scale:    offset === 0 ? 1.08 : 1 - Math.abs(offset) * 0.08,
      opacity:  Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.15,
      y:        Math.abs(offset) * 12,
      zIndex:   totalCards - Math.abs(offset),
      duration: 0.55,
      ease:     "power3.out",
    });
  });
};
```

#### 4c. Page Load Animation (Entry)

On mount, cards fly in from below in a stagger:

```js
useEffect(() => {
  gsap.fromTo(
    cardRefs.current,
    { y: 120, opacity: 0, scale: 0.8 },
    {
      y:        0,
      opacity:  1,
      scale:    1,
      duration: 0.7,
      stagger:  0.08,
      ease:     "back.out(1.4)",
      onComplete: () => animateCards(activeIndex),
    }
  );
}, []);
```

#### 4d. GSAP Draggable

```js
import { Draggable } from "gsap/Draggable";
gsap.registerPlugin(Draggable);

Draggable.create(trackRef.current, {
  type: "x",
  inertia: true,
  onDragEnd: function () {
    // Calculate which card to snap to based on drag distance
    const dragDelta = this.endX - this.startX;
    if (dragDelta < -50)      setActiveIndex(prev => Math.min(prev + 1, cards.length - 1));
    else if (dragDelta > 50)  setActiveIndex(prev => Math.max(prev - 1, 0));
  },
});
```

#### 4e. Keyboard Navigation

```js
useEffect(() => {
  const handleKey = (e) => {
    if (e.key === "ArrowRight") setActiveIndex(prev => Math.min(prev + 1, cards.length - 1));
    if (e.key === "ArrowLeft")  setActiveIndex(prev => Math.max(prev - 1, 0));
  };
  window.addEventListener("keydown", handleKey);
  return () => window.removeEventListener("keydown", handleKey);
}, []);
```

#### 4f. Dot Indicators

```jsx
<div className={styles.dots}>
  {cards.map((_, i) => (
    <button
      key={i}
      className={`${styles.dot} ${i === activeIndex ? styles.active : ""}`}
      onClick={() => setActiveIndex(i)}
    />
  ))}
</div>
```

CSS: active dot = `width: 24px` (pill shape), inactive = `width: 8px` circle. Animate width with CSS `transition: width 0.3s ease`.

---

### 5. `TickerStrip.jsx`

**What it does:** Horizontal scrolling strip at bottom of hero showing live-looking market data.

**Data (hardcoded, realistic-looking):**
```js
const tickerItems = [
  { label: "SENSEX", value: "73,842", change: "+0.62%", up: true },
  { label: "NIFTY 50", value: "22,419", change: "+0.81%", up: true },
  { label: "GOLD", value: "₹71,240/10g", change: "+0.3%", up: true },
  { label: "USD/INR", value: "83.42", change: "-0.1%", up: false },
  { label: "HDFC BANK", value: "₹1,842", change: "+1.2%", up: true },
  { label: "RELIANCE", value: "₹2,961", change: "-0.4%", up: false },
  { label: "BITCOIN", value: "$67,400", change: "+2.1%", up: true },
];
```

**GSAP infinite scroll animation:**
```js
useEffect(() => {
  const track = tickerRef.current;
  // Duplicate children for seamless loop
  track.innerHTML += track.innerHTML;

  gsap.to(track, {
    x: "-50%",              // moves by half (original content width)
    duration: 25,
    ease: "none",
    repeat: -1,             // infinite loop
  });
}, []);
```

**CSS notes:**
- `overflow: hidden`, `white-space: nowrap`
- Strip background: `var(--green-deep)`, text: `var(--cream)`
- Up values: `color: var(--green-fresh)` | Down: `color: #FF6B6B`
- Each item separated by `·` divider
- `font-family: var(--font-label)`, `font-size: 13px`

---

### 6. `Home.jsx` — Page Assembly

```jsx
import Navbar       from "../components/Navbar/Navbar";
import FanCarousel  from "../components/FanCarousel/FanCarousel";
import TickerStrip  from "../components/TickerStrip/TickerStrip";

export default function Home() {
  return (
    <main>
      <Navbar />

      <section className="hero">
        {/* Left: Headline */}
        <div className="hero-text">
          <span className="eyebrow">Market Intelligence, Simplified</span>
          <h1>Grow Your Wealth,<br /><em>Naturally.</em></h1>
          <p>Stay ahead with daily market updates, curated investment picks,
             and beginner-friendly finance insights — all in one place.</p>
          <div className="hero-actions">
            <button className="btn-primary">Start Exploring →</button>
            <button className="btn-ghost">Learn More</button>
          </div>
        </div>

        {/* Right: Fan Carousel */}
        <FanCarousel />
      </section>

      <TickerStrip />
    </main>
  );
}
```

**Hero section CSS layout:**
```css
.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 100vh;
  padding: 0 var(--space-2xl);
  background: var(--cream);
  gap: var(--space-xl);
}

/* Left takes 45%, right (carousel) takes 55% */
.hero-text { flex: 0 0 45%; }
```

**Headline GSAP entry animation:**
```js
useEffect(() => {
  const tl = gsap.timeline();
  tl.fromTo(".eyebrow",      { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 })
    .fromTo(".hero h1",      { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.2")
    .fromTo(".hero p",       { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.3")
    .fromTo(".hero-actions", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, "-=0.2");
}, []);
```

---

## 📱 Responsive Breakpoints

```css
/* Tablet: ≤ 1024px */
@media (max-width: 1024px) {
  .hero         { flex-direction: column; padding-top: 100px; }
  .hero-text    { text-align: center; }
  /* Card size: 260px × 340px */
  /* Fan x-spread: 140px, rotation: 6deg */
}

/* Mobile: ≤ 640px */
@media (max-width: 640px) {
  /* Card size: 220px × 300px */
  /* Fan x-spread: 100px, rotation: 5deg */
  /* Show only ±1 cards (hide cards with |offset| > 1) */
  /* Ticker font-size: 11px */
}
```

---

## 🎬 Full Animation Sequence (Timeline)

| # | Element | Animation | Trigger | Duration |
|---|---|---|---|---|
| 1 | Navbar | Slide down, fade in | Page load | 0.6s |
| 2 | Hero eyebrow text | Fade up | Page load + 0.1s | 0.5s |
| 3 | Hero H1 | Fade up | After eyebrow | 0.6s |
| 4 | Hero paragraph | Fade up | After H1 | 0.5s |
| 5 | CTA buttons | Fade up | After paragraph | 0.4s |
| 6 | Cards | Stagger fly-in from below | Page load + 0.3s | 0.7s × stagger |
| 7 | Card transition | Fan reposition | On click / drag / keyboard | 0.55s |
| 8 | Ticker strip | Infinite scroll left | Page load | Loop 25s |

---

## ✅ Checklist Before Showing to Evaluator

- [ ] GSAP registered: `gsap.registerPlugin(ScrollTrigger, Draggable)`
- [ ] Cards draggable on desktop + swipeable on mobile (touch events)
- [ ] Keyboard navigation working (← →)
- [ ] Dot indicators update on card change
- [ ] Navbar changes style on scroll
- [ ] Ticker loops seamlessly (no jump)
- [ ] `prefers-reduced-motion` respected:
      ```js
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // run GSAP animations
      }
      ```
- [ ] No console errors
- [ ] Tested on Chrome + Firefox
- [ ] Mobile layout working at 375px width

---

## 🚀 Suggested Prompt for Code Generation (Claude / Cursor / Copilot)

Paste this when generating code:

```
Build a React + GSAP hero section for a finance startup called LeafGains.

Requirements:
- Navbar: fixed, transparent by default, blurs + darkens on scroll using GSAP ScrollTrigger
- Fan Card Carousel: 5 cards in fanned layout (stacked with rotation + horizontal spread).
  Active card is centered, scaled up. Inactive cards fan out left/right with decreasing
  opacity and scale. Clicking an inactive card makes it active. GSAP animates all position
  changes (x, rotation, scale, opacity) with duration 0.55s, ease power3.out.
  GSAP Draggable for drag-to-navigate. Keyboard arrow support.
- Cards contain: tag badge, title, subtitle, value, trend arrow. Green gradient backgrounds.
- On page load: cards fly in from below with stagger using GSAP fromTo.
- Hero left side: eyebrow label, H1 serif headline, subtext, two CTA buttons — all animate
  in sequentially using a GSAP timeline on mount.
- Ticker strip at bottom: infinite scrolling market data (SENSEX, NIFTY, GOLD etc.)
  using GSAP infinite tween (repeat: -1, ease: none).
- Color palette: --green-deep #1B4332, --green-mid #2D6A4F, --green-fresh #52B788,
  --cream #F9F6EF, --gold #C9A84C, --ink #1A1A1A
- Fonts: DM Serif Display (headings), Inter (body), Space Grotesk (labels/tags)
- Fully responsive: flex layout on desktop, stacked on mobile.
- Use CSS Modules for styling. No external UI libraries.
```
