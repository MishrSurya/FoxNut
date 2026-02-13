# 🔍 Findings - FoxNut.co E-commerce Project

> *Research, discoveries, constraints, and external resources.*

---

## Discovery Answers ✅

### 1. North Star
Create a **high-converting Mithila-themed e-commerce website** for FoxNut, targeting Indian audience, showcasing Mithilanchal culture through Madhubani art aesthetics.

### 2. Integrations
- **Supabase** - Database, Auth, Storage (API key provided)
- **GitHub** - Version control (`MishrSurya/FoxNut.git`)
- **Razorpay** - Payment gateway (to be configured)

### 3. Source of Truth
- Supabase PostgreSQL database

### 4. Delivery Payload
- GitHub repository (code)
- Supabase (database tables, storage)

### 5. Behavioral Rules
- High-converting e-commerce for India
- Mithila cultural theme with light/dark mode
- Mobile-first design

---

## Reference Site Analysis: mrmakhana.com

### Structure
- **Platform:** Shopify
- **Pages:** Home, Shop, About Us, Gifting
- **Hero:** "Launching you into flavour space" - playful, modern
- **Products:** Flavored makhana varieties
- **USP:** On-the-go snacking, healthy alternative

### Differentiation Strategy for FoxNut
| mrmakhana.com | FoxNut.co (Our Approach) |
|---------------|--------------------------|
| Modern/Space theme | Mithila Heritage/Cultural |
| Generic snack branding | Artisanal, origin-story focus |
| Shopify template | Custom-built, unique aesthetic |
| Standard colors | Madhubani color palette |

---

## Mithila/Madhubani Art Research

### Characteristics
1. **Double-line technique** - All outlines use parallel double lines
2. **No empty spaces** - Every gap filled with patterns
3. **Natural colors** - Derived from plants, minerals
4. **2D flat style** - No shading, bold outlines

### Key Motifs
| Motif | Symbolism | Web Usage |
|-------|-----------|-----------|
| **Fish (Matsya)** | Fertility, good luck | Logo accent, patterns |
| **Peacock** | Beauty, love | Hero decorations |
| **Lotus** | Purity, spirituality | Headers, dividers |
| **Sun & Moon** | Day/night, life | Light/dark mode toggle |
| **Bamboo Tree** | Prosperity | Footer, sidebars |

### Color Palette (Traditional)
| Color | Source | Meaning |
|-------|--------|---------|
| Red | Kumkum, gulmohar | Love, passion |
| Yellow | Turmeric, marigold | Knowledge, happiness |
| Green | Henna, bilva leaves | Nature, prosperity |
| Blue | Indigo plant | Divinity, calmness |
| Black | Lampblack (soot) | Strength, outlines |
| White | Rice paste | Purity, peace |

---

## Technical Constraints

### Must-Have for Indian E-commerce
- [ ] ₹ INR currency support
- [ ] Indian address format (Pincode, State)
- [ ] COD payment option (essential for India)
- [ ] UPI / Razorpay integration
- [ ] FSSAI license display (food products)
- [ ] Mobile-first responsive design
- [ ] Fast loading (Indian network conditions)

### Supabase Considerations
- Row Level Security (RLS) policies required
- Edge Functions for server-side logic
- Storage buckets for product images
- Real-time for cart updates (optional)

---

## External Resources

### Design Assets to Generate
1. Madhubani-style patterns (SVG borders, dividers)
2. Fish, peacock, lotus motif illustrations
3. Hero banner with Mithila art background
4. Product photography mockups with cultural props

### Potential Libraries
- **Supabase JS** - Database client
- **Razorpay JS** - Payment integration
- **Swiper.js** - Product carousels
- **AOS.js** - Scroll animations

---

## Learnings & Edge Cases
*To be populated during development.*
