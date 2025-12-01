// Marketplace Products Data
const products = [
    {
        id: 'prod_1',
        name: 'Eco-Friendly Tote Bag',
        category: 'bags',
        material: 'plastic',
        price: 299,
        originalPrice: 499,
        description: 'Durable tote bag made from 100% recycled plastic bottles',
        image: '🛍️',
        badge: 'Bestseller',
        carbonSaved: 2.5
    },
    {
        id: 'prod_2',
        name: 'Recycled Paper Notebook',
        category: 'stationery',
        material: 'paper',
        price: 149,
        originalPrice: 249,
        description: 'Premium quality notebook made from recycled paper',
        image: '📓',
        badge: 'Eco Choice',
        carbonSaved: 1.2
    },
    {
        id: 'prod_3',
        name: 'Steel Water Bottle',
        category: 'bottles',
        material: 'metal',
        price: 599,
        originalPrice: 899,
        description: 'Insulated water bottle made from recycled steel',
        image: '🍶',
        badge: 'Popular',
        carbonSaved: 3.8
    },
    {
        id: 'prod_4',
        name: 'Recycled Plastic Chair',
        category: 'furniture',
        material: 'plastic',
        price: 2499,
        originalPrice: 3999,
        description: 'Comfortable outdoor chair made from recycled plastic',
        image: '🪑',
        badge: 'New',
        carbonSaved: 15.5
    },
    {
        id: 'prod_5',
        name: 'Glass Storage Jars Set',
        category: 'decor',
        material: 'glass',
        price: 799,
        originalPrice: 1199,
        description: 'Set of 3 beautiful storage jars from recycled glass',
        image: '🫙',
        badge: 'Eco Choice',
        carbonSaved: 4.2
    },
    {
        id: 'prod_6',
        name: 'Metal Garden Tools Set',
        category: 'tools',
        material: 'metal',
        price: 1299,
        originalPrice: 1899,
        description: 'Professional garden tools made from recycled metal',
        image: '🔧',
        badge: 'Quality',
        carbonSaved: 8.5
    },
    {
        id: 'prod_7',
        name: 'Recycled Plastic Planter',
        category: 'decor',
        material: 'plastic',
        price: 399,
        originalPrice: 599,
        description: 'Stylish planter for indoor and outdoor use',
        image: '🪴',
        badge: 'Trending',
        carbonSaved: 2.8
    },
    {
        id: 'prod_8',
        name: 'Paper Shopping Bags (Pack of 10)',
        category: 'bags',
        material: 'paper',
        price: 199,
        originalPrice: 299,
        description: 'Strong shopping bags made from recycled paper',
        image: '🛍️',
        badge: 'Value Pack',
        carbonSaved: 1.5
    },
    {
        id: 'prod_9',
        name: 'Recycled Aluminum Cookware',
        category: 'tools',
        material: 'metal',
        price: 1899,
        originalPrice: 2999,
        description: 'Non-stick cookware set from recycled aluminum',
        image: '🍳',
        badge: 'Premium',
        carbonSaved: 12.3
    },
    {
        id: 'prod_10',
        name: 'Eco-Friendly Backpack',
        category: 'bags',
        material: 'plastic',
        price: 899,
        originalPrice: 1499,
        description: 'Spacious backpack made from recycled materials',
        image: '🎒',
        badge: 'Bestseller',
        carbonSaved: 5.2
    },
    {
        id: 'prod_11',
        name: 'Recycled Glass Vase',
        category: 'decor',
        material: 'glass',
        price: 549,
        originalPrice: 899,
        description: 'Elegant decorative vase from recycled glass',
        image: '🏺',
        badge: 'Handcrafted',
        carbonSaved: 3.1
    },
    {
        id: 'prod_12',
        name: 'Metal Storage Box',
        category: 'furniture',
        material: 'metal',
        price: 1599,
        originalPrice: 2299,
        description: 'Durable storage solution from recycled metal',
        image: '📦',
        badge: 'Durable',
        carbonSaved: 9.7
    }
];

let filteredProducts = [...products];

// Initialize Products
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    initializeProducts();
});

// Initialize demo products in localStorage
function initializeProducts() {
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(products));
    }
}

// Display Products
function displayProducts(productsToDisplay) {
    const grid = document.getElementById('productsGrid');
    
    if (productsToDisplay.length === 0) {
        grid.innerHTML = `
            <div class="no-products">
                <i class="fas fa-box-open"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = productsToDisplay.map(product => `
        <div class="product-card">
            <div class="product-image">
                <div style="font-size: 5rem;">${product.image}</div>
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-material">
                    <i class="fas fa-leaf"></i>
                    <span>Recycled ${product.material}</span>
                </div>
                <div class="product-footer">
                    <div class="product-price">
                        ₹${product.price}
                        ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                    </div>
                    <button class="btn-add-cart" onclick='addToCart(${JSON.stringify(product)})'>
                        <i class="fas fa-cart-plus"></i>
                        Add
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter Products
function filterProducts() {
    let filtered = [...products];
    
    // Category filter
    const categoryCheckboxes = document.querySelectorAll('.filter-option input[value]:not([value="all"])');
    const selectedCategories = Array.from(categoryCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    if (selectedCategories.length > 0) {
        filtered = filtered.filter(product => 
            selectedCategories.includes(product.category) || 
            selectedCategories.includes(product.material)
        );
    }
    
    // Price filter
    const priceRange = document.getElementById('priceRange').value;
    if (priceRange !== 'all') {
        if (priceRange === '0-500') {
            filtered = filtered.filter(p => p.price < 500);
        } else if (priceRange === '500-1000') {
            filtered = filtered.filter(p => p.price >= 500 && p.price < 1000);
        } else if (priceRange === '1000-2000') {
            filtered = filtered.filter(p => p.price >= 1000 && p.price < 2000);
        } else if (priceRange === '2000+') {
            filtered = filtered.filter(p => p.price >= 2000);
        }
    }
    
    filteredProducts = filtered;
    displayProducts(filtered);
}

// Sort Products
function sortProducts() {
    const sortBy = document.getElementById('sortBy').value;
    let sorted = [...filteredProducts];
    
    switch(sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            sorted.reverse();
            break;
        default:
            // featured - keep original order
            break;
    }
    
    displayProducts(sorted);
}
