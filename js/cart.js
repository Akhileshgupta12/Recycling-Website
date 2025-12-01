// Cart Page JavaScript

let appliedDiscount = 0;

// Initialize Cart
document.addEventListener('DOMContentLoaded', function() {
    displayCart();
});

// Display Cart
function displayCart() {
    const cartContainer = document.getElementById('cartItems');
    
    if (cartItems.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some eco-friendly products to get started!</p>
                <a href="marketplace.html" class="btn btn-primary">
                    <i class="fas fa-store"></i> Browse Products
                </a>
            </div>
        `;
        updateCartSummary();
        return;
    }
    
    cartContainer.innerHTML = cartItems.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                ${item.image}
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p class="cart-item-category">${item.category}</p>
                <p class="cart-item-price">₹${item.price}</p>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})">
                        <i class="fas fa-minus"></i>
                    </button>
                    <input type="number" class="quantity-input" value="${item.quantity}" 
                           onchange="updateCartQuantity('${item.id}', this.value)" min="1">
                    <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
            <div class="cart-item-actions">
                <button class="btn-remove" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
                <strong style="color: var(--dark-color); font-size: 1.25rem;">
                    ₹${(item.price * item.quantity).toFixed(2)}
                </strong>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

// Update Cart Summary
function updateCartSummary() {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 0;
    const discount = appliedDiscount;
    const total = subtotal + shipping - discount;
    
    document.getElementById('subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : formatCurrency(shipping);
    document.getElementById('discount').textContent = '-' + formatCurrency(discount);
    document.getElementById('total').textContent = formatCurrency(total);
    document.getElementById('checkoutTotal').textContent = formatCurrency(total);
}

// Apply Coupon
function applyCoupon() {
    const code = document.getElementById('couponCode').value.trim().toUpperCase();
    
    if (!code) {
        alert('Please enter a coupon code');
        return;
    }
    
    const coupons = JSON.parse(localStorage.getItem('coupons')) || [];
    const coupon = coupons.find(c => c.code === code);
    
    if (!coupon) {
        alert('Invalid coupon code!');
        return;
    }
    
    const expiryDate = new Date(coupon.expiresAt);
    if (expiryDate < new Date()) {
        alert('This coupon has expired!');
        return;
    }
    
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    appliedDiscount = (subtotal * coupon.discount) / 100;
    
    showNotification(`Coupon applied! You saved ${coupon.discount}%`, 'success');
    updateCartSummary();
}

// Proceed to Checkout
function proceedToCheckout() {
    if (cartItems.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    if (!currentUser) {
        alert('Please login to proceed to checkout!');
        openLoginModal();
        return;
    }
    
    // Pre-fill checkout form
    document.getElementById('checkoutName').value = currentUser.name;
    document.getElementById('checkoutPhone').value = currentUser.phone || '';
    document.getElementById('checkoutAddress').value = currentUser.address || '';
    
    document.getElementById('checkoutModal').style.display = 'block';
}

// Close Checkout Modal
function closeCheckoutModal() {
    document.getElementById('checkoutModal').style.display = 'none';
}

// Handle Checkout
function handleCheckout(event) {
    event.preventDefault();
    
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal - appliedDiscount;
    
    const order = {
        id: 'order_' + Date.now(),
        userId: currentUser.id,
        userName: currentUser.name,
        items: [...cartItems],
        subtotal: subtotal,
        discount: appliedDiscount,
        totalAmount: total,
        shippingAddress: {
            name: document.getElementById('checkoutName').value,
            phone: document.getElementById('checkoutPhone').value,
            address: document.getElementById('checkoutAddress').value,
            city: document.getElementById('checkoutCity').value,
            pincode: document.getElementById('checkoutPincode').value
        },
        paymentMethod: document.querySelector('input[name="payment"]:checked').value,
        status: 'pending',
        orderDate: new Date().toISOString()
    };
    
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    clearCart();
    closeCheckoutModal();
    
    alert(`Order placed successfully!
    
Order ID: #${order.id.substring(6)}
Total Amount: ${formatCurrency(total)}
Payment Method: ${order.paymentMethod.toUpperCase()}

Thank you for shopping with Ucleve!`);
    
    window.location.href = 'user-dashboard.html';
}
