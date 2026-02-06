# 📜 Gemini.md - Project Constitution

> *This is LAW. Contains data schemas, behavioral rules, and architectural invariants.*

---

## 🎯 North Star
**Create a high-converting Mithila-themed e-commerce website for FoxNut, targeting Indian audience, showcasing the rich culture of Mithilanchal through Madhubani art aesthetics.**

---

## 🎨 Design Identity: Mithila Heritage

### Color Palette (Inspired by Madhubani Art)
| Color | Hex (Light) | Hex (Dark) | Symbolism |
|-------|-------------|------------|-----------|
| **Vermillion Red** | `#E23D28` | `#C62828` | Love, marriage, vitality |
| **Turmeric Yellow** | `#F9A825` | `#FFB300` | Knowledge, warmth, prosperity |
| **Lotus Green** | `#2E7D32` | `#43A047` | Nature, fertility, growth |
| **Indigo Blue** | `#1565C0` | `#1976D2` | Divinity, calmness |
| **Lampblack** | `#212121` | `#37474F` | Strength, outlines |
| **Rice White** | `#FAFAFA` | `#ECEFF1` | Purity, peace |

### Design Principles
1. **Double-line borders** - Signature Madhubani technique
2. **No empty spaces** - Fill with floral/geometric patterns
3. **Key motifs:** Fish (fertility), Peacock (beauty), Lotus (purity), Sun-Moon
4. **Hand-drawn aesthetic** - Organic, artisanal feel
5. **Light & Dark modes** - Both honoring traditional colors

---

## 📊 Data Schema

### Product Schema
```json
{
  "id": "uuid",
  "name": "string",
  "slug": "string",
  "description": "text",
  "price": "decimal",
  "compare_at_price": "decimal | null",
  "sku": "string",
  "weight_grams": "integer",
  "category": "string",
  "images": ["url"],
  "stock_quantity": "integer",
  "is_featured": "boolean",
  "is_active": "boolean",
  "meta_title": "string",
  "meta_description": "string",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

### Customer Schema
```json
{
  "id": "uuid",
  "email": "string",
  "phone": "string",
  "first_name": "string",
  "last_name": "string",
  "password_hash": "string",
  "addresses": [{
    "id": "uuid",
    "type": "billing | shipping",
    "line1": "string",
    "line2": "string",
    "city": "string",
    "state": "string",
    "pincode": "string",
    "is_default": "boolean"
  }],
  "created_at": "timestamp"
}
```

### Order Schema
```json
{
  "id": "uuid",
  "order_number": "string",
  "customer_id": "uuid",
  "items": [{
    "product_id": "uuid",
    "quantity": "integer",
    "unit_price": "decimal",
    "total": "decimal"
  }],
  "subtotal": "decimal",
  "shipping_cost": "decimal",
  "discount": "decimal",
  "total": "decimal",
  "status": "pending | confirmed | shipped | delivered | cancelled",
  "payment_status": "pending | paid | failed | refunded",
  "payment_method": "cod | razorpay | upi",
  "shipping_address": "object",
  "billing_address": "object",
  "tracking_number": "string | null",
  "notes": "text",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

### Cart Schema
```json
{
  "id": "uuid",
  "session_id": "string",
  "customer_id": "uuid | null",
  "items": [{
    "product_id": "uuid",
    "quantity": "integer"
  }],
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

---

## 🔌 Integrations

| Service | Purpose | Key Status |
|---------|---------|------------|
| **Supabase** | Database + Auth + Storage | ✅ API Key Provided |
| **GitHub** | Version Control | ✅ Repo Ready |
| **Razorpay** | Payment Gateway | ⏳ To be configured |

---

## 📍 Source of Truth
**Supabase PostgreSQL Database** - All products, orders, customers, and inventory data.

---

## 📦 Delivery Payload
1. **GitHub Repository:** `https://github.com/MishrSurya/FoxNut.git`
2. **Supabase Project:** Database tables, RLS policies, storage buckets

---

## ⚖️ Behavioral Rules

### Do's
- Target **Indian audience** (₹ currency, Indian addresses, local payment methods)
- Emphasize **Mithilanchal heritage** and **health benefits**
- Use **authentic Madhubani-inspired visuals**
- Optimize for **mobile-first** (70%+ Indian traffic is mobile)
- Include **trust signals** (FSSAI, delivery info, reviews)
- Support **COD + UPI + Razorpay**

### Don'ts
- ❌ No generic snack-bar aesthetic (differentiate from competitors)
- ❌ No overuse of neon/tech colors (stay earthy, traditional)
- ❌ No complex multi-step checkout (single-page preferred)
- ❌ No missing pincode serviceability checks

---

## 🏛️ Architectural Invariants
1. All tools must be deterministic Python scripts
2. Environment variables/tokens stored in `.env`
3. Temporary files go in `.tmp/`
4. Logic SOPs live in `architecture/`
5. Update SOP before updating code
6. **Frontend:** Next.js or vanilla HTML/CSS/JS
7. **Backend:** Supabase (Auth, Database, Storage, Edge Functions)
8. **Styling:** Custom CSS with Mithila design system

---

## 🔧 Maintenance Log
| Date | Change | Reason |
|------|--------|--------|
| 2026-02-06 | Initial schema created | Project kickoff |
