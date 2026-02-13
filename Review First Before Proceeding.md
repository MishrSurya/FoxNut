# 🧠 Review First Before Proceeding

> **Purpose:** This file is the project brain. Read this FIRST before making any changes to FoxNut.co. It maps all research, competitive intelligence, and architectural decisions made so far.

---

## 📂 Research Directory

All research files live in: **`Review First Before Proceeding/`**

---

### 🏗️ Project Architecture

| File | What It Contains | Read When |
|------|-----------------|-----------|
| [framework.md](./Review%20First%20Before%20Proceeding/framework.md) | **B.L.A.S.T. Protocol** — the 5-phase development process (Blueprint → Link → Architect → Stylize → Trigger) and the 3-layer architecture (SOPs, Navigation, Tools) | Starting a new phase or understanding the development methodology |
| [gemini.md](./Review%20First%20Before%20Proceeding/gemini.md) | **Project Constitution** — North Star, Mithila design identity, color palette, data schemas (Product, Customer, Order, Cart), integration details, behavioral rules, architectural invariants | Making ANY design or data decision. This is law. |
| [task_plan.md](./Review%20First%20Before%20Proceeding/task_plan.md) | **Phase tracker & checklists** — status of all B.L.A.S.T. phases, what's done vs pending | Checking project progress or planning next steps |

---

### 🔍 Research & Findings

| File | What It Contains | Read When |
|------|-----------------|-----------|
| [findings.md](./Review%20First%20Before%20Proceeding/findings.md) | **Discovery research** — MrMakhana.com analysis, Mithila/Madhubani art characteristics (colors, motifs, techniques), Indian e-commerce technical considerations, answers to Blueprint discovery questions | Understanding competitive landscape or cultural design decisions |
| [design-profile.md](./Review%20First%20Before%20Proceeding/design-profile.md) | **MrMakhana Competitive Design Profile** — deep analysis of their brand identity, color palette (#D67AC6 pink + #F8FF24 neon yellow), typography (Montserrat + Space Mono), UX patterns, trust signals, 23 distribution channels, 9 competitive gaps FoxNut.co can exploit | Making design decisions, understanding what competitors do, finding differentiation opportunities |
| [progress.md](./Review%20First%20Before%20Proceeding/progress.md) | **Build log** — what was done, errors encountered, test results | Debugging or understanding why something was built a certain way |

---

### 📊 Competitor Raw Data

All raw scraped data from MrMakhana.com lives in: **`Review First Before Proceeding/MrMakhana Data/`**

| File | What It Contains | Size |
|------|-----------------|------|
| [MrMakhana.md](./Review%20First%20Before%20Proceeding/MrMakhana%20Data/MrMakhana.md) | Full website scrape in markdown — navigation, hero copy, trust badges, testimonials, distribution channels, footer | 18.7 KB |
| [MrMakhana.json](./Review%20First%20Before%20Proceeding/MrMakhana%20Data/MrMakhana.json) | Complete Firecrawl scrape — markdown + branding tokens + full raw HTML + metadata + screenshot URL | 284.6 KB |
| [Branding.json](./Review%20First%20Before%20Proceeding/MrMakhana%20Data/Branding.json) | Extracted design tokens — colors, fonts, component styles, button shadows, personality traits, confidence scores | 4.8 KB |
| [Images.md](./Review%20First%20Before%20Proceeding/MrMakhana%20Data/Images.md) | All 41 image asset URLs from the site — logos, platform badges, Instagram thumbnails, banners | 14.8 KB |
| [MrMakhana Links.md](./Review%20First%20Before%20Proceeding/MrMakhana%20Data/MrMakhana%20Links.md) | All 28 links found on the site — navigation, socials, policies, Instagram reels | 1.3 KB |

---

## 🎯 Quick Reference: Key Insights

### FoxNut.co Competitive Moat
FoxNut.co differentiates from MrMakhana through **cultural authenticity**:
- **Mithila/Madhubani Art Theme** — no competitor uses heritage art as a design system
- **Bihar Origin Story** — MrMakhana has zero cultural narrative
- **Product Transparency** — nutrition info, sourcing, farmer connection
- **Education** — makhana science, recipes, health guides

### Color Identity Comparison
| | MrMakhana | FoxNut.co |
|-|-----------|-----------|
| **Vibe** | Neo-brutalist Gen-Z pop | Cultural heritage meets modern |
| **Primary** | `#D67AC6` Orchid Pink | `#C41E3A` Sindoor Red |
| **Accent** | `#F8FF24` Neon Yellow | `#E8B634` Turmeric Gold |
| **Fonts** | Montserrat + Space Mono | Outfit + Inter + Noto Serif Devanagari |
| **Feel** | Tech startup snack brand | Premium handcrafted superfood |

### Product Trust Signals
| MrMakhana Uses | FoxNut.co Uses |
|----------------|----------------|
| Anti-Oxidants | FSSAI Certified |
| Gluten Free | Free Shipping ₹499+ |
| Non-GMO | 100% Natural |
| No Preservatives | Made with Love |
| Roasted in Olive Oil | Bihar Heritage |

---

## 📋 Reading Order for New Sessions

1. **Start here** → This file (`Review First Before Proceeding.md`)
2. **Project constitution** → `gemini.md` (design identity, schemas, rules)
3. **Competitive intelligence** → `design-profile.md` (what MrMakhana does + gaps)
4. **Research depth** → `findings.md` (Madhubani art, e-commerce considerations)
5. **Phase status** → `task_plan.md` (what's done, what's next)
6. **Build history** → `progress.md` (implementation log)
7. **Raw data** → `MrMakhana Data/` folder (only if diving deep into competitor)
