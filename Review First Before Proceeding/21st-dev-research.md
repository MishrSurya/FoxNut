# 🔬 21st.dev — Research Profile

> **Source:** [21st.dev](https://21st.dev) — Community-driven React UI component registry
> **Purpose:** Extract design patterns for FoxNut.co vanilla CSS adaptation

---

## 1. What Is 21st.dev?

An open-source, community-driven marketplace for **React UI components** built primarily with:
- **shadcn/ui** (Radix primitives)
- **Tailwind CSS** (utility-first styling)
- **React** (component framework)

Install method: `npx shadcn add <component>` (React apps only)

### Key Stats
- **1,500+ components** across 40+ categories
- Components from individual design engineers + aggregated from other libraries
- AI-powered "magic agent" can generate component variations from prompts

---

## 2. Component Categories (Relevant to E-Commerce)

### Marketing Blocks

| Category | Count | URL | FoxNut Relevance |
|----------|-------|-----|-----------------|
| **Heroes** | 73 | [21st.dev/s/hero](https://21st.dev/s/hero) | ⭐⭐⭐ Homepage hero upgrade |
| **CTAs** | 34 | [21st.dev/s/call-to-action](https://21st.dev/s/call-to-action) | ⭐⭐⭐ Shop now, newsletter |
| **Features** | 36 | [21st.dev/s/features](https://21st.dev/s/features) | ⭐⭐ Benefits section |
| **Testimonials** | 15 | [21st.dev/s/testimonials](https://21st.dev/s/testimonials) | ⭐⭐⭐ Missing from FoxNut |
| **Footers** | 14 | [21st.dev/s/footer](https://21st.dev/s/footer) | ⭐ Footer upgrade |
| **Backgrounds** | 33 | [21st.dev/s/background](https://21st.dev/s/background) | ⭐⭐ Animated gradient bg |
| **Announcements** | 10 | [21st.dev/s/announcement](https://21st.dev/s/announcement) | ⭐⭐ Promo banner |
| **Clients** | 16 | [21st.dev/s/clients](https://21st.dev/s/clients) | ⭐ Distribution marquee |
| **Texts** | 58 | [21st.dev/s/text](https://21st.dev/s/text) | ⭐⭐ Animated headlines |

### UI Components

| Category | Count | URL | FoxNut Relevance |
|----------|-------|-----|-----------------|
| **Cards** | 79 | [21st.dev/s/card](https://21st.dev/s/card) | ⭐⭐⭐ Product cards |
| **Buttons** | 130 | [21st.dev/s/button](https://21st.dev/s/button) | ⭐⭐ CTAs, add-to-cart |
| **Badges** | 25 | [21st.dev/s/badge](https://21st.dev/s/badge) | ⭐⭐ Discount/trust badges |
| **Carousels** | 16 | [21st.dev/s/carousel](https://21st.dev/s/carousel) | ⭐⭐ Product slider |
| **Toasts** | 2 | [21st.dev/s/toast](https://21st.dev/s/toast) | ⭐ Cart - added toast |
| **Spinner Loaders** | 21 | [21st.dev/s/spinner-loader](https://21st.dev/s/spinner-loader) | ⭐ Product loading |

---

## 3. Key Design Patterns to Adapt

### 3.1 Animated Gradient Hero Background
- **Technique:** Multiple gradient blobs orbiting, rotating, pulsing at different speeds
- **CSS:** `@keyframes` with `transform: translate() rotate()`, `mix-blend-mode: hard-light`
- **FoxNut Use:** Replace static hero-bg with floating gradient mesh
- **Adapted:** ✅ Implemented as `.hero-gradient-blob` keyframes

### 3.2 Glassmorphism Cards
- **Technique:** `backdrop-filter: blur(16px)`, translucent bg, subtle border
- **CSS:** `background: rgba(255,255,255,0.1)`, `border: 1px solid rgba(255,255,255,0.2)`
- **FoxNut Use:** Benefit cards, product cards on hover
- **Adapted:** ✅ Implemented as `.glass-card` utility class

### 3.3 Glow Hover Effects
- **Technique:** `box-shadow` with spread + color on hover, `transition: box-shadow 0.3s`
- **CSS:** `box-shadow: 0 0 20px rgba(var(--glow-color), 0.4)`
- **FoxNut Use:** Product cards, CTA buttons
- **Adapted:** ✅ Implemented as `.glow-hover` utility

### 3.4 CSS Marquee / Scrolling Text
- **Technique:** `@keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`
- **CSS:** Duplicate content to create seamless loop, `animation: marquee 20s linear infinite`
- **FoxNut Use:** Trust badges bar (FSSAI, Free Shipping, etc.)
- **Adapted:** ✅ Implemented as `.marquee-track`

### 3.5 Testimonial Grid
- **Technique:** Grid layout with avatar, quote, author, rating
- **CSS:** `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))`
- **FoxNut Use:** NEW section between benefits and newsletter
- **Adapted:** ✅ Implemented as `.testimonial-card`

### 3.6 Animated Text / Typewriter
- **Technique:** `clip-path` or `width` animation on text
- **CSS:** `@keyframes` with `step()` timing function
- **FoxNut Use:** Hero subtitle animation
- **Adapted:** ✅ Implemented with `text-shimmer` keyframe

### 3.7 Backdrop Blur Navigation
- **Technique:** `backdrop-filter: blur(12px)` on sticky header
- **CSS:** `background: rgba(bg, 0.8)` + blur
- **FoxNut Use:** Header on scroll
- **Adapted:** ✅ Already present, enhanced with scroll opacity

---

## 4. Compatibility Notes

| Aspect | 21st.dev (Original) | FoxNut.co (Adapted) |
|--------|---------------------|---------------------|
| Framework | React + JSX | Vanilla HTML |
| Styling | Tailwind utility classes | CSS custom properties |
| State | React hooks | Vanilla JS + DOM |
| Install | `npx shadcn add` | Copy CSS patterns |
| Dependencies | Radix UI, Framer Motion | None (pure CSS) |
| Animation | Framer Motion | CSS `@keyframes` |

---

## 5. Components Implemented for FoxNut.co

1. **Animated Gradient Hero** — floating color blobs behind hero content
2. **Glassmorphism Benefit Cards** — frosted glass effect with blur
3. **Glow Hover Product Cards** — ambient glow on hover
4. **Marquee Trust Bar** — infinite scrolling trust badges
5. **Testimonial Section** — customer review grid with avatars
6. **Text Shimmer** — animated gradient text on hero title
7. **Enhanced Button Hover** — scale + glow on primary CTAs
