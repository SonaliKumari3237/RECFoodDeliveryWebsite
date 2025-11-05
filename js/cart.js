// Cart page JavaScript

let deliveryAddress = '123 Main St, City, State 12345';
const TAX_RATE = 0.0875; // 8.75% tax rate

// Ensure cart variable is available globally
window.cart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];

// DOM Elements
let emptyCartState, cartLayout, cartItemsContainer, summaryDetails;
let deliveryAddressElement, estimatedDeliveryElement, orderSubtotal, orderTax;
let orderDeliveryFee, orderTotal, recommendedSection, recommendedGrid;
let addressModal, confirmModal;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    try {
        console.log('Initializing cart page...');
        
        // Initialize DOM elements
        initializeDOMElements();
        
        // Ensure cart is loaded from localStorage
        window.cart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
        console.log('Cart loaded:', window.cart.length, 'items');
        
        // Ensure required functions are available
        if (!window.clearCart) {
            window.clearCart = clearCartLocal;
        }
        if (!window.removeFromCart) {
            window.removeFromCart = removeFromCartLocal;
        }
        if (!window.updateCartQuantity) {
            window.updateCartQuantity = updateCartQuantityLocal;
        }
        if (!window.showNotification) {
            window.showNotification = function(msg, type) {
                console.log('Notification:', msg);
            };
        }
        
        displayCartItems();
        loadRecommendedItems();
        initializeAddressForm();
        updateDeliveryAddress();
        
        // Initialize modal event listeners after a short delay
        setTimeout(initializeModalEventListeners, 100);
        
        console.log('Cart page initialized successfully');
    } catch (error) {
        console.error('Error initializing cart page:', error);
        // Show empty cart state as fallback
        if (emptyCartState) {
            emptyCartState.style.display = 'block';
        }
        if (cartLayout) {
            cartLayout.style.display = 'none';
        }
    }
});

// Initialize DOM elements
function initializeDOMElements() {
    emptyCartState = document.getElementById('emptyCartState');
    cartLayout = document.getElementById('cartLayout');
    cartItemsContainer = document.getElementById('cartItemsContainer');
    summaryDetails = document.getElementById('summaryDetails');
    deliveryAddressElement = document.getElementById('deliveryAddress');
    estimatedDeliveryElement = document.getElementById('estimatedDelivery');
    orderSubtotal = document.getElementById('orderSubtotal');
    orderTax = document.getElementById('orderTax');
    orderDeliveryFee = document.getElementById('orderDeliveryFee');
    orderTotal = document.getElementById('orderTotal');
    recommendedSection = document.getElementById('recommendedSection');
    recommendedGrid = document.getElementById('recommendedGrid');
    addressModal = document.getElementById('addressModal');
    confirmModal = document.getElementById('confirmModal');
}

// Display cart items
function displayCartItems() {
    // Ensure we have the latest cart data
    window.cart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
    
    if (window.cart.length === 0) {
        showEmptyCart();
        return;
    }
    
    showCartItems();
    renderCartItems();
    updateOrderSummary();
    calculateEstimatedDelivery();
}

// Show empty cart state
function showEmptyCart() {
    emptyCartState.style.display = 'block';
    cartLayout.style.display = 'none';
    recommendedSection.style.display = 'none';
}

// Show cart items
function showCartItems() {
    emptyCartState.style.display = 'none';
    cartLayout.style.display = 'grid';
    recommendedSection.style.display = 'block';
}

// Render cart items grouped by restaurant
function renderCartItems() {
    if (!cartItemsContainer) return;
    
    cartItemsContainer.innerHTML = '';
    
    // Group items by restaurant
    const itemsByRestaurant = groupCartItemsByRestaurant();
    
    Object.keys(itemsByRestaurant).forEach(restaurantId => {
        const restaurantGroup = createRestaurantGroup(restaurantId, itemsByRestaurant[restaurantId]);
        cartItemsContainer.appendChild(restaurantGroup);
    });
}

// Group cart items by restaurant
function groupCartItemsByRestaurant() {
    const currentCart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
    return currentCart.reduce((groups, item) => {
        const restaurantId = item.restaurantId;
        if (!groups[restaurantId]) {
            groups[restaurantId] = [];
        }
        groups[restaurantId].push(item);
        return groups;
    }, {});
}

// Create restaurant group
function createRestaurantGroup(restaurantId, items) {
    const restaurantGroup = document.createElement('div');
    restaurantGroup.className = 'restaurant-group';
    
    // Get restaurant info
    const restaurantName = items[0].restaurantName || 'Unknown Restaurant';
    const deliveryTime = getRestaurantDeliveryTime(restaurantId);
    const deliveryFee = getRestaurantDeliveryFee(restaurantId);
    
    const restaurantHeader = document.createElement('div');
    restaurantHeader.className = 'restaurant-header';
    restaurantHeader.innerHTML = `
        <div class="restaurant-icon">
            <i class="fas fa-utensils"></i>
        </div>
        <div class="restaurant-info">
            <h3>${restaurantName}</h3>
            <div class="restaurant-delivery-info">
                <i class="fas fa-clock"></i> ${deliveryTime} mins • 
                <i class="fas fa-truck"></i> ${deliveryFee === 0 ? 'Free delivery' : `₹${deliveryFee.toFixed(0)} delivery`}
            </div>
        </div>
    `;
    
    restaurantGroup.appendChild(restaurantHeader);
    
    // Add items
    items.forEach(item => {
        const cartItem = createCartItemElement(item);
        restaurantGroup.appendChild(cartItem);
    });
    
    return restaurantGroup;
}

// Create cart item element
function createCartItemElement(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item fade-in';
    
    cartItem.innerHTML = `
        <div class="item-image">
            <img src="${item.image}" alt="${item.name}" onerror="handleImageError(this)">
        </div>
        <div class="item-details">
            <div class="item-name">${item.name}</div>
            <div class="item-description">${item.description || 'Delicious food item'}</div>
            <div class="item-price">₹${item.price.toFixed(0)} each</div>
        </div>
        <div class="item-actions">
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateItemQuantity('${item.id}', ${item.quantity - 1})" ${item.quantity <= 1 ? 'disabled' : ''}>
                    <i class="fas fa-minus"></i>
                </button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateItemQuantity('${item.id}', ${item.quantity + 1})">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <button class="remove-item-btn" onclick="removeItemConfirm('${item.id}', '${item.name}', event); return false;">
                <i class="fas fa-trash"></i> Remove
            </button>
        </div>
    `;
    
    return cartItem;
}

// Update item quantity
function updateItemQuantity(itemId, newQuantity) {
    console.log('Updating item quantity:', itemId, newQuantity);
    
    if (newQuantity <= 0) {
        const currentCart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
        const item = currentCart.find(item => item.id === itemId);
        removeItemConfirm(itemId, item ? item.name : 'item');
        return;
    }
    
    // Call the global function from main.js
    if (typeof window.updateCartQuantity === 'function') {
        window.updateCartQuantity(itemId, newQuantity);
    } else {
        // Fallback implementation
        updateCartQuantityLocal(itemId, newQuantity);
    }
    
    displayCartItems();
    
    if (typeof window.showNotification === 'function') {
        window.showNotification('Quantity updated', 'success');
    }
}

// Remove item with confirmation
function removeItemConfirm(itemId, itemName, event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    console.log('Remove item confirm:', itemId, itemName);
    
    // Use native browser confirm for reliability
    const confirmed = confirm(`Are you sure you want to remove "${itemName}" from your cart?`);
    
    if (confirmed) {
        console.log('Confirmed removal of item:', itemId);
        
        // Call the global function from main.js
        if (typeof window.removeFromCart === 'function') {
            console.log('Using global removeFromCart function');
            window.removeFromCart(itemId);
        } else {
            console.log('Using local removeFromCart function');
            // Fallback implementation
            removeFromCartLocal(itemId);
        }
        
        // Force refresh the cart display
        displayCartItems();
        
        if (typeof window.showNotification === 'function') {
            window.showNotification(`${itemName} removed from cart`, 'success');
        } else {
            alert(`${itemName} removed from cart`);
        }
    } else {
        console.log('Remove item cancelled');
    }
    
    return false;
}

// Clear cart with confirmation
function clearCartConfirm(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    console.log('Clear cart confirm');
    
    // Use native browser confirm for reliability
    const confirmed = confirm('Are you sure you want to remove all items from your cart?');
    
    if (confirmed) {
        console.log('Confirmed clear cart');
        
        // Call the global function from main.js
        if (typeof window.clearCart === 'function') {
            console.log('Using global clearCart function');
            window.clearCart();
        } else {
            console.log('Using local clearCart function');
            // Fallback implementation
            clearCartLocal();
        }
        
        // Force refresh the cart display
        displayCartItems();
        
        if (typeof window.showNotification === 'function') {
            window.showNotification('Cart cleared successfully', 'success');
        } else {
            alert('Cart cleared successfully');
        }
    } else {
        console.log('Clear cart cancelled');
    }
    
    return false;
}

// Update order summary
function updateOrderSummary() {
    summaryDetails.innerHTML = '';
    
    // Group items by restaurant for summary
    const itemsByRestaurant = groupCartItemsByRestaurant();
    
    Object.keys(itemsByRestaurant).forEach(restaurantId => {
        const restaurantSummary = createRestaurantSummary(restaurantId, itemsByRestaurant[restaurantId]);
        summaryDetails.appendChild(restaurantSummary);
    });
    
    // Update totals
    updateOrderTotals();
}

// Create restaurant summary
function createRestaurantSummary(restaurantId, items) {
    const summaryRestaurant = document.createElement('div');
    summaryRestaurant.className = 'summary-restaurant';
    
    const restaurantName = items[0].restaurantName || 'Unknown Restaurant';
    
    summaryRestaurant.innerHTML = `
        <div class="summary-restaurant-name">
            <i class="fas fa-store"></i>
            ${restaurantName}
        </div>
        <div class="summary-items">
            ${items.map(item => `
                <div class="summary-item">
                    <span>${item.quantity}x ${item.name}</span>
                    <span>₹${(item.price * item.quantity).toFixed(0)}</span>
                </div>
            `).join('')}
        </div>
    `;
    
    return summaryRestaurant;
}

// Fallback cart management functions
function updateCartQuantityLocal(itemId, quantity) {
    const currentCart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
    const item = currentCart.find(cartItem => cartItem.id === itemId);
    if (item) {
        if (quantity <= 0) {
            removeFromCartLocal(itemId);
        } else {
            item.quantity = quantity;
            window.cart = currentCart;
            localStorage.setItem('foodCart', JSON.stringify(currentCart));
            updateCartCountLocal();
        }
    }
}

function removeFromCartLocal(itemId) {
    console.log('Removing item locally:', itemId);
    const currentCart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
    console.log('Cart before removal:', currentCart.length, 'items');
    
    window.cart = currentCart.filter(item => item.id !== itemId);
    localStorage.setItem('foodCart', JSON.stringify(window.cart));
    updateCartCountLocal();
    
    console.log('Cart after removal:', window.cart.length, 'items');
    console.log('LocalStorage after removal:', localStorage.getItem('foodCart'));
}

function clearCartLocal() {
    console.log('Clearing cart locally...');
    console.log('Cart before clearing:', window.cart.length, 'items');
    
    window.cart = [];
    localStorage.setItem('foodCart', JSON.stringify([]));
    updateCartCountLocal();
    
    console.log('Cart after clearing:', window.cart.length, 'items');
    console.log('LocalStorage after clearing:', localStorage.getItem('foodCart'));
    
    // Force page refresh to show empty cart state
    displayCartItems();
    
    console.log('Cart display updated');
}

function updateCartCountLocal() {
    const currentCart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
    const totalItems = currentCart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

// Update order totals
function updateOrderTotals() {
    const currentCart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
    const subtotal = currentCart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * TAX_RATE;
    const deliveryFee = calculateTotalDeliveryFee();
    const total = subtotal + tax + deliveryFee;
    
    if (orderSubtotal) orderSubtotal.textContent = `₹${subtotal.toFixed(0)}`;
    if (orderTax) orderTax.textContent = `₹${tax.toFixed(0)}`;
    if (orderDeliveryFee) orderDeliveryFee.textContent = deliveryFee === 0 ? 'Free' : `₹${deliveryFee.toFixed(0)}`;
    if (orderTotal) orderTotal.textContent = `₹${total.toFixed(0)}`;
}

// Calculate total delivery fee
function calculateTotalDeliveryFee() {
    const currentCart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
    const restaurantIds = [...new Set(currentCart.map(item => item.restaurantId))];
    
    // If multiple restaurants, take the highest delivery fee
    if (restaurantIds.length === 0) return 0;
    
    const deliveryFees = restaurantIds.map(id => getRestaurantDeliveryFee(id));
    return Math.max(...deliveryFees);
}

// Get restaurant delivery time
function getRestaurantDeliveryTime(restaurantId) {
    const restaurantData = {
        '1': 30, // Pizza Palace
        '2': 25, // Burger Barn
        '3': 40, // Sushi Zen
    };
    return restaurantData[restaurantId] || 35;
}

// Get restaurant delivery fee
function getRestaurantDeliveryFee(restaurantId) {
    const restaurantData = {
        '1': 49, // Pizza Palace
        '2': 39, // Burger Barn
        '3': 79, // Sushi Zen
    };
    return restaurantData[restaurantId] || 49;
}

// Calculate estimated delivery time
function calculateEstimatedDelivery() {
    const currentCart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
    if (currentCart.length === 0) return;
    
    const restaurantIds = [...new Set(currentCart.map(item => item.restaurantId))];
    const deliveryTimes = restaurantIds.map(id => getRestaurantDeliveryTime(id));
    
    const maxDeliveryTime = Math.max(...deliveryTimes);
    const minTime = maxDeliveryTime;
    const maxTime = maxDeliveryTime + 15;
    
    if (estimatedDeliveryElement) {
        estimatedDeliveryElement.textContent = `${minTime}-${maxTime} minutes`;
    }
}

// Load recommended items
function loadRecommendedItems() {
    if (!recommendedSection || !recommendedGrid) return;
    
    // Get items from different restaurants not in cart
    const currentCart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
    const cartRestaurantIds = [...new Set(currentCart.map(item => item.restaurantId))];
    const recommendedItems = getRecommendedItems(cartRestaurantIds);
    
    if (recommendedItems.length === 0) {
        recommendedSection.style.display = 'none';
        return;
    }
    
    recommendedGrid.innerHTML = '';
    
    recommendedItems.slice(0, 4).forEach(item => {
        const recommendedItem = createRecommendedItem(item);
        recommendedGrid.appendChild(recommendedItem);
    });
}

// Get recommended items
function getRecommendedItems(excludeRestaurantIds) {
    const allItems = [
        // Items from different restaurants
        {
            id: 'r1',
            name: 'Margherita Pizza',
            restaurantName: 'Pizza Palace',
            restaurantId: '1',
            price: 299,
            image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
        },
        {
            id: 'r2',
            name: 'Classic Burger',
            restaurantName: 'Burger Barn',
            restaurantId: '2',
            price: 249,
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
        },
        {
            id: 'r3',
            name: 'California Roll',
            restaurantName: 'Sushi Zen',
            restaurantId: '3',
            price: 199,
            image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
        },
        {
            id: 'r4',
            name: 'Chicken Tacos',
            restaurantName: 'Taco Fiesta',
            restaurantId: '4',
            price: 179,
            image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
        }
    ];
    
    // Filter out items from restaurants already in cart
    return allItems.filter(item => !excludeRestaurantIds.includes(item.restaurantId));
}

// Create recommended item
function createRecommendedItem(item) {
    const recommendedItem = document.createElement('div');
    recommendedItem.className = 'recommended-item';
    recommendedItem.onclick = () => addRecommendedToCart(item);
    
    recommendedItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" onerror="handleImageError(this)">
        <div class="recommended-item-info">
            <div class="recommended-item-name">${item.name}</div>
            <div class="recommended-item-restaurant">${item.restaurantName}</div>
            <div class="recommended-item-price">₹${item.price.toFixed(0)}</div>
        </div>
    `;
    
    return recommendedItem;
}

// Add recommended item to cart
function addRecommendedToCart(item) {
    if (typeof window.addToCart === 'function') {
        window.addToCart({
            ...item,
            description: 'Recommended item'
        });
    } else {
        // Fallback implementation
        const existingItem = window.cart.find(cartItem => cartItem.id === item.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            window.cart.push({
                ...item,
                description: 'Recommended item',
                quantity: 1
            });
        }
        localStorage.setItem('foodCart', JSON.stringify(window.cart));
        updateCartCountLocal();
    }
    
    displayCartItems();
    
    if (typeof window.showNotification === 'function') {
        window.showNotification(`${item.name} added to cart!`, 'success');
    }
}

// Address modal functions
function openAddressModal() {
    addressModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Pre-fill current address
    const parts = deliveryAddress.split(', ');
    if (parts.length >= 3) {
        document.getElementById('streetAddress').value = parts[0] || '';
        document.getElementById('city').value = parts[1] || '';
        document.getElementById('state').value = parts[2] || '';
        document.getElementById('zipCode').value = parts[3] || '';
    }
}

function closeAddressModal() {
    addressModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Initialize address form
function initializeAddressForm() {
    const addressForm = document.getElementById('addressForm');
    const changeAddressBtn = document.querySelector('.change-address-btn');
    
    if (changeAddressBtn) {
        changeAddressBtn.addEventListener('click', openAddressModal);
    }
    
    if (addressForm) {
        addressForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveDeliveryAddress();
        });
    }
}

// Save delivery address
function saveDeliveryAddress() {
    const streetAddress = document.getElementById('streetAddress').value.trim();
    const apartment = document.getElementById('apartment').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value;
    const zipCode = document.getElementById('zipCode').value.trim();
    
    if (!streetAddress || !city || !state || !zipCode) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Build address string
    let newAddress = streetAddress;
    if (apartment) {
        newAddress += `, ${apartment}`;
    }
    newAddress += `, ${city}, ${state} ${zipCode}`;
    
    deliveryAddress = newAddress;
    updateDeliveryAddress();
    closeAddressModal();
    showNotification('Delivery address updated', 'success');
}

// Update delivery address display
function updateDeliveryAddress() {
    if (deliveryAddressElement) {
        deliveryAddressElement.textContent = deliveryAddress;
    }
}

// Confirmation modal functions
function showConfirmModal(title, message, onConfirm) {
    try {
        const confirmTitle = document.getElementById('confirmTitle');
        const confirmMessage = document.getElementById('confirmMessage');
        const confirmButton = document.getElementById('confirmAction');
        
        if (!confirmTitle || !confirmMessage || !confirmButton || !confirmModal) {
            console.error('Modal elements not found');
            return;
        }
        
        confirmTitle.textContent = title;
        confirmMessage.textContent = message;
        
        // Remove any existing event listeners
        const newConfirmButton = confirmButton.cloneNode(true);
        confirmButton.parentNode.replaceChild(newConfirmButton, confirmButton);
        
        // Add new event listener
        newConfirmButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            try {
                onConfirm();
            } catch (error) {
                console.error('Error in confirm action:', error);
                closeConfirmModal();
            }
        });
        
        confirmModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
    } catch (error) {
        console.error('Error showing confirm modal:', error);
    }
}

function closeConfirmModal() {
    try {
        if (confirmModal) {
            confirmModal.style.display = 'none';
        }
        document.body.style.overflow = 'auto';
    } catch (error) {
        console.error('Error closing confirm modal:', error);
    }
}

// Proceed to checkout
function proceedToCheckout() {
    const currentCart = window.cart || JSON.parse(localStorage.getItem('foodCart')) || [];
    
    if (currentCart.length === 0) {
        if (typeof window.showNotification === 'function') {
            window.showNotification('Your cart is empty', 'error');
        }
        return;
    }
    
    // In a real app, this would redirect to a payment page
    if (typeof window.showNotification === 'function') {
        window.showNotification('Redirecting to checkout...', 'success');
    }
    
    setTimeout(() => {
        // Simulate successful order
        const orderTotalElement = document.getElementById('orderTotal');
        const orderTotal = orderTotalElement ? orderTotalElement.textContent : '₹0';
        
        showConfirmModal(
            'Order Placed Successfully!',
            `Your order total is ${orderTotal}. You will receive a confirmation email shortly.`,
            () => {
                if (typeof window.clearCart === 'function') {
                    window.clearCart();
                } else {
                    clearCartLocal();
                }
                closeConfirmModal();
                window.location.href = 'index.html';
            }
        );
    }, 1500);
}

// Handle image errors
function handleImageError(img) {
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjZmY2YjZiIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0iY2VudHJhbCIgZmlsbD0id2hpdGUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNiI+Rm9vZCBJbWFnZTwvdGV4dD4KPHN2Zz4=';
    img.alt = 'Food placeholder image';
    img.onerror = null; // Prevent infinite loop
}

// Close modals when clicking outside - initialize after DOM is ready
function initializeModalEventListeners() {
    if (addressModal) {
        addressModal.addEventListener('click', function(e) {
            if (e.target === addressModal) {
                closeAddressModal();
            }
        });
    }

    if (confirmModal) {
        confirmModal.addEventListener('click', function(e) {
            if (e.target === confirmModal) {
                closeConfirmModal();
            }
        });
    }

    // Handle escape key to close modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (addressModal && addressModal.style.display === 'flex') {
                closeAddressModal();
            }
            if (confirmModal && confirmModal.style.display === 'flex') {
                closeConfirmModal();
            }
        }
    });
}
