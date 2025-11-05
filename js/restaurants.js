// Restaurants page JavaScript

let allRestaurants = [];
let filteredRestaurants = [];
let currentPage = 1;
const itemsPerPage = 12;

// DOM Elements
const restaurantsGrid = document.getElementById('restaurantsGrid');
const searchInput = document.getElementById('restaurantSearch');
const clearSearchBtn = document.getElementById('clearSearch');
const cuisineFilter = document.getElementById('cuisineFilter');
const ratingFilter = document.getElementById('ratingFilter');
const deliveryTimeFilter = document.getElementById('deliveryTimeFilter');
const sortBySelect = document.getElementById('sortBy');
const clearFiltersBtn = document.getElementById('clearFilters');
const resultsCount = document.getElementById('resultsCount');
const noResults = document.getElementById('noResults');
const gridViewBtn = document.getElementById('gridView');
const listViewBtn = document.getElementById('listView');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const loadMoreContainer = document.querySelector('.load-more-container');
const categoryPills = document.querySelectorAll('.category-pill');

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadRestaurants();
    initializeFilters();
    initializeSearch();
    initializeViewToggle();
    initializeCategoryPills();
    checkForSearchQuery();
    checkForSelectedCategory();
});

// Load all restaurants
function loadRestaurants() {
    // Simulate API call
    setTimeout(() => {
        allRestaurants = getExtendedRestaurantsData();
        filteredRestaurants = [...allRestaurants];
        displayRestaurants();
        updateResultsCount();
    }, 500);
}

// Get extended restaurants data
function getExtendedRestaurantsData() {
    return [
        {
            id: '1',
            name: 'Pizza Palace',
            cuisine: 'italian',
            rating: 4.5,
            deliveryTime: 30,
            deliveryFee: 49,
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Popular',
            description: 'Authentic Italian pizzas with fresh ingredients'
        },
        {
            id: '2',
            name: 'Burger Barn',
            cuisine: 'american',
            rating: 4.2,
            deliveryTime: 25,
            deliveryFee: 39,
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Fast Delivery',
            description: 'Juicy burgers and crispy fries'
        },
        {
            id: '3',
            name: 'Sushi Zen',
            cuisine: 'japanese',
            rating: 4.7,
            deliveryTime: 40,
            deliveryFee: 79,
            image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Premium',
            description: 'Fresh sushi and traditional Japanese dishes'
        },
        {
            id: '4',
            name: 'Taco Fiesta',
            cuisine: 'mexican',
            rating: 4.3,
            deliveryTime: 20,
            deliveryFee: 29,
            image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Spicy',
            description: 'Authentic Mexican tacos and burritos'
        },
        {
            id: '5',
            name: 'Curry House',
            cuisine: 'indian',
            rating: 4.4,
            deliveryTime: 35,
            deliveryFee: 39,
            image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Authentic',
            description: 'Traditional Indian curries and naan bread'
        },
        {
            id: '6',
            name: 'Dragon Palace',
            cuisine: 'chinese',
            rating: 4.1,
            deliveryTime: 28,
            deliveryFee: 49,
            image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Family Favorite',
            description: 'Classic Chinese dishes and dim sum'
        },
        {
            id: '7',
            name: 'Mediterranean Delights',
            cuisine: 'mediterranean',
            rating: 4.6,
            deliveryTime: 32,
            deliveryFee: 39,
            image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Healthy',
            description: 'Fresh Mediterranean cuisine and salads'
        },
        {
            id: '8',
            name: 'BBQ Express',
            cuisine: 'american',
            rating: 4.0,
            deliveryTime: 45,
            deliveryFee: 69,
            image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Smoky',
            description: 'Smoked meats and BBQ specialties'
        },
        {
            id: '9',
            name: 'Vegan Garden',
            cuisine: 'vegan',
            rating: 4.5,
            deliveryTime: 25,
            deliveryFee: 39,
            image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Plant-Based',
            description: 'Delicious plant-based meals'
        },
        {
            id: '10',
            name: 'Pasta Corner',
            cuisine: 'italian',
            rating: 4.3,
            deliveryTime: 30,
            deliveryFee: 49,
            image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Homemade',
            description: 'Fresh pasta and Italian classics'
        },
        {
            id: '11',
            name: 'Thai Spice',
            cuisine: 'thai',
            rating: 4.4,
            deliveryTime: 38,
            deliveryFee: 49,
            image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Spicy',
            description: 'Authentic Thai flavors and curries'
        },
        {
            id: '12',
            name: 'Greek Taverna',
            cuisine: 'greek',
            rating: 4.2,
            deliveryTime: 35,
            deliveryFee: 39,
            image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Traditional',
            description: 'Traditional Greek dishes and gyros'
        }
    ];
}

// Display restaurants
function displayRestaurants(page = 1) {
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const restaurantsToShow = filteredRestaurants.slice(0, endIndex);
    
    if (restaurantsToShow.length === 0) {
        showNoResults();
        return;
    }
    
    hideNoResults();
    restaurantsGrid.innerHTML = '';
    
    restaurantsToShow.forEach((restaurant, index) => {
        const restaurantCard = createRestaurantCard(restaurant);
        restaurantCard.style.animationDelay = `${(index % itemsPerPage) * 0.1}s`;
        restaurantsGrid.appendChild(restaurantCard);
    });
    
    // Show/hide load more button
    if (filteredRestaurants.length > endIndex) {
        loadMoreContainer.style.display = 'block';
    } else {
        loadMoreContainer.style.display = 'none';
    }
    
    currentPage = page;
}

// Create restaurant card
function createRestaurantCard(restaurant) {
    const card = document.createElement('div');
    card.className = 'restaurant-card fade-in';
    card.onclick = () => goToMenu(restaurant.id);
    
    const deliveryFeeText = restaurant.deliveryFee === 0 
        ? 'Free delivery' 
        : `₹${restaurant.deliveryFee.toFixed(0)} delivery`;
    
    const badgeHtml = restaurant.badge 
        ? `<div class="restaurant-badge">${restaurant.badge}</div>` 
        : '';
    
    card.innerHTML = `
        <div class="restaurant-image">
            <img src="${restaurant.image}" alt="${restaurant.name}" onerror="handleImageError(this)">
            ${badgeHtml}
        </div>
        <div class="restaurant-info">
            <div class="restaurant-header">
                <div>
                    <div class="restaurant-name">${restaurant.name}</div>
                    <div class="restaurant-cuisine">${formatCuisine(restaurant.cuisine)}</div>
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
                <div class="delivery-fee">${deliveryFeeText}</div>
            </div>
        </div>
    `;
    
    return card;
}

// Initialize search functionality
function initializeSearch() {
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
        
        searchInput.addEventListener('input', function() {
            if (this.value.trim()) {
                clearSearchBtn.style.display = 'block';
            } else {
                clearSearchBtn.style.display = 'none';
            }
        });
    }
    
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            searchInput.value = '';
            this.style.display = 'none';
            handleSearch();
        });
    }
}

// Handle search
function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (query === '') {
        filteredRestaurants = [...allRestaurants];
    } else {
        filteredRestaurants = allRestaurants.filter(restaurant => 
            restaurant.name.toLowerCase().includes(query) ||
            restaurant.cuisine.toLowerCase().includes(query) ||
            (restaurant.description && restaurant.description.toLowerCase().includes(query))
        );
    }
    
    applyFilters();
}

// Initialize filters
function initializeFilters() {
    [cuisineFilter, ratingFilter, deliveryTimeFilter, sortBySelect].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });
    
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearAllFilters);
    }
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreRestaurants);
    }
}

// Apply all filters
function applyFilters() {
    let filtered = [...filteredRestaurants];
    
    // If we have a search query, start from search results
    const query = searchInput.value.toLowerCase().trim();
    if (query) {
        filtered = allRestaurants.filter(restaurant => 
            restaurant.name.toLowerCase().includes(query) ||
            restaurant.cuisine.toLowerCase().includes(query) ||
            (restaurant.description && restaurant.description.toLowerCase().includes(query))
        );
    } else {
        filtered = [...allRestaurants];
    }
    
    // Apply cuisine filter
    const cuisineValue = cuisineFilter.value;
    if (cuisineValue) {
        filtered = filtered.filter(restaurant => 
            restaurant.cuisine.toLowerCase() === cuisineValue.toLowerCase()
        );
    }
    
    // Apply rating filter
    const ratingValue = parseFloat(ratingFilter.value);
    if (ratingValue) {
        filtered = filtered.filter(restaurant => restaurant.rating >= ratingValue);
    }
    
    // Apply delivery time filter
    const deliveryTimeValue = parseInt(deliveryTimeFilter.value);
    if (deliveryTimeValue) {
        filtered = filtered.filter(restaurant => restaurant.deliveryTime <= deliveryTimeValue);
    }
    
    // Apply sorting
    const sortValue = sortBySelect.value;
    filtered = sortRestaurants(filtered, sortValue);
    
    filteredRestaurants = filtered;
    currentPage = 1;
    displayRestaurants();
    updateResultsCount();
}

// Sort restaurants
function sortRestaurants(restaurants, sortBy) {
    const sorted = [...restaurants];
    
    switch (sortBy) {
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating);
        case 'delivery-time':
            return sorted.sort((a, b) => a.deliveryTime - b.deliveryTime);
        case 'delivery-fee':
            return sorted.sort((a, b) => a.deliveryFee - b.deliveryFee);
        case 'popular':
        default:
            // Sort by rating with some randomness for "popularity"
            return sorted.sort((a, b) => {
                const scoreA = a.rating + (Math.random() * 0.5);
                const scoreB = b.rating + (Math.random() * 0.5);
                return scoreB - scoreA;
            });
    }
}

// Clear all filters
function clearAllFilters() {
    searchInput.value = '';
    cuisineFilter.value = '';
    ratingFilter.value = '';
    deliveryTimeFilter.value = '';
    sortBySelect.value = 'popular';
    clearSearchBtn.style.display = 'none';
    
    // Clear category pills
    categoryPills.forEach(pill => pill.classList.remove('active'));
    categoryPills[0].classList.add('active'); // Activate "All"
    
    filteredRestaurants = [...allRestaurants];
    currentPage = 1;
    displayRestaurants();
    updateResultsCount();
}

// Initialize view toggle
function initializeViewToggle() {
    if (gridViewBtn) {
        gridViewBtn.addEventListener('click', function() {
            setGridView();
        });
    }
    
    if (listViewBtn) {
        listViewBtn.addEventListener('click', function() {
            setListView();
        });
    }
}

// Set grid view
function setGridView() {
    restaurantsGrid.classList.remove('list-view');
    gridViewBtn.classList.add('active');
    listViewBtn.classList.remove('active');
    localStorage.setItem('restaurantsView', 'grid');
}

// Set list view
function setListView() {
    restaurantsGrid.classList.add('list-view');
    listViewBtn.classList.add('active');
    gridViewBtn.classList.remove('active');
    localStorage.setItem('restaurantsView', 'list');
}

// Initialize category pills
function initializeCategoryPills() {
    categoryPills.forEach(pill => {
        pill.addEventListener('click', function() {
            const category = this.dataset.category;
            selectCategory(category);
            
            // Update active state
            categoryPills.forEach(p => p.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Select category
function selectCategory(category) {
    if (category === '') {
        filteredRestaurants = [...allRestaurants];
        cuisineFilter.value = '';
    } else {
        filteredRestaurants = allRestaurants.filter(restaurant => 
            restaurant.cuisine.toLowerCase().includes(category.toLowerCase())
        );
        
        // Update cuisine filter to match
        const cuisineOptions = Array.from(cuisineFilter.options);
        const matchingOption = cuisineOptions.find(option => 
            option.value.toLowerCase() === category.toLowerCase()
        );
        if (matchingOption) {
            cuisineFilter.value = matchingOption.value;
        }
    }
    
    currentPage = 1;
    displayRestaurants();
    updateResultsCount();
}

// Load more restaurants
function loadMoreRestaurants() {
    currentPage++;
    displayRestaurants(currentPage);
}

// Update results count
function updateResultsCount() {
    const count = filteredRestaurants.length;
    const displayedCount = Math.min(currentPage * itemsPerPage, count);
    
    if (count === 0) {
        resultsCount.textContent = 'No restaurants found';
    } else if (count === allRestaurants.length) {
        resultsCount.textContent = `Showing ${displayedCount} of ${count} restaurants`;
    } else {
        resultsCount.textContent = `Showing ${displayedCount} of ${count} restaurants (filtered from ${allRestaurants.length})`;
    }
}

// Show/hide no results
function showNoResults() {
    restaurantsGrid.style.display = 'none';
    noResults.style.display = 'block';
    loadMoreContainer.style.display = 'none';
}

function hideNoResults() {
    restaurantsGrid.style.display = 'grid';
    noResults.style.display = 'none';
}

// Check for search query from home page
function checkForSearchQuery() {
    const searchQuery = sessionStorage.getItem('searchQuery');
    if (searchQuery) {
        searchInput.value = searchQuery;
        clearSearchBtn.style.display = 'block';
        handleSearch();
        sessionStorage.removeItem('searchQuery');
    }
}

// Check for selected category from home page
function checkForSelectedCategory() {
    const selectedCategory = sessionStorage.getItem('selectedCategory');
    if (selectedCategory) {
        const categoryPill = document.querySelector(`[data-category="${selectedCategory}"]`);
        if (categoryPill) {
            categoryPill.click();
        }
        sessionStorage.removeItem('selectedCategory');
    }
}

// Navigate to menu page
function goToMenu(restaurantId) {
    sessionStorage.setItem('selectedRestaurant', restaurantId);
    window.location.href = 'menu.html';
}

// Format cuisine name
function formatCuisine(cuisine) {
    return cuisine.charAt(0).toUpperCase() + cuisine.slice(1);
}

// Handle image errors
function handleImageError(img) {
    // Use the same reliable base64 SVG as other pages
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjZmY2YjZiIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0iY2VudHJhbCIgZmlsbD0id2hpdGUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNiI+Rm9vZCBJbWFnZTwvdGV4dD4KPHN2Zz4=';
    img.alt = 'Restaurant placeholder image';
    img.onerror = null; // Prevent infinite loop
}

// Debounce function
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

// Restore view preference
document.addEventListener('DOMContentLoaded', function() {
    const savedView = localStorage.getItem('restaurantsView');
    if (savedView === 'list') {
        setListView();
    } else {
        setGridView();
    }
});
