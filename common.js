
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
    initializeFavorites();
    setupEventDelegation();
});

function initializeCart() {
    updateCartCount();
}

function initializeFavorites() {
    updateFavCount();
    // Initialize favorite icons for both item types
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    document.querySelectorAll('.fav').forEach(icon => {
        const itemDiv = icon.closest('.item, .item-container'); // Match both class names
        if (itemDiv && favorites.some(item => item.id === itemDiv.dataset.id)) {
            icon.src = "Assets/Images/favorite-red.png";
            icon.classList.add('favorited');
        }
    });
}

function setupEventDelegation() {
    document.addEventListener('click', function(e) {
        // Add to cart functionality
        if (e.target.classList.contains('add-to-cart')) {
            handleAddToCart(e);
        }
        
        // Favorite functionality
        if (e.target.classList.contains('fav')) {
            handleFavorite(e);
        }
        
        // View details functionality
        if (e.target.classList.contains('view-details') || 
           (e.target.tagName === 'A' && e.target.classList.contains('view'))) {
            handleViewDetails(e);
        }
    });
}

function handleAddToCart(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const itemDiv = e.target.closest('.item, .item-container'); // Match both class names
    if (!itemDiv) return;
    
    const id = itemDiv.dataset.id;
    const name = itemDiv.dataset.name;
    const price = parseFloat(itemDiv.dataset.price);
    const image = itemDiv.dataset.image;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingIndex = cart.findIndex(i => i.id === id);
    
    if (existingIndex >= 0) {
        cart[existingIndex].qty = (cart[existingIndex].qty || 1) + 1;
    } else {
        cart.push({ 
            id, 
            name, 
            price, 
            image, 
            qty: 1,
            size: itemDiv.dataset.size || 'N/A',
            color: itemDiv.dataset.color || 'N/A',
            material: itemDiv.dataset.material || 'N/A',
            seller: itemDiv.dataset.seller || 'Generic Seller'
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`"${name}" added to cart`);
}

function handleFavorite(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const icon = e.target;
    const itemDiv = icon.closest('.item, .item-container'); // Match both class names
    if (!itemDiv) return;
    
    const id = itemDiv.dataset.id;
    const name = itemDiv.dataset.name;
    
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const existingIndex = favorites.findIndex(i => i.id === id);
    
    if (existingIndex === -1) {
        favorites.push({ 
            id, 
            name, 
            price: parseFloat(itemDiv.dataset.price),
            image: itemDiv.dataset.image,
            size: itemDiv.dataset.size || 'N/A',
            color: itemDiv.dataset.color || 'N/A',
            material: itemDiv.dataset.material || 'N/A',
            seller: itemDiv.dataset.seller || 'Generic Seller'
        });
        icon.src = "Assets/Images/favorite-red.png";
        icon.classList.add('favorited');
        showToast(`"${name}" added to Favorites`);
    } else {
        favorites.splice(existingIndex, 1);
        icon.src = "Assets/Images/favorite.png";
        icon.classList.remove('favorited');
        showToast(`"${name}" removed from Favorites`);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavCount();
}


function handleViewDetails(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const link = e.target.classList.contains('view-details') ? e.target : 
                (e.target.tagName === 'A' && e.target.classList.contains('view-details') ? e.target : null);
    if (!link) return;
    
    const itemDiv = link.closest('.item, .item-container');
    if (!itemDiv) return;
    
    const productDetails = {
        id: itemDiv.dataset.id,
        name: itemDiv.dataset.name,
        price: parseFloat(itemDiv.dataset.price),
        image: itemDiv.dataset.image,
        size: itemDiv.dataset.size || 'N/A',
        color: itemDiv.dataset.color || 'N/A',
        material: itemDiv.dataset.material || 'N/A',
        seller: itemDiv.dataset.seller || 'Generic Seller',
        description: itemDiv.querySelector('.detail p') ? 
                    itemDiv.querySelector('.detail p').textContent : 
                    'No description available',
        rating: itemDiv.querySelector('.rating .star') ? 
               itemDiv.querySelector('.rating .star').textContent : '★★★★☆',
        reviews: 32, 
        sold: 154    
    };
    
    localStorage.setItem('currentProduct', JSON.stringify(productDetails));
    window.location.href = `Detail.html?id=${productDetails.id}`;
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = totalItems;
    });
}

function updateFavCount() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    document.querySelectorAll('.fav-count').forEach(el => {
        el.textContent = favorites.length;
    });
}

function showToast(message) {
    const existingToasts = document.querySelectorAll('.toast-message');
    existingToasts.forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Inject CSS if not already present
if (!document.querySelector('style[data-toast-style]')) {
    const style = document.createElement('style');
    style.setAttribute('data-toast-style', 'true');
    style.textContent = `
        .toast-message {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background-color: #333;
            color: white;
            padding: 12px 24px;
            border-radius: 4px;
            z-index: 1000;
            opacity: 1;
            transition: opacity 0.3s ease;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }
        
        .toast-message.fade-out {
            opacity: 0;
        }
        
        .favorited {
            filter: brightness(0) saturate(100%) invert(27%) sepia(51%) saturate(2878%) hue-rotate(346deg) brightness(104%) contrast(97%);
        }
    `;
    document.head.appendChild(style);
}



//Search Functionality
function handleSearch(e) {
    e.preventDefault();
    
    const searchInput = document.querySelector('.search-bar input[type="text"]');
    const searchTerm = searchInput.value.trim().toLowerCase();
    const categoryDropdown = document.querySelector('.defaultOption');
    const selectedCategory = categoryDropdown.textContent.trim();
    
    if (!searchTerm) {
        showToast("Please enter a search term");
        return;
    }
    
    // Create a results container or use existing one
    let resultsContainer = document.querySelector('.search-results');
    if (!resultsContainer) {
        resultsContainer = document.createElement('div');
        resultsContainer.className = 'search-results';
        document.querySelector('main').prepend(resultsContainer);
    }
    
    // Clear previous results
    resultsContainer.innerHTML = '';
    
    // Create results header
    const resultsHeader = document.createElement('h2');
    resultsHeader.textContent = `Search results for "${searchTerm}"${selectedCategory !== 'All Categories' ? ` in ${selectedCategory}` : ''}`;
    resultsContainer.appendChild(resultsHeader);
    
    // Get all products
    const products = Array.from(document.querySelectorAll('.item, .item-container'));
    
    // Filter products
    const matchingProducts = products.filter(product => {
        const name = product.dataset.name.toLowerCase();
        const category = product.dataset.category || '';
        const matchesSearch = name.includes(searchTerm);
        const matchesCategory = selectedCategory === 'All Categories' || 
                              category.toLowerCase() === selectedCategory.toLowerCase();
        return matchesSearch && matchesCategory;
    });
    
    if (matchingProducts.length === 0) {
        resultsContainer.innerHTML += '<p>No products found matching your search.</p>';
        return;
    }
    
    // Display matching products
    matchingProducts.forEach(product => {
        const productClone = product.cloneNode(true);
        productClone.style.display = 'block'; // Ensure it's visible
        resultsContainer.appendChild(productClone);
    });
    
    // Scroll to results
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}