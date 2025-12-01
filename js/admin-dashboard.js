// Admin Dashboard JavaScript

// Check admin access
document.addEventListener('DOMContentLoaded', function() {
    if (!currentUser || currentUser.role !== 'admin') {
        alert('Access denied! Admin login required.');
        window.location.href = 'index.html';
        return;
    }
    
    loadAdminDashboard();
    initializeAdminCharts();
});

// Load Admin Dashboard
function loadAdminDashboard() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const submissions = JSON.parse(localStorage.getItem('wasteSubmissions')) || [];
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    // Calculate stats
    let totalWaste = 0;
    let totalRevenue = 0;
    
    submissions.forEach(s => {
        totalWaste += s.weight;
        if (s.status === 'completed') {
            totalRevenue += s.estimatedPrice;
        }
    });
    
    orders.forEach(o => {
        if (o.status === 'completed') {
            totalRevenue += o.totalAmount;
        }
    });
    
    // Update stats
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('totalWaste').textContent = totalWaste.toFixed(1) + ' kg';
    document.getElementById('totalRevenue').textContent = formatCurrency(totalRevenue);
    document.getElementById('totalOrders').textContent = orders.length;
    
    // Load sections
    loadRecentSubmissions(submissions);
    loadWasteManagement(submissions);
    loadAdminProducts();
    loadAdminOrders(orders);
    loadUsersList(users);
}

// Load Recent Submissions
function loadRecentSubmissions(submissions) {
    const list = document.getElementById('recentSubmissions');
    const recent = submissions.slice(-5).reverse();
    
    if (recent.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-color);">No submissions yet</p>';
        return;
    }
    
    list.innerHTML = recent.map(s => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="fas fa-recycle"></i>
            </div>
            <div class="activity-info">
                <h4>${s.userName} - ${s.materialType}</h4>
                <p>${s.weight} kg - ${formatCurrency(s.estimatedPrice)}</p>
            </div>
            <span class="status-badge status-${s.status}">${s.status}</span>
        </div>
    `).join('');
}

// Load Waste Management
function loadWasteManagement(submissions) {
    const list = document.getElementById('wasteManagementList');
    
    if (submissions.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-color); padding: 2rem;">No waste submissions</p>';
        return;
    }
    
    list.innerHTML = submissions.reverse().map(s => `
        <div class="submission-card">
            <div class="submission-header">
                <span class="submission-id">#${s.id.substring(6)}</span>
                <span class="status-badge status-${s.status}">${s.status.toUpperCase()}</span>
            </div>
            <div class="submission-details">
                <div class="detail-item">
                    <span class="detail-label">User</span>
                    <span class="detail-value">${s.userName}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Material</span>
                    <span class="detail-value">${s.materialType.toUpperCase()}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Weight</span>
                    <span class="detail-value">${s.weight} kg</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Price</span>
                    <span class="detail-value">${formatCurrency(s.estimatedPrice)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Pickup Date</span>
                    <span class="detail-value">${formatDate(s.pickupDate)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Address</span>
                    <span class="detail-value">${s.pickupAddress}</span>
                </div>
            </div>
            <div class="waste-action-buttons">
                ${s.status === 'pending' ? `
                    <button class="btn btn-warning btn-sm" onclick="updateWasteStatus('${s.id}', 'in-process')">
                        <i class="fas fa-truck"></i> Start Processing
                    </button>
                ` : ''}
                ${s.status === 'in-process' ? `
                    <button class="btn btn-success btn-sm" onclick="updateWasteStatus('${s.id}', 'completed')">
                        <i class="fas fa-check"></i> Mark Completed
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// Update Waste Status
function updateWasteStatus(submissionId, newStatus) {
    let submissions = JSON.parse(localStorage.getItem('wasteSubmissions')) || [];
    const index = submissions.findIndex(s => s.id === submissionId);
    
    if (index !== -1) {
        submissions[index].status = newStatus;
        localStorage.setItem('wasteSubmissions', JSON.stringify(submissions));
        showNotification('Status updated successfully!', 'success');
        loadAdminDashboard();
    }
}

// Filter Waste Submissions
function filterWasteSubmissions() {
    const status = document.getElementById('statusFilter').value;
    let submissions = JSON.parse(localStorage.getItem('wasteSubmissions')) || [];
    
    if (status !== 'all') {
        submissions = submissions.filter(s => s.status === status);
    }
    
    loadWasteManagement(submissions);
}

// Load Admin Products
function loadAdminProducts() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const list = document.getElementById('productsList');
    
    list.innerHTML = products.map(p => `
        <div class="product-admin-card">
            <div class="product-admin-header">
                <div>
                    <h4>${p.name}</h4>
                    <p style="color: var(--text-color); font-size: 0.875rem;">${p.category}</p>
                </div>
                <div class="product-admin-actions">
                    <button class="btn-icon btn-edit" onclick="editProduct('${p.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon btn-delete" onclick="deleteProduct('${p.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <p style="color: var(--text-color); margin-bottom: 1rem;">${p.description}</p>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <strong style="color: var(--primary-color); font-size: 1.25rem;">₹${p.price}</strong>
                    ${p.originalPrice ? `<span style="color: #9ca3af; text-decoration: line-through; margin-left: 0.5rem;">₹${p.originalPrice}</span>` : ''}
                </div>
                <span style="background: var(--light-color); padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.875rem;">${p.material}</span>
            </div>
        </div>
    `).join('');
}

// Open Add Product Modal
function openAddProductModal() {
    document.getElementById('addProductModal').style.display = 'block';
}

// Close Add Product Modal
function closeAddProductModal() {
    document.getElementById('addProductModal').style.display = 'none';
}

// Handle Add Product
function handleAddProduct(event) {
    event.preventDefault();
    
    const product = {
        id: 'prod_' + Date.now(),
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        material: document.getElementById('productMaterial').value,
        price: parseFloat(document.getElementById('productPrice').value),
        originalPrice: parseFloat(document.getElementById('productOriginalPrice').value) || null,
        description: document.getElementById('productDescription').value,
        image: '📦',
        badge: 'New',
        carbonSaved: 2.5
    };
    
    let products = JSON.parse(localStorage.getItem('products')) || [];
    products.push(product);
    localStorage.setItem('products', JSON.stringify(products));
    
    showNotification('Product added successfully!', 'success');
    closeAddProductModal();
    document.getElementById('addProductForm').reset();
    loadAdminProducts();
}

// Delete Product
function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        let products = JSON.parse(localStorage.getItem('products')) || [];
        products = products.filter(p => p.id !== productId);
        localStorage.setItem('products', JSON.stringify(products));
        showNotification('Product deleted successfully!', 'success');
        loadAdminProducts();
    }
}

// Load Admin Orders
function loadAdminOrders(orders) {
    const list = document.getElementById('adminOrdersList');
    
    if (orders.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-color); padding: 2rem;">No orders yet</p>';
        return;
    }
    
    list.innerHTML = orders.reverse().map(order => `
        <div class="order-card">
            <div class="order-header">
                <span class="order-id">Order #${order.id.substring(6)}</span>
                <span class="status-badge status-${order.status}">${order.status.toUpperCase()}</span>
            </div>
            <div class="order-details">
                <div class="detail-item">
                    <span class="detail-label">Customer</span>
                    <span class="detail-value">${order.userName}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Order Date</span>
                    <span class="detail-value">${formatDate(order.orderDate)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Total Amount</span>
                    <span class="detail-value">${formatCurrency(order.totalAmount)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Items</span>
                    <span class="detail-value">${order.items.length} item(s)</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Load Users List
function loadUsersList(users) {
    const list = document.getElementById('usersList');
    
    list.innerHTML = users.map(user => {
        const submissions = JSON.parse(localStorage.getItem('wasteSubmissions')) || [];
        const userSubmissions = submissions.filter(s => s.userId === user.id);
        const totalWaste = userSubmissions.reduce((sum, s) => sum + s.weight, 0);
        
        return `
            <div class="user-card">
                <div class="user-avatar-large">
                    <i class="fas fa-user"></i>
                </div>
                <div class="user-info">
                    <h4>${user.name}</h4>
                    <p>${user.email}</p>
                    <p>${user.phone || 'No phone'}</p>
                </div>
                <div class="user-stats">
                    <div class="user-stat">
                        <h5>${totalWaste.toFixed(1)} kg</h5>
                        <p>Waste Recycled</p>
                    </div>
                    <div class="user-stat">
                        <h5>${user.ecoPoints || 0}</h5>
                        <p>Eco Points</p>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Initialize Admin Charts
function initializeAdminCharts() {
    // Revenue Chart
    new Chart(document.getElementById('revenueChart'), {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Revenue (₹)',
                data: [15000, 22000, 18000, 28000, 25000, 35000],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true
        }
    });
    
    // Material Collection Chart
    new Chart(document.getElementById('materialCollectionChart'), {
        type: 'bar',
        data: {
            labels: ['Plastic', 'Paper', 'Copper', 'Iron', 'Steel', 'Glass'],
            datasets: [{
                label: 'Weight (kg)',
                data: [450, 320, 180, 280, 240, 150],
                backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#22c55e']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true
        }
    });
    
    // Waste by Material Chart
    new Chart(document.getElementById('wasteByMaterialChart'), {
        type: 'doughnut',
        data: {
            labels: ['Plastic', 'Paper', 'Metal', 'Glass'],
            datasets: [{
                data: [35, 25, 25, 15],
                backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#22c55e']
            }]
        }
    });
    
    // User Growth Chart
    new Chart(document.getElementById('userGrowthChart'), {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'New Users',
                data: [50, 75, 100, 125, 180, 220],
                borderColor: '#3b82f6',
                tension: 0.4
            }]
        }
    });
    
    // Carbon Impact Chart
    new Chart(document.getElementById('carbonImpactChart'), {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'CO₂ Saved (kg)',
                data: [500, 750, 650, 900, 850, 1100],
                backgroundColor: '#22c55e'
            }]
        }
    });
    
    // Product Sales Chart
    new Chart(document.getElementById('productSalesChart'), {
        type: 'bar',
        data: {
            labels: ['Bags', 'Bottles', 'Furniture', 'Tools', 'Decor'],
            datasets: [{
                label: 'Units Sold',
                data: [120, 85, 45, 65, 95],
                backgroundColor: '#f59e0b'
            }]
        }
    });
}

// Show Admin Section
function showAdminSection(sectionId) {
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    document.getElementById(sectionId).classList.add('active');
    event.target.closest('.nav-link').classList.add('active');
}
