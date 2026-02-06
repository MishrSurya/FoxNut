/**
 * Products Page Script for FoxNut.co
 * Handles product grid, filtering, and sorting
 */

document.addEventListener('DOMContentLoaded', () => {
    initProductsPage();
});

let allProducts = [];
let currentFilter = 'all';
let currentSort = 'featured';

/**
 * Initialize products page
 */
async function initProductsPage() {
    await loadAllProducts();
    initFilters();
    initSort();
}

/**
 * Load all products from Supabase
 */
async function loadAllProducts() {
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('emptyState');

    if (!grid) return;

    try {
        const { data, error } = await window.supabaseClient.getProducts();

        if (error) throw error;

        allProducts = data;
        renderProducts(allProducts);

    } catch (error) {
        console.error('Error loading products:', error);
        grid.innerHTML = '<p class="text-center" style="grid-column: 1/-1;">Unable to load products.</p>';
    }
}

/**
 * Render products to grid
 */
function renderProducts(products) {
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('emptyState');

    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    grid.innerHTML = products.map((product, index) =>
        window.createProductCard(product, index)
    ).join('');

    window.attachAddToCartListeners();
}

/**
 * Initialize category filter buttons
 */
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Apply filter
            currentFilter = btn.dataset.category;
            applyFiltersAndSort();
        });
    });
}

/**
 * Initialize sort dropdown
 */
function initSort() {
    const sortSelect = document.getElementById('sortSelect');

    if (!sortSelect) return;

    sortSelect.addEventListener('change', () => {
        currentSort = sortSelect.value;
        applyFiltersAndSort();
    });
}

/**
 * Apply current filters and sort
 */
function applyFiltersAndSort() {
    let filtered = [...allProducts];

    // Apply category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }

    // Apply sort
    switch (currentSort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'featured':
        default:
            // Featured first, then by id
            filtered.sort((a, b) => {
                if (a.is_featured === b.is_featured) return 0;
                return a.is_featured ? -1 : 1;
            });
            break;
    }

    renderProducts(filtered);
}
