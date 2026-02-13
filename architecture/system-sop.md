# FoxNut.co — Architecture SOP

## System Overview

FoxNut.co is a static e-commerce site (HTML/CSS/JS) backed by Supabase (Postgres + REST API).

```
┌─────────────┐     CDN Script     ┌────────────────────┐
│   Browser    │ ◄──────────────── │ @supabase/supabase  │
│  (Client)    │                   │     -js@2 (SDK)     │
│              │                   └────────────────────┘
│  index.html  │
│  products    │     REST API      ┌────────────────────┐
│  cart        │ ◄──────────────► │  Supabase Project   │
│  checkout    │                   │  iegobrubjjgbqleresix│
│  product-    │                   │                    │
│   detail     │                   │  ┌──────────────┐  │
│  about       │                   │  │  PostgreSQL   │  │
│              │                   │  │  7 tables     │  │
└──────┬───────┘                   │  │  RLS enabled  │  │
       │                           │  └──────────────┘  │
       │  localStorage             └────────────────────┘
       │  (cart persistence)
       ▼
  foxnut_cart
  foxnut_theme
```

## Data Flow

### Product Display Flow
1. Page loads → `DOMContentLoaded` fires
2. `supabase-client.js` initializes SDK with CDN `supabase` global
3. `getProducts()` queries `products` table with RLS (`is_active = TRUE`)
4. `normalizeProduct()` coerces DECIMAL strings → JavaScript numbers
5. `createProductCard()` renders HTML with ₹ price formatting
6. `attachAddToCartListeners()` binds click handlers

### Cart Flow
1. User clicks "Add to Cart" → `cart.addItem(product, qty)`
2. Cart merges or inserts item in `this.items[]`
3. `saveToStorage()` → `localStorage.setItem('foxnut_cart', JSON.stringify(items))`
4. `updateCartCount()` → updates badge in header
5. `showAddedToast()` → displays animated notification

### Checkout Flow
1. `checkout.js` loads cart from `window.cart.getItems()`
2. Renders order summary sidebar with subtotal, shipping, total
3. Form validation: name, email, phone, address, pincode
4. Pincode serviceability check (currently mock — serviceable for 8xxxxx pincodes)
5. On submit: builds order payload → `supabaseClient.createOrder()`
6. Clears cart → shows success modal with order number

## Table Relationships

```
products ──────────┐
                    │ product_id
customers ─────────┤ customer_id
  │                 ├──► order_items
  │                 │
  ├──► addresses    │
  │                 │
  └──► orders ──────┘
        │
        └──► order_items (line items snapshot)

cart_items (session-based, for future server-side cart)
newsletter_subscribers (standalone)
```

## Critical Business Rules

| Rule | Implementation | Location |
|------|---------------|----------|
| Free shipping ≥ ₹499 | `Cart.getShippingCost()` returns ₹49 if subtotal < 499, else 0 | `cart.js` L113-120 |
| Guest checkout allowed | No auth required; `guest_email`/`guest_phone` on orders | `checkout.js` |
| COD only (Phase 1) | `payment_method = 'cod'` hardcoded | `checkout.js` |
| Prices in INR | `₹` symbol + `toLocaleString('en-IN')` | All card renderers |
| Price normalization | Supabase DECIMAL → JS Number via `normalizeProduct()` | `supabase-client.js` |
| Cart persistence | localStorage key `foxnut_cart` | `cart.js` |
| Theme persistence | localStorage key `foxnut_theme` | `app.js` |

## File Map

```
FoxNut.co Web/
├── index.html              # Homepage (hero, featured products, newsletter)
├── products.html           # Shop page (grid, filters, sort)
├── product-detail.html     # Single product (nutrition, qty, add-to-cart)
├── cart.html                # Shopping cart (items, summary)
├── checkout.html            # Checkout form (shipping, payment, order)
├── about.html               # Brand story (Mithila heritage)
├── css/
│   ├── style.css            # Design system (tokens, components, dark mode)
│   ├── products.css         # Products page styles
│   ├── cart.css             # Cart page styles
│   ├── checkout.css         # Checkout page styles
│   └── about.css            # About page styles
├── js/
│   ├── supabase-client.js   # DB client (live + mock fallback)
│   ├── cart.js              # Cart class (localStorage, CRUD, toast)
│   ├── app.js               # Common (theme, menu, newsletter, product cards)
│   ├── products.js          # Products page (filters, sort)
│   └── checkout.js          # Checkout (validation, payment, order submit)
├── assets/images/
│   ├── favicon.svg          # Lotus/makhana favicon
│   ├── fish-motif.svg       # Madhubani fish decoration
│   └── peacock-motif.svg    # Madhubani peacock decoration
└── architecture/
    ├── database-schema.sql  # Full Supabase schema (tables, RLS, sample data)
    └── system-sop.md        # THIS FILE
```

## Edge Cases & Known Limitations

1. **No auth** — all operations are anonymous via anon key + RLS
2. **Pincode check is mock** — `8xxxxx` pincodes pass, others fail
3. **No image upload** — product images use `image_url` text field
4. **Cart is client-side only** — `cart_items` table exists but unused
5. **No stock management** — `stock_quantity` exists but unchecked on purchase
6. **Order number collisions** — `'FN' + Date.now().slice(-8)` — low probability but not guaranteed unique
