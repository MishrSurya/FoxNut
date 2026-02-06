-- ============================================
-- FoxNut.co Database Schema for Supabase
-- Run this SQL in Supabase SQL Editor
-- ============================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. PRODUCTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    short_description VARCHAR(500),
    price DECIMAL(10,2) NOT NULL,
    compare_at_price DECIMAL(10,2),
    sku VARCHAR(100) UNIQUE,
    weight_grams INTEGER DEFAULT 0,
    category VARCHAR(100),
    image_url TEXT,
    gallery_images TEXT[], -- Array of image URLs
    stock_quantity INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    nutritional_info JSONB, -- {protein, carbs, fat, calories per 100g}
    meta_title VARCHAR(255),
    meta_description VARCHAR(500),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 2. CUSTOMERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    auth_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 3. ADDRESSES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    address_type VARCHAR(20) DEFAULT 'shipping', -- 'billing' or 'shipping'
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    line1 VARCHAR(255) NOT NULL,
    line2 VARCHAR(255),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    country VARCHAR(100) DEFAULT 'India',
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 4. ORDERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    customer_id UUID REFERENCES customers(id),
    guest_email VARCHAR(255), -- For guest checkout
    guest_phone VARCHAR(20),
    subtotal DECIMAL(10,2) NOT NULL,
    shipping_cost DECIMAL(10,2) DEFAULT 0,
    discount DECIMAL(10,2) DEFAULT 0,
    total DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending', -- pending, confirmed, shipped, delivered, cancelled
    payment_status VARCHAR(50) DEFAULT 'pending', -- pending, paid, failed, refunded
    payment_method VARCHAR(50) DEFAULT 'cod', -- cod, razorpay, upi
    payment_id VARCHAR(255), -- Razorpay payment ID
    shipping_address JSONB NOT NULL,
    billing_address JSONB,
    tracking_number VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 5. ORDER ITEMS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    product_name VARCHAR(255) NOT NULL, -- Snapshot at time of order
    product_sku VARCHAR(100),
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 6. CART ITEMS TABLE (for logged-in users)
-- ============================================
CREATE TABLE IF NOT EXISTS cart_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id VARCHAR(255), -- For guest carts
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(session_id, product_id),
    UNIQUE(customer_id, product_id)
);

-- ============================================
-- 7. NEWSLETTER SUBSCRIBERS
-- ============================================
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    subscribed_at TIMESTAMPTZ DEFAULT NOW(),
    is_active BOOLEAN DEFAULT TRUE
);

-- ============================================
-- INDEXES for performance
-- ============================================
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_cart_session ON cart_items(session_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Products: Public read access
CREATE POLICY "Products are viewable by everyone" ON products
    FOR SELECT USING (is_active = TRUE);

-- Cart: Users can only access their own cart
CREATE POLICY "Users can manage their own cart" ON cart_items
    FOR ALL USING (
        session_id = current_setting('request.headers')::json->>'x-session-id'
        OR customer_id IN (SELECT id FROM customers WHERE auth_id = auth.uid())
    );

-- Orders: Users can only view their own orders
CREATE POLICY "Users can view their own orders" ON orders
    FOR SELECT USING (
        customer_id IN (SELECT id FROM customers WHERE auth_id = auth.uid())
    );

-- Newsletter: Anyone can subscribe
CREATE POLICY "Anyone can subscribe to newsletter" ON newsletter_subscribers
    FOR INSERT WITH CHECK (TRUE);

-- ============================================
-- SAMPLE DATA (Remove in production)
-- ============================================
INSERT INTO products (name, slug, description, short_description, price, compare_at_price, sku, weight_grams, category, is_featured, nutritional_info) VALUES
(
    'Premium Roasted Makhana',
    'premium-roasted-makhana',
    'Hand-picked from the pristine waters of Mithilanchal, our Premium Roasted Makhana is carefully roasted to perfection. Each pop carries the essence of Bihar''s rich agricultural heritage. Light, crunchy, and utterly addictive - the perfect guilt-free snack.',
    'Classic roasted fox nuts from Mithila - crunchy, healthy, irresistible',
    299.00,
    399.00,
    'FN-PRM-001',
    200,
    'Classic',
    TRUE,
    '{"protein": "9.7g", "carbs": "76.9g", "fat": "0.1g", "calories": "347", "fiber": "14.5g"}'
),
(
    'Peri Peri Makhana',
    'peri-peri-makhana',
    'Experience the fiery fusion of African spices meets Mithila tradition. Our Peri Peri Makhana brings the heat with a perfectly balanced blend of chili, garlic, and herbs. For those who dare to spice up their snacking!',
    'Spicy African-inspired flavor meets crunchy Mithila makhana',
    349.00,
    449.00,
    'FN-PRP-002',
    150,
    'Flavored',
    TRUE,
    '{"protein": "9.5g", "carbs": "75g", "fat": "1.2g", "calories": "355", "fiber": "13g"}'
),
(
    'Himalayan Pink Salt Makhana',
    'himalayan-salt-makhana',
    'Simplicity meets sophistication. We enhance our premium makhana with pure Himalayan pink salt, adding essential minerals while letting the natural nutty flavor shine through. Clean eating at its finest.',
    'Lightly salted with mineral-rich Himalayan pink salt',
    329.00,
    429.00,
    'FN-HPS-003',
    200,
    'Classic',
    FALSE,
    '{"protein": "9.7g", "carbs": "76g", "fat": "0.3g", "calories": "350", "fiber": "14g"}'
),
(
    'Cheese & Herbs Makhana',
    'cheese-herbs-makhana',
    'Indulgent yet healthy! Our Cheese & Herbs Makhana combines rich, tangy cheese powder with aromatic Italian herbs. All the flavor, none of the guilt. Movie night just got an upgrade.',
    'Creamy cheese flavor with aromatic herb seasoning',
    349.00,
    449.00,
    'FN-CHH-004',
    150,
    'Flavored',
    TRUE,
    '{"protein": "10.2g", "carbs": "74g", "fat": "2.5g", "calories": "365", "fiber": "12g"}'
),
(
    'Pudina Makhana',
    'pudina-makhana',
    'A refreshing twist on tradition. Cool, zesty pudina meets crunchy makhana for a snack that''s both invigorating and satisfying. Perfect for those hot Indian summers or anytime you need a fresh burst of flavor.',
    'Cool mint flavor - refreshing and light',
    299.00,
    379.00,
    'FN-PDN-005',
    150,
    'Flavored',
    FALSE,
    '{"protein": "9.5g", "carbs": "75.5g", "fat": "0.8g", "calories": "352", "fiber": "13.5g"}'
),
(
    'Combo Pack - Taste of Mithila',
    'combo-taste-of-mithila',
    'Can''t decide? Get them all! This special combo pack includes our bestselling Premium Roasted, Peri Peri, and Cheese & Herbs variants. The perfect introduction to the FoxNut world or a thoughtful gift for someone special.',
    'Try all three bestsellers in one box - perfect gift!',
    899.00,
    1197.00,
    'FN-CMB-006',
    500,
    'Combo',
    TRUE,
    '{"protein": "9.8g", "carbs": "75.3g", "fat": "1.3g", "calories": "355", "fiber": "13g"}'
);

-- Verify insertion
SELECT name, price, category, is_featured FROM products;
