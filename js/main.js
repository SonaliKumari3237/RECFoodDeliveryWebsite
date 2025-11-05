// Main JavaScript functionality

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const cartCountElement = document.querySelector('.cart-count');

// Cart functionality - make it globally available
window.cart = JSON.parse(localStorage.getItem('foodCart')) || [];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    updateCartCount();
    initializeAnimations();
});

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        }
    });
}

function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Cart Management - make functions globally available
window.addToCart = function addToCart(item) {
    const existingItem = window.cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        window.cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCartInStorage();
    updateCartCount();
    showNotification(`${item.name} added to cart!`, 'success');
}

window.removeFromCart = function removeFromCart(itemId) {
    window.cart = window.cart.filter(item => item.id !== itemId);
    updateCartInStorage();
    updateCartCount();
}

window.updateCartQuantity = function updateCartQuantity(itemId, quantity) {
    const item = window.cart.find(cartItem => cartItem.id === itemId);
    if (item) {
        if (quantity <= 0) {
            window.removeFromCart(itemId);
        } else {
            item.quantity = quantity;
            updateCartInStorage();
            updateCartCount();
        }
    }
}

function updateCartInStorage() {
    localStorage.setItem('foodCart', JSON.stringify(window.cart));
}

function updateCartCount() {
    const totalItems = window.cart.reduce((total, item) => total + item.quantity, 0);
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
        
        // Add animation when count changes
        cartCountElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartCountElement.style.transform = 'scale(1)';
        }, 200);
    }
}

window.getCartTotal = function getCartTotal() {
    return window.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

window.clearCart = function clearCart() {
    window.cart = [];
    updateCartInStorage();
    updateCartCount();
}

// Notification system - make globally available
window.showNotification = function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

    // Add to page
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        removeNotification(notification);
    });

    // Auto remove after 3 seconds
    setTimeout(() => {
        removeNotification(notification);
    }, 3000);
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Animation initialization
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .restaurant-card, .category-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Utility functions
function formatPrice(price) {
    return `₹${price.toFixed(0)}`;
}

function formatTime(minutes) {
    if (minutes < 60) {
        return `${minutes} mins`;
    } else {
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return `${hours}h ${remainingMinutes}m`;
    }
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Search functionality
function searchRestaurants(query) {
    // This would typically connect to an API
    // For now, we'll filter from our sample data
    const restaurants = getSampleRestaurants();
    return restaurants.filter(restaurant => 
        restaurant.name.toLowerCase().includes(query.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(query.toLowerCase())
    );
}

// Sample data (in a real app, this would come from an API)
function getSampleRestaurants() {
    return [
        {
            id: '1',
            name: 'Pizza Palace',
            cuisine: 'Italian',
            rating: 4.5,
            deliveryTime: 30,
            deliveryFee: 49,
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Popular'
        },
        {
            id: '2',
            name: 'Burger Barn',
            cuisine: 'American',
            rating: 4.2,
            deliveryTime: 25,
            deliveryFee: 39,
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Fast Delivery'
        },
        {
            id: '3',
            name: 'Sushi Zen',
            cuisine: 'Japanese',
            rating: 4.7,
            deliveryTime: 40,
            deliveryFee: 79,
            image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Premium'
        },
        {
            id: '4',
            name: 'Taco Fiesta',
            cuisine: 'Mexican',
            rating: 4.3,
            deliveryTime: 20,
            deliveryFee: 29,
            image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Spicy'
        },
        {
            id: '5',
            name: 'Curry House',
            cuisine: 'Indian',
            rating: 4.4,
            deliveryTime: 35,
            deliveryFee: 39,
            image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Authentic'
        },
        {
            id: '6',
            name: 'Dragon Palace',
            cuisine: 'Chinese',
            rating: 4.1,
            deliveryTime: 28,
            deliveryFee: 49,
            image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            badge: 'Family Favorite'
        }
    ];
}

function getSampleMenuItems(restaurantId) {
    const menuItems = {
        '1': [ // Pizza Palace
            {
                id: 'p1',
                restaurantId: '1',
                name: 'Margherita Pizza',
                description: 'Fresh tomatoes, mozzarella, basil',
                price: 299,
                category: 'Pizza',
                image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'p2',
                restaurantId: '1',
                name: 'Pepperoni Pizza',
                description: 'Classic pepperoni with mozzarella',
                price: 349,
                category: 'Pizza',
                image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'p3',
                restaurantId: '1',
                name: 'Caesar Salad',
                description: 'Crisp romaine, parmesan, croutons',
                price: 199,
                category: 'Salads',
                image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ],
        '2': [ // Burger Barn
            {
                id: 'b1',
                restaurantId: '2',
                name: 'Classic Burger',
                description: 'Beef patty, lettuce, tomato, onion',
                price: 249,
                category: 'Burgers',
                image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'b2',
                restaurantId: '2',
                name: 'Bacon Cheeseburger',
                description: 'With crispy bacon and cheddar',
                price: 329,
                category: 'Burgers',
                image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'b3',
                restaurantId: '2',
                name: 'French Fries',
                description: 'Crispy golden fries',
                price: 149,
                category: 'Sides',
                image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ],
        '4': [ // Taco Fiesta
            {
                id: 't1',
                restaurantId: '4',
                name: 'Beef Tacos',
                description: 'Seasoned ground beef, lettuce, cheese, tomatoes, sour cream',
                price: 199,
                category: 'Tacos',
                image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 't2',
                restaurantId: '4',
                name: 'Chicken Quesadilla',
                description: 'Grilled chicken, melted cheese, peppers, onions',
                price: 249,
                category: 'Quesadillas',
                image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ],
        '5': [ // Curry House
            {
                id: 'c1',
                restaurantId: '5',
                name: 'Butter Chicken',
                description: 'Tender chicken in creamy tomato curry sauce',
                price: 319,
                category: 'Curry',
                image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'c2',
                restaurantId: '5',
                name: 'Biryani',
                description: 'Fragrant basmati rice with spiced chicken and saffron',
                price: 349,
                category: 'Rice',
                image: 'https://images.unsplash.com/photo-1563379091339-03246963d29c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ]
    };
    
    return menuItems[restaurantId] || [];
}

// Handle image errors globally
window.handleImageError = function handleImageError(img) {
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjZmY2YjZiIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0iY2VudHJhbCIgZmlsbD0id2hpdGUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNiI+Rm9vZCBJbWFnZTwvdGV4dD4KPHN2Zz4=';
    img.alt = 'Food placeholder image';
    img.onerror = null; // Prevent infinite loop
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        addToCart: window.addToCart,
        removeFromCart: window.removeFromCart,
        updateCartQuantity: window.updateCartQuantity,
        getCartTotal: window.getCartTotal,
        clearCart: window.clearCart,
        showNotification: window.showNotification,
        getSampleRestaurants,
        getSampleMenuItems,
        formatPrice,
        formatTime,
        handleImageError: window.handleImageError
    };
}
