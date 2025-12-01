// User Dashboard JavaScript

let recyclingChart, materialChart, carbonChart;

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (!currentUser || currentUser.role !== 'user') {
        alert('Please login as a user to access dashboard!');
        window.location.href = 'index.html';
        return;
    }
    
    loadUserProfile();
    loadDashboardData();
    initializeCharts();
});

// Load User Profile
function loadUserProfile() {
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userEmail').textContent = currentUser.email;
    
    // Load profile form
    document.getElementById('profileName').value = currentUser.name;
    document.getElementById('profileEmail').value = currentUser.email;
    document.getElementById('profilePhone').value = currentUser.phone || '';
    document.getElementById('profileAddress').value = currentUser.address || '';
}

// Load Dashboard Data
function loadDashboardData() {
    const submissions = JSON.parse(localStorage.getItem('wasteSubmissions')) || [];
    const userSubmissions = submissions.filter(s => s.userId === currentUser.id);
    
    // Calculate stats
    let totalWeight = 0;
    let totalEarnings = 0;
    let totalCarbon = 0;
    let ecoPoints = parseInt(localStorage.getItem('ecoPoints')) || 0;
    
    userSubmissions.forEach(submission => {
        totalWeight += submission.weight;
        if (submission.status === 'completed' || submission.status === 'recycled') {
            totalEarnings += submission.estimatedPrice;
        }
        totalCarbon += submission.carbonSaved;
    });
    
    // Update stats display
    document.getElementById('totalWasteRecycled').textContent = totalWeight.toFixed(1) + ' kg';
    document.getElementById('totalEarnings').textContent = formatCurrency(totalEarnings);
    document.getElementById('ecoPointsDisplay').textContent = ecoPoints;
    document.getElementById('carbonSavedDisplay').textContent = totalCarbon.toFixed(1) + ' kg';
    document.getElementById('rewardsPoints').textContent = ecoPoints;
    document.getElementById('totalCarbonSaved').textContent = totalCarbon.toFixed(1) + ' kg';
    
    // Calculate equivalents
    const treesPlanted = Math.floor(totalCarbon / 20); // 1 tree absorbs ~20kg CO2/year
    const kmDriven = Math.floor(totalCarbon / 0.12); // Average car emits 0.12kg CO2/km
    
    document.getElementById('treesPlanted').textContent = treesPlanted;
    document.getElementById('kmDriven').textContent = kmDriven;
    
    // Load recent activity
    loadRecentActivity(userSubmissions);
    
    // Load waste submissions
    loadWasteSubmissions(userSubmissions);
    
    // Load orders
    loadOrders();
}

// Load Recent Activity
function loadRecentActivity(submissions) {
    const activityList = document.getElementById('recentActivity');
    
    if (submissions.length === 0) {
        activityList.innerHTML = '<p style="text-align: center; color: var(--text-color);">No recent activity</p>';
        return;
    }
    
    const recentSubmissions = submissions.slice(-5).reverse();
    
    activityList.innerHTML = recentSubmissions.map(submission => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="fas fa-recycle"></i>
            </div>
            <div class="activity-info">
                <h4>Submitted ${submission.materialType} waste</h4>
                <p>${submission.weight} kg - ${formatCurrency(submission.estimatedPrice)}</p>
            </div>
            <div class="activity-time">
                ${formatDate(submission.submittedAt)}
            </div>
        </div>
    `).join('');
}

// Load Waste Submissions
function loadWasteSubmissions(submissions) {
    const list = document.getElementById('wasteSubmissionsList');
    
    if (submissions.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-color); padding: 2rem;">No waste submissions yet. <a href="sell-waste.html">Submit your first waste!</a></p>';
        return;
    }
    
    list.innerHTML = submissions.reverse().map(submission => `
        <div class="submission-card">
            <div class="submission-header">
                <span class="submission-id">#${submission.id.substring(6)}</span>
                <span class="status-badge status-${submission.status}">${submission.status.toUpperCase()}</span>
            </div>
            <div class="submission-details">
                <div class="detail-item">
                    <span class="detail-label">Material Type</span>
                    <span class="detail-value">${submission.materialType.toUpperCase()}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Weight</span>
                    <span class="detail-value">${submission.weight} kg</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Estimated Price</span>
                    <span class="detail-value">${formatCurrency(submission.estimatedPrice)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Pickup Date</span>
                    <span class="detail-value">${formatDate(submission.pickupDate)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Time Slot</span>
                    <span class="detail-value">${submission.timeSlot}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Carbon Saved</span>
                    <span class="detail-value">${submission.carbonSaved.toFixed(2)} kg CO₂</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Load Orders
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const userOrders = orders.filter(o => o.userId === currentUser.id);
    const list = document.getElementById('ordersList');
    
    if (userOrders.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-color); padding: 2rem;">No orders yet. <a href="marketplace.html">Start shopping!</a></p>';
        return;
    }
    
    list.innerHTML = userOrders.reverse().map(order => `
        <div class="order-card">
            <div class="order-header">
                <span class="order-id">Order #${order.id.substring(6)}</span>
                <span class="status-badge status-${order.status}">${order.status.toUpperCase()}</span>
            </div>
            <div class="order-details">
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
                <div class="detail-item">
                    <span class="detail-label">Payment Method</span>
                    <span class="detail-value">${order.paymentMethod}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize Charts
function initializeCharts() {
    // Recycling Activity Chart
    const recyclingCtx = document.getElementById('recyclingChart');
    if (recyclingCtx) {
        recyclingChart = new Chart(recyclingCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Waste Recycled (kg)',
                    data: [12, 19, 15, 25, 22, 30],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Material Distribution Chart
    const materialCtx = document.getElementById('materialChart');
    if (materialCtx) {
        materialChart = new Chart(materialCtx, {
            type: 'doughnut',
            data: {
                labels: ['Plastic', 'Paper', 'Metal', 'Glass'],
                datasets: [{
                    data: [35, 25, 25, 15],
                    backgroundColor: [
                        '#10b981',
                        '#3b82f6',
                        '#f59e0b',
                        '#22c55e'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Carbon Chart
    const carbonCtx = document.getElementById('carbonChart');
    if (carbonCtx) {
        carbonChart = new Chart(carbonCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'CO₂ Saved (kg)',
                    data: [30, 45, 38, 60, 55, 75],
                    backgroundColor: '#10b981'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// Show Section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to clicked nav link
    event.target.closest('.nav-link').classList.add('active');
}

// Redeem Reward
function redeemReward(pointsRequired, discount) {
    const currentPoints = parseInt(localStorage.getItem('ecoPoints')) || 0;
    
    if (currentPoints < pointsRequired) {
        alert(`You need ${pointsRequired - currentPoints} more points to redeem this reward!`);
        return;
    }
    
    if (confirm(`Redeem ${pointsRequired} points for ${discount}% discount?`)) {
        // Deduct points
        const newPoints = currentPoints - pointsRequired;
        localStorage.setItem('ecoPoints', newPoints);
        
        // Create discount coupon
        const coupon = {
            id: 'coupon_' + Date.now(),
            discount: discount,
            code: 'ECO' + Math.random().toString(36).substring(2, 8).toUpperCase(),
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days
        };
        
        let coupons = JSON.parse(localStorage.getItem('coupons')) || [];
        coupons.push(coupon);
        localStorage.setItem('coupons', JSON.stringify(coupons));
        
        alert(`Congratulations! Your ${discount}% discount coupon code is: ${coupon.code}\n\nUse this code at checkout. Valid for 30 days.`);
        
        // Reload dashboard
        loadDashboardData();
    }
}

// Update Profile
function updateProfile(event) {
    event.preventDefault();
    
    const name = document.getElementById('profileName').value;
    const email = document.getElementById('profileEmail').value;
    const phone = document.getElementById('profilePhone').value;
    const address = document.getElementById('profileAddress').value;
    
    // Update current user
    currentUser.name = name;
    currentUser.email = email;
    currentUser.phone = phone;
    currentUser.address = address;
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Update in users array
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...currentUser };
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    showNotification('Profile updated successfully!', 'success');
    loadUserProfile();
}
