# FoxNut.co — Premium Makhana from Mithilanchal

![FoxNut Logo](assets/images/favicon.svg)

A high-converting e-commerce website celebrating **Mithila heritage** through Madhubani-inspired design.

## 🦊 About

FoxNut.co is a premium makhana (fox nuts) e-commerce platform targeting the Indian market. The website features:

- **Mithila/Madhubani Art Theme** — Vibrant colors and traditional patterns
- **Light & Dark Mode** — Sun/Moon toggle honoring tradition
- **Responsive Design** — Mobile-first for Indian audiences
- **E-commerce Ready** — Cart, checkout, order management

## 🎨 Design System

### Color Palette
| Color | Hex | Meaning |
|-------|-----|---------|
| Vermillion Red | `#E23D28` | Love, passion |
| Turmeric Yellow | `#F9A825` | Knowledge, happiness |
| Lotus Green | `#2E7D32` | Nature, prosperity |
| Indigo Blue | `#1565C0` | Divinity, calmness |

### Typography
- **Display:** Outfit (bold, headings)
- **Body:** Inter (clean, readable)
- **Accent:** Noto Serif Devanagari (Hindi text)

## 🛠️ Tech Stack

- **Frontend:** Vanilla HTML, CSS, JavaScript
- **Backend:** Supabase (Database, Auth, Storage)
- **Styling:** Custom CSS with Mithila design tokens
- **Hosting:** GitHub Pages / Any static host

## 📁 Project Structure

```
FoxNut.co Web/
├── index.html          # Homepage
├── products.html       # Product listing
├── product-detail.html # Product detail page
├── cart.html           # Shopping cart
├── checkout.html       # Checkout flow
├── about.html          # Brand story
├── css/
│   ├── style.css       # Main design system
│   ├── products.css    # Products page
│   ├── cart.css        # Cart page
│   ├── checkout.css    # Checkout page
│   └── about.css       # About page
├── js/
│   ├── supabase-client.js  # Database client
│   ├── cart.js             # Cart functionality
│   ├── app.js              # Main app logic
│   ├── products.js         # Products page
│   └── checkout.js         # Checkout page
├── assets/
│   ├── images/         # Product images, icons
│   └── patterns/       # Madhubani SVG patterns
└── architecture/
    └── system-sop.md   # Architecture SOPs
```

## 🚀 Getting Started

### 1. Clone Repository
```bash
git clone https://github.com/MishrSurya/FoxNut.git
cd FoxNut
```

### 2. Configure Supabase
1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Run `architecture/database-schema.sql` in SQL Editor
3. Copy your project URL and anon key
4. Update `js/supabase-client.js` configuration

### 3. Run Locally
```bash
# Using Python
python -m http.server 8080

# Using Node.js
npx serve
```

Visit `http://localhost:8080`

## 📦 Features

- ✅ Product catalog with filtering & sorting
- ✅ Shopping cart with localStorage persistence
- ✅ Checkout with Indian address format
- ✅ COD & UPI payment options
- ✅ Dark/Light theme toggle
- ✅ Mobile-responsive design
- ✅ Newsletter subscription
- ✅ Trust badges & FSSAI display
- ✅ Animated gradient hero (21st.dev inspired)
- ✅ Infinite-scroll marquee trust bar
- ✅ Customer testimonials section
- ✅ Glassmorphism & glow hover effects
- ✅ Backdrop blur navigation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is proprietary. All rights reserved.

---

Made with ❤️ in Mithilanchal
