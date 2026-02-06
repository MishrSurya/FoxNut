/**
 * Cart Module for FoxNut.co
 * Handles shopping cart functionality with localStorage persistence
 */

class Cart {
    constructor() {
        this.storageKey = 'foxnut_cart';
        this.items = this.loadFromStorage();
        this.updateCartCount();
    }

    /**
     * Load cart from localStorage
     */
    loadFromStorage() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error('Error loading cart:', e);
            return [];
        }
    }

    /**
     * Save cart to localStorage
     */
    saveToStorage() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.items));
        } catch (e) {
            console.error('Error saving cart:', e);
        }
    }

    /**
     * Add item to cart
     */
    addItem(product, quantity = 1) {
        const existingIndex = this.items.findIndex(item => item.id === product.id);

        if (existingIndex > -1) {
            this.items[existingIndex].quantity += quantity;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image_url: product.image_url,
                slug: product.slug,
                weight_grams: product.weight_grams,
                quantity: quantity
            });
        }

        this.saveToStorage();
        this.updateCartCount();
        this.showAddedToast(product.name);

        return this.items;
    }

    /**
     * Remove item from cart
     */
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToStorage();
        this.updateCartCount();
        return this.items;
    }

    /**
     * Update item quantity
     */
    updateQuantity(productId, quantity) {
        if (quantity <= 0) {
            return this.removeItem(productId);
        }

        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
            this.saveToStorage();
            this.updateCartCount();
        }

        return this.items;
    }

    /**
     * Get all cart items
     */
    getItems() {
        return this.items;
    }

    /**
     * Get cart item count
     */
    getItemCount() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    /**
     * Calculate subtotal
     */
    getSubtotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    /**
     * Calculate shipping cost
     * Free shipping over ₹499
     */
    getShippingCost() {
        const subtotal = this.getSubtotal();
        return subtotal >= 499 ? 0 : 49;
    }

    /**
     * Calculate total
     */
    getTotal() {
        return this.getSubtotal() + this.getShippingCost();
    }

    /**
     * Clear cart
     */
    clear() {
        this.items = [];
        this.saveToStorage();
        this.updateCartCount();
    }

    /**
     * Update cart count badge in header
     */
    updateCartCount() {
        const countElements = document.querySelectorAll('#cartCount, .cart-count');
        const count = this.getItemCount();

        countElements.forEach(el => {
            el.textContent = count;
            el.style.display = count > 0 ? 'flex' : 'none';
        });
    }

    /**
     * Show "Added to cart" toast notification
     */
    showAddedToast(productName) {
        // Remove existing toast
        const existingToast = document.querySelector('.cart-toast');
        if (existingToast) {
            existingToast.remove();
        }

        // Create toast
        const toast = document.createElement('div');
        toast.className = 'cart-toast';
        toast.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span><strong>${productName}</strong> added to cart!</span>
            <a href="cart.html" class="toast-link">View Cart</a>
        `;

        // Add styles
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--mithila-green, #2E7D32);
            color: white;
            padding: 16px 20px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;

        document.body.appendChild(toast);

        // Add animation keyframes if not exists
        if (!document.querySelector('#toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                .cart-toast .toast-link {
                    color: white;
                    text-decoration: underline;
                    margin-left: 8px;
                }
            `;
            document.head.appendChild(style);
        }

        // Auto-remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    /**
     * Render cart items in cart page
     */
    renderCartItems() {
        const container = document.getElementById('cartItems');
        const emptyCart = document.getElementById('emptyCart');
        const summary = document.getElementById('cartSummary');

        if (!container) return;

        if (this.items.length === 0) {
            container.innerHTML = '';
            if (emptyCart) emptyCart.classList.remove('hidden');
            if (summary) summary.classList.add('hidden');
            return;
        }

        if (emptyCart) emptyCart.classList.add('hidden');
        if (summary) summary.classList.remove('hidden');

        container.innerHTML = this.items.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image_url}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="cart-item-weight">${item.weight_grams}g</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="qty-btn qty-minus" data-id="${item.id}">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn qty-plus" data-id="${item.id}">+</button>
                </div>
                <div class="cart-item-price">
                    ₹${(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
                <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            </div>
        `).join('');

        // Update summary
        this.updateCartSummary();

        // Attach event listeners
        this.attachCartEventListeners();
    }

    /**
     * Update cart summary totals
     */
    updateCartSummary() {
        const subtotal = this.getSubtotal();
        const shipping = this.getShippingCost();
        const total = this.getTotal();

        const subtotalEl = document.getElementById('cartSubtotal');
        const shippingEl = document.getElementById('cartShipping');
        const totalEl = document.getElementById('cartTotal');

        if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
        if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
        if (totalEl) totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
    }

    /**
     * Attach event listeners to cart items
     */
    attachCartEventListeners() {
        // Quantity buttons
        document.querySelectorAll('.qty-minus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                const item = this.items.find(i => i.id === id);
                if (item) {
                    this.updateQuantity(id, item.quantity - 1);
                    this.renderCartItems();
                }
            });
        });

        document.querySelectorAll('.qty-plus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                const item = this.items.find(i => i.id === id);
                if (item) {
                    this.updateQuantity(id, item.quantity + 1);
                    this.renderCartItems();
                }
            });
        });

        // Remove buttons
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                this.removeItem(id);
                this.renderCartItems();
            });
        });
    }
}

// Create global cart instance
const cart = new Cart();
window.cart = cart;

// Initialize cart items on cart page
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('cartItems')) {
        cart.renderCartItems();
    }
});
