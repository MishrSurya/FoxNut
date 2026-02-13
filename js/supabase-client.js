/**
 * Supabase Client for FoxNut.co
 * Handles database operations for products, cart, and orders
 * 
 * Phase 2: Link — Now connected to live Supabase
 */

// Live Supabase credentials
const SUPABASE_URL = 'https://iegobrubjjgbqleresix.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImllZ29icnViampnYnFsZXJlc2l4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAzMjk3MDEsImV4cCI6MjA4NTkwNTcwMX0.eF2kfYIzqR6zdC0K8nK7OuodZSsHw6KnAvit11izvNU';

// Set to false to use live Supabase, true for offline dev with mock data
const USE_MOCK_DATA = false;

// Mock product data (fallback for offline development)
const MOCK_PRODUCTS = [
    {
        id: '1',
        name: 'Premium Roasted Makhana',
        slug: 'premium-roasted-makhana',
        description: 'Hand-picked from the pristine waters of Mithilanchal, our Premium Roasted Makhana is carefully roasted to perfection.',
        short_description: 'Classic roasted fox nuts from Mithila - crunchy, healthy, irresistible',
        price: 299,
        compare_at_price: 399,
        sku: 'FN-PRM-001',
        weight_grams: 200,
        category: 'Classic',
        image_url: 'assets/images/product-classic.jpg',
        stock_quantity: 100,
        is_featured: true,
        is_active: true,
        nutritional_info: { protein: '9.7g', carbs: '76.9g', fat: '0.1g', calories: '347', fiber: '14.5g' }
    },
    {
        id: '2',
        name: 'Peri Peri Makhana',
        slug: 'peri-peri-makhana',
        description: 'Experience the fiery fusion of African spices meets Mithila tradition.',
        short_description: 'Spicy African-inspired flavor meets crunchy Mithila makhana',
        price: 349,
        compare_at_price: 449,
        sku: 'FN-PRP-002',
        weight_grams: 150,
        category: 'Flavored',
        image_url: 'assets/images/product-periperi.jpg',
        stock_quantity: 80,
        is_featured: true,
        is_active: true,
        nutritional_info: { protein: '9.5g', carbs: '75g', fat: '1.2g', calories: '355', fiber: '13g' }
    },
    {
        id: '3',
        name: 'Himalayan Pink Salt Makhana',
        slug: 'himalayan-salt-makhana',
        description: 'Simplicity meets sophistication with pure Himalayan pink salt.',
        short_description: 'Lightly salted with mineral-rich Himalayan pink salt',
        price: 329,
        compare_at_price: 429,
        sku: 'FN-HPS-003',
        weight_grams: 200,
        category: 'Classic',
        image_url: 'assets/images/product-salt.jpg',
        stock_quantity: 60,
        is_featured: false,
        is_active: true,
        nutritional_info: { protein: '9.7g', carbs: '76g', fat: '0.3g', calories: '350', fiber: '14g' }
    },
    {
        id: '4',
        name: 'Cheese & Herbs Makhana',
        slug: 'cheese-herbs-makhana',
        description: 'Indulgent yet healthy! Rich cheese powder with aromatic Italian herbs.',
        short_description: 'Creamy cheese flavor with aromatic herb seasoning',
        price: 349,
        compare_at_price: 449,
        sku: 'FN-CHH-004',
        weight_grams: 150,
        category: 'Flavored',
        image_url: 'assets/images/product-cheese.jpg',
        stock_quantity: 75,
        is_featured: true,
        is_active: true,
        nutritional_info: { protein: '10.2g', carbs: '74g', fat: '2.5g', calories: '365', fiber: '12g' }
    },
    {
        id: '5',
        name: 'Pudina Makhana',
        slug: 'pudina-makhana',
        description: 'A refreshing twist on tradition with cool, zesty pudina.',
        short_description: 'Cool mint flavor - refreshing and light',
        price: 299,
        compare_at_price: 379,
        sku: 'FN-PDN-005',
        weight_grams: 150,
        category: 'Flavored',
        image_url: 'assets/images/product-pudina.jpg',
        stock_quantity: 50,
        is_featured: false,
        is_active: true,
        nutritional_info: { protein: '9.5g', carbs: '75.5g', fat: '0.8g', calories: '352', fiber: '13.5g' }
    },
    {
        id: '6',
        name: 'Combo Pack - Taste of Mithila',
        slug: 'combo-taste-of-mithila',
        description: 'Try all three bestsellers in one box - the perfect gift!',
        short_description: 'Try all three bestsellers in one box - perfect gift!',
        price: 899,
        compare_at_price: 1197,
        sku: 'FN-CMB-006',
        weight_grams: 500,
        category: 'Combo',
        image_url: 'assets/images/product-combo.jpg',
        stock_quantity: 40,
        is_featured: true,
        is_active: true,
        nutritional_info: { protein: '9.8g', carbs: '75.3g', fat: '1.3g', calories: '355', fiber: '13g' }
    }
];

/**
 * Supabase Client Class
 * Automatically falls back to mock data if Supabase SDK fails to load
 */
class SupabaseClient {
    constructor() {
        this.useMock = USE_MOCK_DATA;
        this.client = null;

        if (!this.useMock) {
            try {
                if (typeof supabase !== 'undefined' && supabase.createClient) {
                    this.client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
                    console.log('✅ Supabase connected:', SUPABASE_URL);
                } else {
                    console.warn('⚠️ Supabase SDK not loaded. Falling back to mock data.');
                    this.useMock = true;
                }
            } catch (err) {
                console.warn('⚠️ Supabase init failed:', err.message, '— using mock data');
                this.useMock = true;
            }
        } else {
            console.log('ℹ️ Running in mock mode (USE_MOCK_DATA = true)');
        }
    }

    /**
     * Normalize product data from Supabase
     * DECIMAL columns come back as strings — coerce to numbers
     */
    normalizeProduct(product) {
        if (!product) return product;
        return {
            ...product,
            price: Number(product.price),
            compare_at_price: product.compare_at_price ? Number(product.compare_at_price) : null,
            weight_grams: Number(product.weight_grams || 0),
            stock_quantity: Number(product.stock_quantity || 0)
        };
    }

    /**
     * Fetch all active products
     */
    async getProducts(options = {}) {
        if (this.useMock) {
            let products = [...MOCK_PRODUCTS].filter(p => p.is_active);

            if (options.category && options.category !== 'all') {
                products = products.filter(p => p.category === options.category);
            }
            if (options.featured) {
                products = products.filter(p => p.is_featured);
            }
            if (options.sort) {
                switch (options.sort) {
                    case 'price-low':
                        products.sort((a, b) => a.price - b.price);
                        break;
                    case 'price-high':
                        products.sort((a, b) => b.price - a.price);
                        break;
                    case 'name':
                        products.sort((a, b) => a.name.localeCompare(b.name));
                        break;
                }
            }
            return { data: products, error: null };
        }

        // Live Supabase query
        let query = this.client
            .from('products')
            .select('*')
            .eq('is_active', true);

        if (options.category && options.category !== 'all') {
            query = query.eq('category', options.category);
        }
        if (options.featured) {
            query = query.eq('is_featured', true);
        }
        if (options.sort) {
            switch (options.sort) {
                case 'price-low':
                    query = query.order('price', { ascending: true });
                    break;
                case 'price-high':
                    query = query.order('price', { ascending: false });
                    break;
                case 'name':
                    query = query.order('name');
                    break;
            }
        }

        const { data, error } = await query;
        if (error) {
            console.error('Supabase getProducts error:', error);
        }
        return { data: data ? data.map(p => this.normalizeProduct(p)) : data, error };
    }

    /**
     * Fetch single product by slug
     */
    async getProductBySlug(slug) {
        if (this.useMock) {
            const product = MOCK_PRODUCTS.find(p => p.slug === slug);
            return { data: product || null, error: product ? null : 'Not found' };
        }

        const { data, error } = await this.client
            .from('products')
            .select('*')
            .eq('slug', slug)
            .single();

        return { data: this.normalizeProduct(data), error };
    }

    /**
     * Fetch single product by ID
     */
    async getProductById(id) {
        if (this.useMock) {
            const product = MOCK_PRODUCTS.find(p => p.id === id);
            return { data: product || null, error: product ? null : 'Not found' };
        }

        const { data, error } = await this.client
            .from('products')
            .select('*')
            .eq('id', id)
            .single();

        return { data: this.normalizeProduct(data), error };
    }

    /**
     * Submit newsletter subscription
     */
    async subscribeNewsletter(email) {
        if (this.useMock) {
            console.log('Newsletter subscription (mock):', email);
            return { data: { email }, error: null };
        }

        const { data, error } = await this.client
            .from('newsletter_subscribers')
            .insert([{ email }])
            .select()
            .single();

        if (error) {
            console.error('Newsletter subscription error:', error);
        }
        return { data, error };
    }

    /**
     * Create order
     */
    async createOrder(orderData) {
        const orderNumber = 'FN' + Date.now().toString().slice(-8);

        if (this.useMock) {
            console.log('Order created (mock):', orderNumber, orderData);
            return { data: { order_number: orderNumber, ...orderData }, error: null };
        }

        const { data, error } = await this.client
            .from('orders')
            .insert([{
                order_number: orderNumber,
                ...orderData
            }])
            .select()
            .single();

        if (error) {
            console.error('Order creation error:', error);
        }
        return { data, error };
    }

    /**
     * Create order items (linked to an order)
     */
    async createOrderItems(orderId, items) {
        if (this.useMock) {
            console.log('Order items created (mock):', orderId, items);
            return { data: items, error: null };
        }

        const orderItems = items.map(item => ({
            order_id: orderId,
            product_id: item.product_id,
            product_name: item.product_name,
            product_sku: item.product_sku || null,
            quantity: item.quantity,
            unit_price: item.unit_price,
            total: item.quantity * item.unit_price
        }));

        const { data, error } = await this.client
            .from('order_items')
            .insert(orderItems)
            .select();

        if (error) {
            console.error('Order items creation error:', error);
        }
        return { data, error };
    }
}

// Export singleton instance
const supabaseClient = new SupabaseClient();

// Make available globally
window.supabaseClient = supabaseClient;
window.MOCK_PRODUCTS = MOCK_PRODUCTS;
