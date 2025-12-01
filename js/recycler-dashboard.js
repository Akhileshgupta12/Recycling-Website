// Recycler Dashboard JavaScript

// Check recycler access
document.addEventListener('DOMContentLoaded', function() {
    if (!currentUser || currentUser.role !== 'recycler') {
        alert('Access denied! Recycler login required.');
        window.location.href = 'index.html';
        return;
    }
    
    loadRecyclerDashboard();
});

// Load Recycler Dashboard
function loadRecyclerDashboard() {
    const submissions = JSON.parse(localStorage.getItem('wasteSubmissions')) || [];
    
    // Calculate stats
    const pending = submissions.filter(s => s.status === 'pending');
    const processing = submissions.filter(s => s.status === 'in-process');
    const today = new Date().toISOString().split('T')[0];
    const completedToday = submissions.filter(s => 
        s.status === 'completed' && s.submittedAt.split('T')[0] === today
    );
    const totalWeight = submissions.reduce((sum, s) => sum + s.weight, 0);
    
    // Update stats
    document.getElementById('pendingPickups').textContent = pending.length;
    document.getElementById('processingCount').textContent = processing.length;
    document.getElementById('completedCount').textContent = completedToday.length;
    document.getElementById('totalWeight').textContent = totalWeight.toFixed(1) + ' kg';
    
    // Load sections
    loadTodaySchedule(submissions);
    loadPickupRequests(pending);
    loadProcessingItems(processing);
    loadCompletedItems(submissions.filter(s => s.status === 'completed'));
}

// Load Today's Schedule
function loadTodaySchedule(submissions) {
    const today = new Date().toISOString().split('T')[0];
    const todayPickups = submissions.filter(s => 
        s.pickupDate === today && (s.status === 'pending' || s.status === 'in-process')
    );
    
    const list = document.getElementById('todaySchedule');
    
    if (todayPickups.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-color);">No pickups scheduled for today</p>';
        return;
    }
    
    list.innerHTML = todayPickups.map(s => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="fas fa-map-marker-alt"></i>
            </div>
            <div class="activity-info">
                <h4>${s.userName} - ${s.materialType}</h4>
                <p>${s.pickupAddress}</p>
                <p><strong>Time:</strong> ${s.timeSlot}</p>
            </div>
            <span class="status-badge status-${s.status}">${s.status}</span>
        </div>
    `).join('');
}

// Load Pickup Requests
function loadPickupRequests(pending) {
    const list = document.getElementById('pickupsList');
    
    if (pending.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-color); padding: 2rem;">No pending pickup requests</p>';
        return;
    }
    
    list.innerHTML = pending.map(s => `
        <div class="submission-card">
            <div class="submission-header">
                <span class="submission-id">#${s.id.substring(6)}</span>
                <span class="status-badge status-${s.status}">${s.status.toUpperCase()}</span>
            </div>
            <div class="submission-details">
                <div class="detail-item">
                    <span class="detail-label">Customer</span>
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
                    <span class="detail-label">Pickup Date</span>
                    <span class="detail-value">${formatDate(s.pickupDate)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Time Slot</span>
                    <span class="detail-value">${s.timeSlot}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Address</span>
                    <span class="detail-value">${s.pickupAddress}</span>
                </div>
            </div>
            <div class="waste-action-buttons">
                <button class="btn btn-primary btn-sm" onclick="startPickup('${s.id}')">
                    <i class="fas fa-truck"></i> Start Pickup
                </button>
            </div>
        </div>
    `).join('');
}

// Load Processing Items
function loadProcessingItems(processing) {
    const list = document.getElementById('processingList');
    
    if (processing.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-color); padding: 2rem;">No items in processing</p>';
        return;
    }
    
    list.innerHTML = processing.map(s => `
        <div class="submission-card">
            <div class="submission-header">
                <span class="submission-id">#${s.id.substring(6)}</span>
                <span class="status-badge status-${s.status}">${s.status.toUpperCase()}</span>
            </div>
            <div class="submission-details">
                <div class="detail-item">
                    <span class="detail-label">Customer</span>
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
                    <span class="detail-label">Estimated Price</span>
                    <span class="detail-value">${formatCurrency(s.estimatedPrice)}</span>
                </div>
            </div>
            <div class="waste-action-buttons">
                <button class="btn btn-success btn-sm" onclick="completePickup('${s.id}')">
                    <i class="fas fa-check"></i> Mark as Completed
                </button>
            </div>
        </div>
    `).join('');
}

// Load Completed Items
function loadCompletedItems(completed) {
    const list = document.getElementById('completedList');
    
    if (completed.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-color); padding: 2rem;">No completed collections</p>';
        return;
    }
    
    list.innerHTML = completed.reverse().map(s => `
        <div class="submission-card">
            <div class="submission-header">
                <span class="submission-id">#${s.id.substring(6)}</span>
                <span class="status-badge status-${s.status}">${s.status.toUpperCase()}</span>
            </div>
            <div class="submission-details">
                <div class="detail-item">
                    <span class="detail-label">Customer</span>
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
                    <span class="detail-label">Price Paid</span>
                    <span class="detail-value">${formatCurrency(s.estimatedPrice)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Carbon Saved</span>
                    <span class="detail-value">${s.carbonSaved.toFixed(2)} kg CO₂</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Start Pickup
function startPickup(submissionId) {
    if (confirm('Start pickup for this request?')) {
        let submissions = JSON.parse(localStorage.getItem('wasteSubmissions')) || [];
        const index = submissions.findIndex(s => s.id === submissionId);
        
        if (index !== -1) {
            submissions[index].status = 'in-process';
            localStorage.setItem('wasteSubmissions', JSON.stringify(submissions));
            showNotification('Pickup started!', 'success');
            loadRecyclerDashboard();
        }
    }
}

// Complete Pickup
function completePickup(submissionId) {
    if (confirm('Mark this pickup as completed?')) {
        let submissions = JSON.parse(localStorage.getItem('wasteSubmissions')) || [];
        const index = submissions.findIndex(s => s.id === submissionId);
        
        if (index !== -1) {
            submissions[index].status = 'completed';
            localStorage.setItem('wasteSubmissions', JSON.stringify(submissions));
            showNotification('Pickup completed successfully!', 'success');
            loadRecyclerDashboard();
        }
    }
}

// Show Recycler Section
function showRecyclerSection(sectionId) {
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    document.getElementById(sectionId).classList.add('active');
    event.target.closest('.nav-link').classList.add('active');
}
