let cart = JSON.parse(localStorage.getItem('cart')) || [];
let products = [];
let displayedProducts = 8;
let currentCategory = 'all';

const sampleProducts = [
    {
        id: 1,
        name: "Stoneware Coffee Mug",
        price: 42,
        originalPrice: 55,
        category: "pottery",
        artisan: "Maria's Pottery",
        description: "Hand-thrown stoneware mug with unique glaze patterns.",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
        badges: ["bestseller", "sale"],
        rating: 4.8,
        stock: 15,
        material: "Stoneware",
        color: "Earth tones",
        dimensions: "4\" x 3.5\""
    },
    {
        id: 2,
        name: "Walnut Serving Bowl",
        price: 78,
        category: "woodwork",
        artisan: "Timber Craft",
        description: "Hand-carved walnut bowl with natural wood grain.",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
        badges: ["featured"],
        rating: 4.9,
        stock: 8,
        material: "Walnut",
        color: "Natural wood",
        dimensions: "12\" diameter x 4\" deep"
    },
    {
        id: 3,
        name: "Silver Moon Necklace",
        price: 65,
        category: "jewelry",
        artisan: "Luna Designs",
        description: "Sterling silver necklace with moon pendant.",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=300&fit=crop",
        badges: ["new"],
        rating: 4.7,
        stock: 22,
        material: "Sterling Silver",
        color: "Silver",
        dimensions: "18\" chain"
    },
    {
        id: 4,
        name: "Handwoven Linen Scarf",
        price: 89,
        originalPrice: 120,
        category: "textiles",
        artisan: "Thread & Loom",
        description: "Lightweight linen scarf with intricate weaving.",
        image: "https://images.unsplash.com/photo-1566305977571-5666677c6e98?w=400&h=300&fit=crop",
        badges: ["bestseller", "sale"],
        rating: 4.6,
        stock: 12,
        material: "Linen",
        color: "Natural",
        dimensions: "72\" x 12\""
    },
    {
        id: 5,
        name: "Ceramic Planter Set",
        price: 95,
        category: "pottery",
        artisan: "Earth & Clay",
        description: "Set of 3 ceramic planters in gradient colors.",
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop",
        badges: ["new"],
        rating: 4.5,
        stock: 10,
        material: "Ceramic",
        color: "Terracotta gradient",
        dimensions: "Various sizes"
    },
    {
        id: 6,
        name: "Leather Crossbody Bag",
        price: 145,
        category: "accessories",
        artisan: "Hide & Stitch",
        description: "Vegetable-tanned leather bag with brass hardware.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=300&fit=crop",
        badges: ["featured"],
        rating: 4.9,
        stock: 6,
        material: "Leather",
        color: "Chestnut brown",
        dimensions: "10\" x 8\" x 3\""
    },
    {
        id: 7,
        name: "Wood Cutting Board",
        price: 55,
        category: "woodwork",
        artisan: "Crafted Timber",
        description: "Maple and walnut end-grain cutting board.",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
        badges: ["bestseller"],
        rating: 4.8,
        stock: 18,
        material: "Maple & Walnut",
        color: "Mixed wood",
        dimensions: "18\" x 12\" x 1.5\""
    },
    {
        id: 8,
        name: "Glass Terrarium",
        price: 120,
        category: "home",
        artisan: "Glass Gardens",
        description: "Hand-blown glass terrarium with copper details.",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop",
        badges: ["featured"],
        rating: 4.7,
        stock: 5,
        material: "Glass & Copper",
        color: "Clear",
        dimensions: "14\" x 10\" x 10\""
    },
    {
        id: 9,
        name: "Brass Cuff Bracelet",
        price: 48,
        category: "jewelry",
        artisan: "Metal & Fire",
        description: "Hammered brass cuff with adjustable fit.",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=300&fit=crop",
        badges: ["new"],
        rating: 4.4,
        stock: 25,
        material: "Brass",
        color: "Gold",
        dimensions: "Adjustable"
    },
    {
        id: 10,
        name: "Wool Felt Slippers",
        price: 75,
        category: "textiles",
        artisan: "Wool & Weave",
        description: "Hand-felted wool slippers with leather soles.",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=300&fit=crop",
        badges: ["featured"],
        rating: 4.6,
        stock: 14,
        material: "Wool & Leather",
        color: "Gray",
        dimensions: "Various sizes"
    },
    {
        id: 11,
        name: "Copper Pour Over Set",
        price: 110,
        category: "pottery",
        artisan: "Brew & Craft",
        description: "Copper pour over set with ceramic carafe.",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=300&fit=crop",
        badges: ["new", "featured"],
        rating: 5.0,
        stock: 7,
        material: "Copper & Ceramic",
        color: "Copper",
        dimensions: "Set of 3 pieces"
    },
    {
        id: 12,
        name: "Macramé Wall Hanging",
        price: 85,
        category: "textiles",
        artisan: "Knot & Thread",
        description: "Large macramé wall hanging with wooden beads.",
        image: "https://images.unsplash.com/photo-1513519245088-0e129daf61f4?w=400&h=300&fit=crop",
        badges: ["bestseller"],
        rating: 4.7,
        stock: 9,
        material: "Cotton cord",
        color: "Natural",
        dimensions: "36\" x 24\""
    }
];

const categories = [
    { id: "all", name: "All Crafts", icon: "fas fa-box-open", count: 12 },
    { id: "pottery", name: "Pottery", icon: "fas fa-mug-hot", count: 3 },
    { id: "woodwork", name: "Woodwork", icon: "fas fa-tree", count: 2 },
    { id: "textiles", name: "Textiles", icon: "fas fa-tshirt", count: 3 },
    { id: "jewelry", name: "Jewelry", icon: "fas fa-gem", count: 2 },
    { id: "home", name: "Home Decor", icon: "fas fa-home", count: 2 }
];

const artisans = [
    { name: "Maria Chen", craft: "Pottery", location: "Portland, OR", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face", rating: 4.9 },
    { name: "James Wood", craft: "Woodwork", location: "Asheville, NC", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face", rating: 4.8 },
    { name: "Sofia Reyes", craft: "Textiles", location: "Santa Fe, NM", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face", rating: 4.7 },
    { name: "David Park", craft: "Jewelry", location: "Brooklyn, NY", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face", rating: 4.9 }
];

function initApp() {
    products = [...sampleProducts];
    renderCategories();
    renderProducts();
    renderArtisans();
    updateCartCount();
    renderCart();
    setupEventListeners();
}

function renderCategories() {
    const container = document.getElementById('categories');
    const filter = document.getElementById('categoryFilter');
    
    container.innerHTML = '';
    filter.innerHTML = '<option value="all">All Categories</option>';
    
    categories.forEach(category => {
        container.innerHTML += `
            <div class="category-card" onclick="filterByCategory('${category.id}')">
                <div class="category-icon">
                    <i class="${category.icon}"></i>
                </div>
                <h3>${category.name}</h3>
                <p>${category.count} items</p>
            </div>
        `;
        
        if (category.id !== 'all') {
            filter.innerHTML += `<option value="${category.id}">${category.name}</option>`;
        }
    });
}

function renderProducts() {
    const container = document.getElementById('productsGrid');
    let filteredProducts = getFilteredProducts();
    
    container.innerHTML = filteredProducts.slice(0, displayedProducts).map(product => `
        <div class="product-card">
            ${product.badges && product.badges.includes('new') ? '<div class="product-badge new">New</div>' : ''}
            ${product.badges && product.badges.includes('bestseller') ? '<div class="product-badge bestseller">Bestseller</div>' : ''}
            ${product.badges && product.badges.includes('sale') ? '<div class="product-badge sale">Sale</div>' : ''}
            
            <img src="${product.image}" alt="${product.name}" onclick="showQuickView(${product.id})">
            <div class="product-info">
                <h3 onclick="showQuickView(${product.id})">${product.name}</h3>
                <p class="product-artisan">By ${product.artisan}</p>
                
                <div class="product-rating">
                    ${getStarRating(product.rating)}
                    <span>(${product.rating})</span>
                </div>
                
                <div class="product-price">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    <span class="stock">${product.stock} in stock</span>
                </div>
                
                <div class="product-actions">
                    <button class="btn-add" onclick="addToCart('${product.name}', ${product.price}, '${product.image}')">
                        <i class="fas fa-shopping-bag"></i> Add to Cart
                    </button>
                    <button class="btn-wishlist" onclick="addToWishlist(${product.id})">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="btn-quickview" onclick="showQuickView(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    updateLoadMoreButton(filteredProducts.length);
}

function getStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

function getFilteredProducts() {
    let filtered = [...products];
    const category = document.getElementById('categoryFilter').value;
    const price = document.getElementById('priceFilter').value;
    const sort = document.getElementById('sortFilter').value;
    
    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }
    
    if (price !== 'all') {
        const [min, max] = price.split('-').map(v => v === '+' ? Infinity : parseInt(v));
        filtered = filtered.filter(p => {
            if (price.endsWith('+')) return p.price >= min;
            return p.price >= min && p.price <= max;
        });
    }
    
    switch(sort) {
        case 'price-asc':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
            filtered.sort((a, b) => b.id - a.id);
            break;
    }
    
    return filtered;
}

function filterByCategory(category = null) {
    if (category) {
        document.getElementById('categoryFilter').value = category;
    }
    displayedProducts = 8;
    renderProducts();
}

function filterByPrice() {
    displayedProducts = 8;
    renderProducts();
}

function sortProducts() {
    renderProducts();
}

function loadMoreProducts() {
    const filteredProducts = getFilteredProducts();
    if (displayedProducts < filteredProducts.length) {
        displayedProducts = Math.min(displayedProducts + 4, filteredProducts.length);
        renderProducts();
    }
}

function updateLoadMoreButton(total) {
    const btn = document.getElementById('loadMoreBtn');
    if (btn) {
        btn.style.display = displayedProducts >= total ? 'none' : 'block';
        btn.disabled = displayedProducts >= total;
    }
}

function renderArtisans() {
    const container = document.getElementById('artisansGrid');
    container.innerHTML = artisans.map(artisan => `
        <div class="artisan-card">
            <img src="${artisan.avatar}" alt="${artisan.name}" class="artisan-avatar">
            <h3>${artisan.name}</h3>
            <p class="artisan-craft">${artisan.craft}</p>
            <p class="artisan-location"><i class="fas fa-map-marker-alt"></i> ${artisan.location}</p>
            <div class="artisan-rating">
                ${getStarRating(artisan.rating)}
            </div>
            <button class="btn-view-artisan" onclick="viewArtisan('${artisan.name}')">
                View Collection
            </button>
        </div>
    `).join('');
}

function showQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('quickViewModal');
    const body = document.getElementById('quickViewBody');
    
    body.innerHTML = `
        <div class="quick-view-grid">
            <div class="quick-view-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="quick-view-details">
                <h2>${product.name}</h2>
                <p class="quick-view-artisan">By ${product.artisan}</p>
                
                <div class="quick-view-rating">
                    ${getStarRating(product.rating)}
                    <span>${product.rating} • ${Math.floor(Math.random() * 100) + 50} reviews</span>
                </div>
                
                <div class="quick-view-price">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                
                <p class="quick-view-description">${product.description}</p>
                
                <div class="quick-view-specs">
                    <div class="spec">
                        <i class="fas fa-palette"></i>
                        <span><strong>Material:</strong> ${product.material}</span>
                    </div>
                    <div class="spec">
                        <i class="fas fa-tint"></i>
                        <span><strong>Color:</strong> ${product.color}</span>
                    </div>
                    <div class="spec">
                        <i class="fas fa-ruler-combined"></i>
                        <span><strong>Dimensions:</strong> ${product.dimensions}</span>
                    </div>
                </div>
                
                <div class="quick-view-stock">
                    <i class="fas fa-check-circle"></i>
                    <span>${product.stock} items in stock</span>
                </div>
                
                <div class="quick-view-actions">
                    <button class="btn-add-to-cart" onclick="addToCart('${product.name}', ${product.price}, '${product.image}'); closeQuickView();">
                        <i class="fas fa-shopping-bag"></i> Add to Cart
                    </button>
                    <button class="btn-buy-now" onclick="buyNow(${product.id})">
                        <i class="fas fa-bolt"></i> Buy Now
                    </button>
                    <button class="btn-wishlist" onclick="addToWishlist(${product.id})">
                        <i class="far fa-heart"></i> Save
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

function closeQuickView() {
    document.getElementById('quickViewModal').style.display = 'none';
}

function addToCart(name, price, image = '') {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: Date.now(),
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    showToast(`${name} added to cart!`, 'success');
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    showToast('Item removed from cart', 'info');
}

function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) {
            removeFromCart(itemId);
            return;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCart();
    }
}

function renderCart() {
    const container = document.getElementById('cartItems');
    const totalElement = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        totalElement.textContent = '$0.00';
        return;
    }
    
    let total = 0;
    container.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image || 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=100&h=100&fit=crop'}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} each</p>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="cart-item-total">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
            </div>
        `;
    }).join('');
    
    totalElement.textContent = `$${total.toFixed(2)}`;
}

function showCart() {
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('cartOverlay').classList.add('active');
    renderCart();
}

function hideCart() {
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('cartOverlay').classList.remove('active');
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCart();
        showToast('Cart cleared', 'info');
    }
}

function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'warning');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showToast(`Proceeding to checkout: $${total.toFixed(2)}`, 'success');
    setTimeout(() => {
        alert(`Checkout completed! Total: $${total.toFixed(2)}\nThank you for shopping with CraftCommerce!`);
        clearCart();
        hideCart();
    }, 1500);
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = totalItems;
    });
}

function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    if (!wishlist.find(item => item.id === productId)) {
        wishlist.push(product);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        showToast(`${product.name} added to wishlist!`, 'success');
    } else {
        showToast('Already in wishlist!', 'info');
    }
}

function buyNow(productId) {
    const product = products.find(p => p.id === productId);
    addToCart(product.name, product.price, product.image);
    setTimeout(() => {
        showCart();
    }, 500);
}

function subscribeNewsletter(event) {
    event.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    const consent = document.getElementById('newsletterConsent').checked;
    
    if (!consent) {
        showToast('Please agree to receive emails', 'warning');
        return;
    }
    
    let subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];
    subscribers.push({ email, date: new Date().toISOString() });
    localStorage.setItem('subscribers', JSON.stringify(subscribers));
    
    showToast(`Thank you! Welcome to our community.`, 'success');
    event.target.reset();
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function toggleSearch() {
    const searchBar = document.getElementById('searchBar');
    searchBar.style.display = searchBar.style.display === 'none' ? 'block' : 'none';
}

function toggleUserMenu() {
    const menu = document.getElementById('userMenu');
    menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
}

function searchProducts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    if (!query.trim()) return;
    
    const results = products.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.artisan.toLowerCase().includes(query)
    );
    
    if (results.length > 0) {
        products = results;
        displayedProducts = 8;
        renderProducts();
        showToast(`Found ${results.length} products for "${query}"`, 'success');
    } else {
        showToast(`No products found for "${query}"`, 'info');
    }
}

function showCategory(category) {
    document.getElementById('categoryFilter').value = category === 'new' ? 'all' : category;
    filterByCategory();
    showToast(`Showing ${category} products`, 'info');
}

function viewArtisan(name) {
    showToast(`Viewing ${name}'s collection`, 'info');
}

function logout() {
    showToast('Logged out successfully', 'success');
    document.getElementById('userMenu').style.display = 'none';
}

function setupEventListeners() {
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.user-menu') && !e.target.closest('.nav-icon.user')) {
            document.getElementById('userMenu').style.display = 'none';
        }
    });
    
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeQuickView();
            hideCart();
            document.getElementById('userMenu').style.display = 'none';
            document.getElementById('searchBar').style.display = 'none';
        }
    });
    
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const navLinks = document.querySelector('.nav-links');
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
    }
}

document.addEventListener('DOMContentLoaded', initApp);