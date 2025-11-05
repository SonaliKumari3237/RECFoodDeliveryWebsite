// Home page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadPopularRestaurants();
    initializeHeroSearch();
    initializeCategoryCards();
});

// Load popular restaurants
function loadPopularRestaurants() {
    const restaurantsGrid = document.getElementById('popularRestaurants');
    if (!restaurantsGrid) return;

    // Show loading spinner
    restaurantsGrid.innerHTML = '<div class="loading"><div class="spinner"></div></div>';

    // Simulate API call delay
    setTimeout(() => {
        const restaurants = getSampleRestaurants().slice(0, 6); // Show first 6 restaurants
        displayRestaurants(restaurants, restaurantsGrid);
    }, 500);
}

// Display restaurants in grid
function displayRestaurants(restaurants, container) {
    container.innerHTML = '';
    
    restaurants.forEach((restaurant, index) => {
        const restaurantCard = createRestaurantCard(restaurant);
        restaurantCard.style.animationDelay = `${index * 0.1}s`;
        container.appendChild(restaurantCard);
    });
}

// Create restaurant card element
function createRestaurantCard(restaurant) {
    const card = document.createElement('div');
    card.className = 'restaurant-card fade-in';
    card.onclick = () => goToMenu(restaurant.id);
    
    card.innerHTML = `
        <div class="restaurant-image">
            <img src="${restaurant.image}" alt="${restaurant.name}" onerror="handleImageError(this)">
            ${restaurant.badge ? `<div class="restaurant-badge">${restaurant.badge}</div>` : ''}
        </div>
        <div class="restaurant-info">
            <div class="restaurant-header">
                <div>
                    <div class="restaurant-name">${restaurant.name}</div>
                    <div class="restaurant-cuisine">${restaurant.cuisine}</div>
                </div>
                <div class="restaurant-rating">
                    <i class="fas fa-star"></i>
                    ${restaurant.rating}
                </div>
            </div>
            <div class="restaurant-details">
                <div class="delivery-time">
                    <i class="fas fa-clock"></i>
                    ${restaurant.deliveryTime} mins
                </div>
                <div class="delivery-fee">
                    ${restaurant.deliveryFee === 0 ? 'Free delivery' : `₹${restaurant.deliveryFee} delivery`}
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Initialize hero search functionality
function initializeHeroSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Add search suggestions (optional enhancement)
        searchInput.addEventListener('input', debounce(showSearchSuggestions, 300));
    }
}

// Perform search and redirect to restaurants page
function performSearch() {
    const searchInput = document.querySelector('.search-input');
    const query = searchInput?.value.trim();
    
    if (query) {
        // Store search query in sessionStorage for restaurants page
        sessionStorage.setItem('searchQuery', query);
        window.location.href = 'restaurants.html';
    } else {
        showNotification('Please enter a delivery address or restaurant name', 'error');
    }
}

// Show search suggestions (enhancement)
function showSearchSuggestions() {
    const searchInput = document.querySelector('.search-input');
    const query = searchInput?.value.trim();
    
    if (query && query.length > 2) {
        // In a real app, this would fetch suggestions from an API
        const suggestions = [
            'Pizza Palace',
            'Burger Barn',
            'Sushi Zen',
            'Taco Fiesta',
            'Curry House',
            'Dragon Palace'
        ].filter(name => name.toLowerCase().includes(query.toLowerCase()));
        
        displaySearchSuggestions(suggestions);
    } else {
        hideSearchSuggestions();
    }
}

// Display search suggestions dropdown
function displaySearchSuggestions(suggestions) {
    // Remove existing suggestions
    hideSearchSuggestions();
    
    if (suggestions.length === 0) return;
    
    const searchInput = document.querySelector('.search-input');
    const suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'search-suggestions';
    suggestionsContainer.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border: 1px solid #ddd;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        z-index: 1000;
        max-height: 200px;
        overflow-y: auto;
    `;
    
    suggestions.forEach(suggestion => {
        const suggestionItem = document.createElement('div');
        suggestionItem.className = 'suggestion-item';
        suggestionItem.textContent = suggestion;
        suggestionItem.style.cssText = `
            padding: 12px 15px;
            cursor: pointer;
            border-bottom: 1px solid #eee;
            transition: background-color 0.2s ease;
        `;
        
        suggestionItem.addEventListener('mouseenter', () => {
            suggestionItem.style.backgroundColor = '#f8f9fa';
        });
        
        suggestionItem.addEventListener('mouseleave', () => {
            suggestionItem.style.backgroundColor = 'white';
        });
        
        suggestionItem.addEventListener('click', () => {
            searchInput.value = suggestion;
            hideSearchSuggestions();
            performSearch();
        });
        
        suggestionsContainer.appendChild(suggestionItem);
    });
    
    // Position suggestions relative to search input
    const heroSearch = document.querySelector('.hero-search');
    heroSearch.style.position = 'relative';
    heroSearch.appendChild(suggestionsContainer);
}

// Hide search suggestions
function hideSearchSuggestions() {
    const existingSuggestions = document.querySelector('.search-suggestions');
    if (existingSuggestions) {
        existingSuggestions.remove();
    }
}

// Initialize category cards
function initializeCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            if (category) {
                // Store selected category and redirect to restaurants page
                sessionStorage.setItem('selectedCategory', category);
                window.location.href = 'restaurants.html';
            }
        });
        
        // Add hover effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Navigate to menu page
function goToMenu(restaurantId) {
    sessionStorage.setItem('selectedRestaurant', restaurantId);
    window.location.href = 'menu.html';
}

// Handle image loading errors
function handleImageError(img) {
    // Use the same reliable base64 SVG as in main.js
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjZmY2YjZiIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0iY2VudHJhbCIgZmlsbD0id2hpdGUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNiI+Rm9vZCBJbWFnZTwvdGV4dD4KPHN2Zz4=';
    img.alt = 'Food placeholder image';
    img.onerror = null; // Prevent infinite loop
}

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effects to navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#fff';
        navbar.style.backdropFilter = 'none';
    }
});

// Intersection Observer for animations
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-up');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe sections for animation
    document.querySelectorAll('.features, .popular-restaurants, .categories').forEach(section => {
        observer.observe(section);
    });
};

// Initialize observers when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeElements);
} else {
    observeElements();
}
