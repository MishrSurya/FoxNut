/**
 * Checkout Page Script for FoxNut.co
 * Handles checkout form, validation, and order submission
 */

document.addEventListener('DOMContentLoaded', () => {
    initCheckoutPage();
});

/**
 * Initialize checkout page
 */
function initCheckoutPage() {
    // Redirect if cart is empty
    if (window.cart.getItems().length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    renderOrderSummary();
    initFormValidation();
    initPincodeCheck();
    initPaymentMethodToggle();
    initFormSubmission();
}

/**
 * Render order summary sidebar
 */
function renderOrderSummary() {
    const itemsContainer = document.getElementById('orderItems');
    const items = window.cart.getItems();

    if (!itemsContainer) return;

    itemsContainer.innerHTML = items.map(item => `
        <div class="order-item flex gap-md" style="margin-bottom: var(--space-md);">
            <img src="${item.image_url}" alt="${item.name}" 
                 style="width: 60px; height: 60px; object-fit: cover; border-radius: var(--radius-sm);"
                 onerror="this.src='assets/images/placeholder.jpg'">
            <div class="flex-1">
                <p style="font-weight: 500; margin-bottom: 4px;">${item.name}</p>
                <p style="font-size: var(--text-sm); color: var(--text-muted);">
                    Qty: ${item.quantity} × ₹${item.price}
                </p>
            </div>
            <p style="font-weight: 600;">₹${(item.price * item.quantity).toLocaleString('en-IN')}</p>
        </div>
    `).join('');

    // Update totals
    updateOrderTotals();
}

/**
 * Update order totals
 */
function updateOrderTotals() {
    const subtotal = window.cart.getSubtotal();
    const shipping = window.cart.getShippingCost();
    const total = window.cart.getTotal();

    const subtotalEl = document.getElementById('summarySubtotal');
    const shippingEl = document.getElementById('summaryShipping');
    const totalEl = document.getElementById('summaryTotal');

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
    if (totalEl) totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
}

/**
 * Initialize form validation
 */
function initFormValidation() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    // Phone validation (Indian format)
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            // Allow only digits, +, and spaces
            e.target.value = e.target.value.replace(/[^\d+\s]/g, '');
        });
    }

    // Pincode validation (6 digits)
    const pincodeInput = document.getElementById('pincode');
    if (pincodeInput) {
        pincodeInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6);
        });
    }
}

/**
 * Initialize pincode serviceability check
 */
function initPincodeCheck() {
    const pincodeInput = document.getElementById('pincode');
    const statusEl = document.getElementById('pincodeStatus');

    if (!pincodeInput || !statusEl) return;

    // Debounced check
    let timeout;
    pincodeInput.addEventListener('input', () => {
        clearTimeout(timeout);

        if (pincodeInput.value.length === 6) {
            statusEl.textContent = 'Checking...';
            statusEl.style.color = 'var(--text-muted)';

            timeout = setTimeout(() => {
                // Mock serviceability check
                // In production, this would call a shipping API
                const serviceable = checkPincodeServiceability(pincodeInput.value);

                if (serviceable) {
                    statusEl.textContent = '✓ Delivery available';
                    statusEl.style.color = 'var(--mithila-green)';
                } else {
                    statusEl.textContent = '✗ Not serviceable';
                    statusEl.style.color = 'var(--mithila-red)';
                }
            }, 500);
        } else {
            statusEl.textContent = '';
        }
    });
}

/**
 * Check pincode serviceability (mock)
 */
function checkPincodeServiceability(pincode) {
    // Mock: All pincodes starting with 1-8 are serviceable
    // In production, integrate with shipping partner API
    const firstDigit = parseInt(pincode[0]);
    return firstDigit >= 1 && firstDigit <= 8;
}

/**
 * Initialize payment method toggle
 */
function initPaymentMethodToggle() {
    const paymentOptions = document.querySelectorAll('input[name="paymentMethod"]');

    paymentOptions.forEach(option => {
        option.addEventListener('change', () => {
            // Update visual state
            document.querySelectorAll('.payment-option').forEach(el => {
                el.classList.remove('selected');
            });
            option.closest('.payment-option').classList.add('selected');
        });
    });
}

/**
 * Initialize form submission
 */
function initFormSubmission() {
    const form = document.getElementById('checkoutForm');
    const submitBtn = document.getElementById('placeOrderBtn');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate form
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Disable button
        submitBtn.disabled = true;
        submitBtn.textContent = 'Placing Order...';

        try {
            // Collect form data
            const formData = new FormData(form);
            const cartItems = window.cart.getItems();

            const orderData = {
                guest_email: formData.get('email'),
                guest_phone: formData.get('phone'),
                subtotal: window.cart.getSubtotal(),
                shipping_cost: window.cart.getShippingCost(),
                total: window.cart.getTotal(),
                payment_method: formData.get('paymentMethod'),
                notes: formData.get('notes'),
                shipping_address: {
                    first_name: formData.get('firstName'),
                    last_name: formData.get('lastName'),
                    line1: formData.get('address1'),
                    line2: formData.get('address2'),
                    city: formData.get('city'),
                    state: formData.get('state'),
                    pincode: formData.get('pincode'),
                    country: 'India'
                },
                items: cartItems.map(item => ({
                    product_id: item.id,
                    product_name: item.name,
                    quantity: item.quantity,
                    unit_price: item.price,
                    total: item.price * item.quantity
                }))
            };

            // Submit order
            const { data, error } = await window.supabaseClient.createOrder(orderData);

            if (error) throw error;

            // Clear cart
            window.cart.clear();

            // Show success modal
            showSuccessModal(data.order_number);

        } catch (error) {
            console.error('Order error:', error);
            alert('There was an error placing your order. Please try again.');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Place Order';
        }
    });
}

/**
 * Show order success modal
 */
function showSuccessModal(orderNumber) {
    const modal = document.getElementById('successModal');
    const orderNumberEl = document.getElementById('orderNumber');

    if (!modal) {
        // Fallback if modal doesn't exist
        alert(`Order placed successfully! Order number: ${orderNumber}`);
        window.location.href = 'index.html';
        return;
    }

    if (orderNumberEl) {
        orderNumberEl.textContent = orderNumber;
    }

    modal.classList.remove('hidden');
    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;

    const content = modal.querySelector('.modal-content');
    if (content) {
        content.style.cssText = `
            background: var(--bg-card);
            padding: var(--space-2xl);
            border-radius: var(--radius-lg);
            max-width: 400px;
            width: 90%;
        `;
    }

    const successIcon = modal.querySelector('.success-icon');
    if (successIcon) {
        successIcon.style.cssText = `
            width: 80px;
            height: 80px;
            background: var(--mithila-green);
            color: white;
            font-size: 2rem;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto var(--space-lg);
        `;
    }
}
