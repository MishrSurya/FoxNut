/**
 * Main Application Script for FoxNut.co
 * Handles theme toggle, mobile menu, and common functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileMenu();
    initNewsletterForm();
    loadFeaturedProducts();
});

/**
 * Theme Toggle (Light/Dark Mode)
 */
function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    // Check for saved preference or system preference
    const savedTheme = localStorage.getItem('foxnut_theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    toggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('foxnut_theme', newTheme);

        // Add subtle animation
        toggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            toggle.style.transform = '';
        }, 300);
    });
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const menu = document.getElementById('navMenu');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        menu.classList.toggle('active');
        toggle.classList.toggle('active');

        // Animate hamburger to X
        const spans = toggle.querySelectorAll('span');
        if (toggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.remove('active');
            toggle.classList.remove('active');
        }
    });
}

/**
 * Newsletter Form
 */
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const emailInput = form.querySelector('input[type="email"]');
        const button = form.querySelector('button');
        const email = emailInput.value;

        // Disable while submitting
        button.disabled = true;
        button.textContent = 'Subscribing...';

        try {
            const { data, error } = await window.supabaseClient.subscribeNewsletter(email);

            if (error) throw error;

            // Success
            emailInput.value = '';
            button.textContent = 'Subscribed! ✓';
            button.style.background = 'var(--mithila-green)';

            setTimeout(() => {
                button.textContent = 'Subscribe';
                button.style.background = '';
                button.disabled = false;
            }, 3000);

        } catch (error) {
            console.error('Newsletter error:', error);
            button.textContent = 'Try Again';
            button.disabled = false;
        }
    });
}

/**
 * Load Featured Products on Homepage
 */
async function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    try {
        const { data: products, error } = await window.supabaseClient.getProducts({ featured: true });

        if (error) throw error;

        // Remove skeleton loaders
        container.innerHTML = '';

        // Render featured products (max 3)
        const featured = products.slice(0, 3);
        featured.forEach((product, index) => {
            container.innerHTML += createProductCard(product, index);
        });

        // Attach add to cart listeners
        attachAddToCartListeners();

    } catch (error) {
        console.error('Error loading products:', error);
        container.innerHTML = '<p class="text-center">Unable to load products. Please try again.</p>';
    }
}

/**
 * Create Product Card HTML
 */
function createProductCard(product, index = 0) {
    const discount = product.compare_at_price
        ? Math.round((1 - product.price / product.compare_at_price) * 100)
        : 0;

    return `
        <div class="product-card card fade-in" style="animation-delay: ${index * 0.1}s;">
            ${discount > 0 ? `<span class="badge">${discount}% OFF</span>` : ''}
            <a href="product-detail.html?slug=${product.slug}">
                <img src="${product.image_url}" alt="${product.name}" class="card-image" 
                     onerror="this.src='assets/images/placeholder.jpg'">
            </a>
            <div class="card-body">
                <a href="product-detail.html?slug=${product.slug}">
                    <h3 class="card-title">${product.name}</h3>
                </a>
                <p style="font-size: var(--text-sm); color: var(--text-muted); margin-bottom: var(--space-sm);">
                    ${product.short_description}
                </p>
                <div class="flex-between" style="align-items: flex-end;">
                    <div>
                        <span class="card-price">₹${product.price.toLocaleString('en-IN')}</span>
                        ${product.compare_at_price ?
            `<span class="card-price-original">₹${product.compare_at_price.toLocaleString('en-IN')}</span>`
            : ''}
                    </div>
                    <button class="btn btn-primary btn-sm add-to-cart-btn" 
                            data-product='${JSON.stringify(product).replace(/'/g, "&#39;")}'>
                        Add
                    </button>
                </div>
            </div>
        </div>
    `;
}

/**
 * Attach Add to Cart Event Listeners
 */
function attachAddToCartListeners() {
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const product = JSON.parse(btn.dataset.product);
            window.cart.addItem(product);

            // Button feedback
            const originalText = btn.textContent;
            btn.textContent = 'Added!';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
            }, 1000);
        });
    });
}

// Make functions available globally
window.createProductCard = createProductCard;
window.attachAddToCartListeners = attachAddToCartListeners;
