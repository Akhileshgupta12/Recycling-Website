// Sell Waste Page JavaScript

// Set minimum date to today
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('pickupDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
    
    // Pre-fill address if user is logged in
    if (currentUser && currentUser.address) {
        document.getElementById('pickupAddress').value = currentUser.address;
    }
});

// Update Price Estimate
function updatePriceEstimate() {
    const materialType = document.getElementById('materialType').value;
    const weight = parseFloat(document.getElementById('weight').value) || 0;
    
    if (materialType && weight > 0) {
        const price = calculateWastePrice(materialType, weight);
        document.getElementById('priceDisplay').textContent = formatCurrency(price);
    } else {
        document.getElementById('priceDisplay').textContent = '₹0.00';
    }
}

// Preview Images
function previewImages(event) {
    const preview = document.getElementById('imagePreview');
    preview.innerHTML = '';
    
    const files = event.target.files;
    
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            preview.appendChild(img);
        };
        
        reader.readAsDataURL(file);
    }
}

// Handle Waste Submission
function handleWasteSubmission(event) {
    event.preventDefault();
    
    // Check if user is logged in
    if (!currentUser) {
        alert('Please login to submit waste!');
        openLoginModal();
        return;
    }
    
    const materialType = document.getElementById('materialType').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const description = document.getElementById('description').value;
    const pickupAddress = document.getElementById('pickupAddress').value;
    const pickupDate = document.getElementById('pickupDate').value;
    const timeSlot = document.getElementById('timeSlot').value;
    
    const estimatedPrice = calculateWastePrice(materialType, weight);
    const carbonSaved = calculateCarbonSaved(materialType, weight);
    
    // Create waste submission object
    const wasteSubmission = {
        id: 'waste_' + Date.now(),
        userId: currentUser.id,
        userName: currentUser.name,
        materialType: materialType,
        weight: weight,
        description: description,
        pickupAddress: pickupAddress,
        pickupDate: pickupDate,
        timeSlot: timeSlot,
        estimatedPrice: estimatedPrice,
        carbonSaved: carbonSaved,
        status: 'pending',
        submittedAt: new Date().toISOString(),
        images: [] // In real app, would store image URLs
    };
    
    // Get existing submissions
    let submissions = JSON.parse(localStorage.getItem('wasteSubmissions')) || [];
    submissions.push(wasteSubmission);
    localStorage.setItem('wasteSubmissions', JSON.stringify(submissions));
    
    // Award eco points
    const points = Math.floor(weight * 10);
    addEcoPoints(points);
    
    // Show success message
    alert(`Waste submission successful! 
    
Estimated Price: ${formatCurrency(estimatedPrice)}
Eco Points Earned: ${points}
Carbon Saved: ${carbonSaved.toFixed(2)} kg CO₂

Our team will contact you soon for pickup!`);
    
    // Reset form
    document.getElementById('wasteForm').reset();
    document.getElementById('imagePreview').innerHTML = '';
    document.getElementById('priceDisplay').textContent = '₹0.00';
    
    // Redirect to user dashboard
    setTimeout(() => {
        window.location.href = 'user-dashboard.html';
    }, 2000);
}
