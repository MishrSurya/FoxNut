/**
 * Supabase Client for FoxNut.co
 * Handles database operations for products, cart, and orders
 */

// Configuration - In production, these would come from environment variables
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key';

// For demo/development, use local mock data
const USE_MOCK_DATA = true;

// Mock product data (matches database schema)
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
 */
class SupabaseClient {
    constructor() {
        this.useMock = USE_MOCK_DATA;
        
        if (!this.useMock && typeof supabase !== 'undefined') {
            this.client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        }
    }

    /**
     * Fetch all active products
     */
    async getProducts(options = {}) {
        if (this.useMock) {
            let products = [...MOCK_PRODUCTS].filter(p => p.is_active);
            
            // Filter by category
            if (options.category && options.category !== 'all') {
                products = products.filter(p => p.category === options.category);
            }
            
            // Filter featured only
            if (options.featured) {
                products = products.filter(p => p.is_featured);
            }
            
            // Sort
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
        
        // Real Supabase query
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
        
        return await query;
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
        
        return { data, error };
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
        
        return { data, error };
    }

    /**
     * Submit newsletter subscription
     */
    async subscribeNewsletter(email) {
        if (this.useMock) {
            console.log('Newsletter subscription:', email);
            return { data: { email }, error: null };
        }
        
        return await this.client
            .from('newsletter_subscribers')
            .insert([{ email }]);
    }

    /**
     * Create order
     */
    async createOrder(orderData) {
        if (this.useMock) {
            const orderNumber = 'FN' + Date.now().toString().slice(-8);
            console.log('Order created:', orderNumber, orderData);
            return { data: { order_number: orderNumber, ...orderData }, error: null };
        }
        
        const orderNumber = 'FN' + Date.now().toString().slice(-8);
        
        const { data, error } = await this.client
            .from('orders')
            .insert([{
                order_number: orderNumber,
                ...orderData
            }])
            .select()
            .single();
        
        return { data, error };
    }
}

// Export singleton instance
const supabaseClient = new SupabaseClient();

// Make available globally
window.supabaseClient = supabaseClient;
window.MOCK_PRODUCTS = MOCK_PRODUCTS;
