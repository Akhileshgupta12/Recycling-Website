// Global Variables
let currentUser = null;
let currentUserRole = 'user';
let cartItems = JSON.parse(localStorage.getItem('cart')) || [];
let ecoPoints = parseInt(localStorage.getItem('ecoPoints')) || 0;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    checkLoginStatus();
    initializeHamburger();
});

// Hamburger Menu
function initializeHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Login Modal Functions
function openLoginModal() {
    closeRegisterModal();
    document.getElementById('loginModal').style.display = 'block';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function openRegisterModal() {
    closeLoginModal();
    document.getElementById('registerModal').style.display = 'block';
}

function closeRegisterModal() {
    document.getElementById('registerModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    
    if (event.target == loginModal) {
        closeLoginModal();
    }
    if (event.target == registerModal) {
        closeRegisterModal();
    }
}

// Tab Switching
function showTab(role) {
    currentUserRole = role;
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check for admin credentials
    if (currentUserRole === 'admin' && email === 'admin@ucleve.com' && password === 'admin123') {
        currentUser = {
            id: 'admin',
            name: 'Admin',
            email: email,
            role: 'admin'
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        alert('Admin login successful!');
        window.location.href = 'admin-dashboard.html';
        return;
    }
    
    // Check for recycler credentials
    if (currentUserRole === 'recycler' && email === 'recycler@ucleve.com' && password === 'recycler123') {
        currentUser = {
            id: 'recycler',
            name: 'Recycler',
            email: email,
            role: 'recycler'
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        alert('Recycler login successful!');
        window.location.href = 'recycler-dashboard.html';
        return;
    }
    
    // Check regular user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            address: user.address,
            role: 'user'
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        alert('Login successful!');
        window.location.href = 'user-dashboard.html';
    } else {
        alert('Invalid credentials! Please try again.');
    }
}

// Handle Registration
function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const phone = document.getElementById('regPhone').value;
    const address = document.getElementById('regAddress').value;
    const password = document.getElementById('regPassword').value;
    
    // Get existing users
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        alert('Email already registered!');
        return;
    }
    
    // Create new user
    const newUser = {
        id: 'user_' + Date.now(),
        name: name,
        email: email,
        phone: phone,
        address: address,
        password: password,
        ecoPoints: 0,
        carbonSaved: 0,
        wasteRecycled: 0,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Registration successful! Please login.');
    closeRegisterModal();
    openLoginModal();
}

// Check Login Status
function checkLoginStatus() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        currentUser = JSON.parse(user);
        updateUIForLoggedInUser();
    }
}

// Update UI for Logged In User
function updateUIForLoggedInUser() {
    const loginBtn = document.querySelector('.btn-login');
    if (loginBtn && currentUser) {
        loginBtn.textContent = currentUser.name;
        loginBtn.onclick = function() {
            if (currentUser.role === 'admin') {
                window.location.href = 'admin-dashboard.html';
            } else if (currentUser.role === 'recycler') {
                window.location.href = 'recycler-dashboard.html';
            } else {
                window.location.href = 'user-dashboard.html';
            }
        };
    }
}

// Logout Function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentUser');
        currentUser = null;
        window.location.href = 'index.html';
    }
}

// Cart Functions
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cartItems.length;
    }
}

function addToCart(product) {
    if (!currentUser) {
        alert('Please login to add items to cart!');
        openLoginModal();
        return;
    }
    
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            ...product,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cartItems));
    updateCartCount();
    showNotification('Product added to cart!', 'success');
}

function removeFromCart(productId) {
    cartItems = cartItems.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cartItems));
    updateCartCount();
    if (typeof displayCart === 'function') {
        displayCart();
    }
}

function updateCartQuantity(productId, quantity) {
    const item = cartItems.find(item => item.id === productId);
    if (item) {
        item.quantity = parseInt(quantity);
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cartItems));
            if (typeof displayCart === 'function') {
                displayCart();
            }
        }
    }
}

function clearCart() {
    cartItems = [];
    localStorage.setItem('cart', JSON.stringify(cartItems));
    updateCartCount();
}

// Notification Function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Eco Points Functions
function addEcoPoints(points) {
    ecoPoints += points;
    localStorage.setItem('ecoPoints', ecoPoints);
    
    // Update user's eco points
    if (currentUser) {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex].ecoPoints = ecoPoints;
            localStorage.setItem('users', JSON.stringify(users));
        }
    }
}

// Calculate Carbon Footprint
function calculateCarbonSaved(material, weight) {
    const carbonFactors = {
        plastic: 2.5,  // kg CO2 per kg
        paper: 1.5,
        copper: 3.5,
        iron: 2.0,
        steel: 2.2,
        glass: 0.8,
        aluminum: 4.0
    };
    
    return (carbonFactors[material.toLowerCase()] || 1.0) * weight;
}

// Price Calculation for Waste Materials
function calculateWastePrice(material, weight) {
    const prices = {
        plastic: 20,
        paper: 10,
        copper: 500,
        iron: 30,
        steel: 35,
        glass: 6,
        aluminum: 80
    };
    
    return (prices[material.toLowerCase()] || 10) * weight;
}

// Format Currency
function formatCurrency(amount) {
    return '₹' + amount.toFixed(2);
}

// Format Date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

// Initialize Demo Data (for testing)
function initializeDemoData() {
    // Check if demo data already exists
    if (!localStorage.getItem('demoInitialized')) {
        // Create demo admin
        const demoUsers = [
            {
                id: 'user_demo1',
                name: 'John Doe',
                email: 'john@example.com',
                phone: '9876543210',
                address: '123 Green Street, Mumbai',
                password: 'demo123',
                ecoPoints: 250,
                carbonSaved: 45.5,
                wasteRecycled: 25.3,
                createdAt: new Date().toISOString()
            }
        ];
        
        localStorage.setItem('users', JSON.stringify(demoUsers));
        localStorage.setItem('demoInitialized', 'true');
    }
}

// Call demo data initialization
initializeDemoData();
