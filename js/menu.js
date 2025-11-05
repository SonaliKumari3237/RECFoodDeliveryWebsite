// Menu page JavaScript

let currentRestaurant = null;
let menuItems = [];
let filteredMenuItems = [];
let currentModalItem = null;
let modalQuantity = 1;

// DOM Elements
const restaurantHeader = document.getElementById('restaurantHeader');
const restaurantName = document.getElementById('restaurantName');
const restaurantCuisine = document.getElementById('restaurantCuisine');
const restaurantRating = document.getElementById('restaurantRating');
const restaurantDeliveryTime = document.getElementById('restaurantDeliveryTime');
const restaurantDeliveryFee = document.getElementById('restaurantDeliveryFee');
const restaurantBanner = document.getElementById('restaurantBanner');
const menuCategories = document.getElementById('menuCategories');
const menuSearch = document.getElementById('menuSearch');
const menuItemsContainer = document.getElementById('menuItemsContainer');
const cartSidebar = document.getElementById('cartSidebar');
const cartItems = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDeliveryFee = document.getElementById('cartDeliveryFee');
const cartTotal = document.getElementById('cartTotal');
const mobileCartButton = document.getElementById('mobileCartButton');
const itemModal = document.getElementById('itemModal');

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadRestaurantInfo();
    loadMenuItems();
    initializeSearch();
    initializeCategories();
    updateCartDisplay();
    initializeMobileCart();
});

// Load restaurant information
function loadRestaurantInfo() {
    const restaurantId = sessionStorage.getItem('selectedRestaurant');
    if (!restaurantId) {
        window.location.href = 'restaurants.html';
        return;
    }

    // Get restaurant data (in a real app, this would be an API call)
    const restaurants = getExtendedRestaurantsData();
    currentRestaurant = restaurants.find(r => r.id === restaurantId);
    
    if (!currentRestaurant) {
        window.location.href = 'restaurants.html';
        return;
    }

    // Update header information
    restaurantName.textContent = currentRestaurant.name;
    restaurantCuisine.textContent = formatCuisine(currentRestaurant.cuisine);
    restaurantRating.textContent = currentRestaurant.rating;
    restaurantDeliveryTime.textContent = currentRestaurant.deliveryTime;
    restaurantDeliveryFee.textContent = currentRestaurant.deliveryFee === 0 
        ? 'Free' 
        : `₹${currentRestaurant.deliveryFee.toFixed(0)}`;
    restaurantBanner.src = currentRestaurant.image;
    restaurantBanner.alt = currentRestaurant.name;

    // Update page title
    document.title = `${currentRestaurant.name} - Menu | FoodJunction`;
}

// Load menu items
function loadMenuItems() {
    if (!currentRestaurant) return;

    // Simulate API call
    setTimeout(() => {
        menuItems = getMenuItemsForRestaurant(currentRestaurant.id);
        filteredMenuItems = [...menuItems];
        displayMenuItems();
        updateMenuCategories();
    }, 500);
}

// Get menu items for restaurant
function getMenuItemsForRestaurant(restaurantId) {
    const allMenuItems = {
        '1': [ // Pizza Palace
            {
                id: 'p1',
                restaurantId: '1',
                name: 'Margherita Pizza',
                description: 'Fresh tomatoes, mozzarella cheese, basil leaves, olive oil',
                price: 299,
                category: 'Pizza',
                image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'p2',
                restaurantId: '1',
                name: 'Pepperoni Pizza',
                description: 'Classic pepperoni with mozzarella cheese and tomato sauce',
                price: 349,
                category: 'Pizza',
                image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'p3',
                restaurantId: '1',
                name: 'Vegetarian Supreme',
                description: 'Bell peppers, mushrooms, onions, olives, tomatoes',
                price: 319,
                category: 'Pizza',
                image: 'https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'p4',
                restaurantId: '1',
                name: 'Caesar Salad',
                description: 'Crisp romaine lettuce, parmesan cheese, croutons, caesar dressing',
                price: 199,
                category: 'Salads',
                image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'p5',
                restaurantId: '1',
                name: 'Garlic Bread',
                description: 'Toasted bread with garlic butter and herbs',
                price: 139,
                category: 'Appetizers',
                image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'p6',
                restaurantId: '1',
                name: 'Tiramisu',
                description: 'Classic Italian dessert with coffee and mascarpone',
                price: 159,
                category: 'Desserts',
                image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ],
        '2': [ // Burger Barn
            {
                id: 'b1',
                restaurantId: '2',
                name: 'Classic Burger',
                description: 'Beef patty, lettuce, tomato, onion, pickles, special sauce',
                price: 249,
                category: 'Burgers',
                image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'b2',
                restaurantId: '2',
                name: 'Bacon Cheeseburger',
                description: 'Beef patty with crispy bacon, cheddar cheese, lettuce, tomato',
                price: 299,
                category: 'Burgers',
                image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            
            {
                id: 'b4',
                restaurantId: '2',
                name: 'French Fries',
                description: 'Crispy golden fries with sea salt',
                price: 119,
                category: 'Sides',
                image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'b5',
                restaurantId: '2',
                name: 'Onion Rings',
                description: 'Crispy beer-battered onion rings with ranch dip',
                price: 139,
                category: 'Sides',
                image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'b6',
                restaurantId: '2',
                name: 'Chocolate Shake',
                description: 'Rich chocolate milkshake topped with whipped cream',
                price: 119,
                category: 'Beverages',
                image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ],
        '3': [ // Sushi Zen
            {
                id: 's1',
                restaurantId: '3',
                name: 'California Roll',
                description: 'Imitation crab, avocado, cucumber, sesame seeds',
                price: 199,
                category: 'Rolls',
                image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 's2',
                restaurantId: '3',
                name: 'Salmon Sashimi',
                description: 'Fresh salmon slices (6 pieces)',
                price: 299,
                category: 'Sashimi',
                image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 's3',
                restaurantId: '3',
                name: 'Dragon Roll',
                description: 'Eel, cucumber topped with avocado and eel sauce',
                price: 349,
                category: 'Rolls',
                image: 'https://images.unsplash.com/photo-1563612116625-3012372fccce?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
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
                image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            
            {
                id: 't4',
                restaurantId: '4',
                name: 'Burrito Bowl',
                description: 'Rice, beans, chicken, salsa, cheese, lettuce',
                price: 279,
                category: 'Bowls',
                image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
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
                image: 'data:image/jpeg;base64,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',
                popular: true
            },
            {
                id: 'c3',
                restaurantId: '5',
                name: 'Naan Bread',
                description: 'Fresh baked Indian flatbread',
                price: 99,
                category: 'Bread',
                image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'c4',
                restaurantId: '5',
                name: 'Samosas',
                description: 'Crispy pastries filled with spiced vegetables',
                price: 149,
                category: 'Appetizers',
                image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ],
        '6': [ // Dragon Palace
            {
                id: 'd1',
                restaurantId: '6',
                name: 'Sweet & Sour Chicken',
                description: 'Crispy chicken with pineapple and bell peppers',
                price: 289,
                category: 'Chicken',
                image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'd2',
                restaurantId: '6',
                name: 'Fried Rice',
                description: 'Wok-fried rice with egg, vegetables, and soy sauce',
                price: 219,
                category: 'Rice',
                image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'd3',
                restaurantId: '6',
                name: 'Spring Rolls',
                description: 'Crispy vegetable spring rolls with sweet chili sauce',
                price: 169,
                category: 'Appetizers',
                image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'd4',
                restaurantId: '6',
                name: 'Chow Mein',
                description: 'Stir-fried noodles with vegetables and choice of protein',
                price: 259,
                category: 'Noodles',
                image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ],
        '7': [ // Mediterranean Delights
            {
                id: 'm1',
                restaurantId: '7',
                name: 'Greek Salad',
                description: 'Fresh vegetables, olives, feta cheese, olive oil dressing',
                price: 239,
                category: 'Salads',
                image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'm2',
                restaurantId: '7',
                name: 'Hummus Platter',
                description: 'Creamy hummus with pita bread, olives, and vegetables',
                price: 199,
                category: 'Appetizers',
                image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'm3',
                restaurantId: '7',
                name: 'Falafel Wrap',
                description: 'Crispy falafel with vegetables and tahini sauce',
                price: 219,
                category: 'Wraps',
                image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'm4',
                restaurantId: '7',
                name: 'Baklava',
                description: 'Sweet pastry with nuts and honey syrup',
                price: 129,
                category: 'Desserts',
                image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ],
        '8': [ // BBQ Express
            {
                id: 'bb1',
                restaurantId: '8',
                name: 'BBQ Ribs',
                description: 'Slow-cooked pork ribs with smoky BBQ sauce',
                price: 449,
                category: 'BBQ',
                image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'bb2',
                restaurantId: '8',
                name: 'Pulled Pork Sandwich',
                description: 'Tender pulled pork with coleslaw on brioche bun',
                price: 319,
                category: 'Sandwiches',
                image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'bb3',
                restaurantId: '8',
                name: 'Brisket Platter',
                description: 'Smoked beef brisket with two sides',
                price: 399,
                category: 'BBQ',
                image: 'data:image/jpeg;base64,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'
            },
            // {
            //     id: 'bb4',
            //     restaurantId: '8',
            //     name: 'Mac & Cheese',
            //     description: 'Creamy macaroni and cheese with breadcrumb topping',
            //     price: 179,
            //     category: 'Sides',
            //     image: 'https://images.unsplash.com/photo-1543352634-a1c851d9b9e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            // }
        ],
        '9': [ // Vegan Garden
            {
                id: 'v1',
                restaurantId: '9',
                name: 'Buddha Bowl',
                description: 'Quinoa, roasted vegetables, chickpeas, tahini dressing',
                price: 279,
                category: 'Bowls',
                image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'v2',
                restaurantId: '9',
                name: 'Avocado Toast',
                description: 'Smashed avocado on sourdough with hemp seeds',
                price: 199,
                category: 'Toast',
                image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'v3',
                restaurantId: '9',
                name: 'Veggie Wrap',
                description: 'Grilled vegetables, hummus, sprouts in spinach wrap',
                price: 219,
                category: 'Wraps',
                image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'v4',
                restaurantId: '9',
                name: 'Green Smoothie',
                description: 'Spinach, banana, mango, coconut milk, chia seeds',
                price: 149,
                category: 'Beverages',
                image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ],
        '10': [ // Italian Bistro
            {
                id: 'i1',
                restaurantId: '10',
                name: 'Spaghetti Carbonara',
                description: 'Classic pasta with eggs, pancetta, parmesan, black pepper',
                price: 329,
                category: 'Pasta',
                image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            {
                id: 'i2',
                restaurantId: '10',
                name: 'Lasagna',
                description: 'Layered pasta with meat sauce, ricotta, mozzarella',
                price: 349,
                category: 'Pasta',
                image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'i3',
                restaurantId: '10',
                name: 'Bruschetta',
                description: 'Toasted bread with tomatoes, basil, garlic',
                price: 169,
                category: 'Appetizers',
                image: 'https://images.unsplash.com/photo-1506280754576-f6fa8a873550?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'i4',
                restaurantId: '10',
                name: 'Gelato',
                description: 'Italian ice cream - vanilla, chocolate, or strawberry',
                price: 119,
                category: 'Desserts',
                image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ],
        '11': [ // Thai Spice
            {
                id: 'th1',
                restaurantId: '11',
                name: 'Pad Thai',
                description: 'Stir-fried rice noodles with shrimp, tofu, peanuts',
                price: 289,
                category: 'Noodles',
                image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            // {
            //     id: 'th2',
            //     restaurantId: '11',
            //     name: 'Green Curry',
            //     description: 'Spicy coconut curry with chicken and vegetables',
            //     price: 319,
            //     category: 'Curry',
            //     image: 'https://images.unsplash.com/photo-1559847844-0113c1c6b2b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
            //     popular: true
            // },
            {
                id: 'th3',
                restaurantId: '11',
                name: 'Tom Yum Soup',
                description: 'Spicy and sour soup with shrimp and mushrooms',
                price: 219,
                category: 'Soups',
                image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            // {
            //     id: 'th4',
            //     restaurantId: '11',
            //     name: 'Mango Sticky Rice',
            //     description: 'Sweet sticky rice with fresh mango and coconut milk',
            //     price: 159,
            //     category: 'Desserts',
            //     image: 'https://images.unsplash.com/photo-1563379091339-03246963d29c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            // }
        ],
        '12': [ // Greek Taverna
            {
                id: 'g1',
                restaurantId: '12',
                name: 'Gyro Platter',
                description: 'Grilled lamb with tzatziki, pita, and Greek salad',
                price: 349,
                category: 'Platters',
                image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200',
                popular: true
            },
            // {
            //     id: 'g2',
            //     restaurantId: '12',
            //     name: 'Moussaka',
            //     description: 'Layered eggplant, meat sauce, and béchamel',
            //     price: 329,
            //     category: 'Traditional',
            //     image: 'https://images.unsplash.com/photo-1544367925-7ad5ac882d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            // },
            {
                id: 'g3',
                restaurantId: '12',
                name: 'Dolmades',
                description: 'Grape leaves stuffed with rice and herbs',
                price: 189,
                category: 'Appetizers',
                image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            },
            {
                id: 'g4',
                restaurantId: '12',
                name: 'Greek Coffee',
                description: 'Traditional Greek coffee served with a glass of water',
                price: 79,
                category: 'Beverages',
                image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200'
            }
        ]
    };

    return allMenuItems[restaurantId] || [];
}

// Display menu items
function displayMenuItems() {
    menuItemsContainer.innerHTML = '';

    if (filteredMenuItems.length === 0) {
        showNoItems();
        return;
    }

    // Group items by category
    const itemsByCategory = groupItemsByCategory(filteredMenuItems);
    
    Object.keys(itemsByCategory).forEach(category => {
        const section = createMenuSection(category, itemsByCategory[category]);
        menuItemsContainer.appendChild(section);
    });
}

// Group items by category
function groupItemsByCategory(items) {
    return items.reduce((groups, item) => {
        const category = item.category;
        if (!groups[category]) {
            groups[category] = [];
        }
        groups[category].push(item);
        return groups;
    }, {});
}

// Create menu section
function createMenuSection(category, items) {
    const section = document.createElement('div');
    section.className = 'menu-section';
    section.id = `category-${category.toLowerCase().replace(/\s+/g, '-')}`;

    const title = document.createElement('h3');
    title.className = 'section-title';
    title.textContent = category;

    section.appendChild(title);

    items.forEach(item => {
        const menuItem = createMenuItem(item);
        section.appendChild(menuItem);
    });

    return section;
}

// Create menu item
function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item fade-in';
    menuItem.onclick = () => openItemModal(item);

    const popularBadge = item.popular 
        ? '<span class="item-popular">Popular</span>' 
        : '';

    menuItem.innerHTML = `
        <div class="item-image">
            <img src="${item.image}" alt="${item.name}" onerror="handleImageError(this)">
        </div>
        <div class="item-info">
            <div class="item-header">
                <div class="item-name">${item.name}</div>
                ${popularBadge}
            </div>
            <div class="item-description">${item.description}</div>
            <div class="item-footer">
                <div class="item-price">₹${item.price.toFixed(0)}</div>
                <button class="add-btn" onclick="event.stopPropagation(); quickAddToCart('${item.id}')">
                    Add +
                </button>
            </div>
        </div>
    `;

    return menuItem;
}

// Update menu categories
function updateMenuCategories() {
    const categories = [...new Set(menuItems.map(item => item.category))];
    
    menuCategories.innerHTML = '<button class="category-btn active" data-category="all">All Items</button>';
    
    categories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.dataset.category = category.toLowerCase();
        btn.textContent = category;
        btn.onclick = () => filterByCategory(category.toLowerCase());
        menuCategories.appendChild(btn);
    });
}

// Initialize search
function initializeSearch() {
    if (menuSearch) {
        menuSearch.addEventListener('input', debounce(handleMenuSearch, 300));
    }
}

// Handle menu search
function handleMenuSearch() {
    const query = menuSearch.value.toLowerCase().trim();
    
    if (query === '') {
        filteredMenuItems = [...menuItems];
    } else {
        filteredMenuItems = menuItems.filter(item =>
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );
    }
    
    displayMenuItems();
}

// Initialize categories
function initializeCategories() {
    // This will be called after menu items are loaded
}

// Filter by category
function filterByCategory(category) {
    // Update active category button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeBtn = document.querySelector(`[data-category="${category}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Filter items
    if (category === 'all') {
        filteredMenuItems = [...menuItems];
    } else {
        filteredMenuItems = menuItems.filter(item => 
            item.category.toLowerCase() === category
        );
    }
    
    displayMenuItems();
}

// Quick add to cart
function quickAddToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    if (item) {
        addToCart({
            ...item,
            restaurantId: currentRestaurant.id,
            restaurantName: currentRestaurant.name
        });
        updateCartDisplay();
        updateMobileCartDisplay();
    }
}

// Open item modal
function openItemModal(item) {
    currentModalItem = item;
    modalQuantity = 1;
    
    document.getElementById('modalItemName').textContent = item.name;
    document.getElementById('modalItemDescription').textContent = item.description;
    document.getElementById('modalItemPrice').textContent = `₹${item.price.toFixed(0)}`;
    document.getElementById('modalItemImage').src = item.image;
    document.getElementById('modalQuantity').textContent = modalQuantity;
    updateModalTotalPrice();
    
    itemModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Close item modal
function closeItemModal() {
    itemModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    currentModalItem = null;
    modalQuantity = 1;
}

// Modal quantity controls
function increaseModalQuantity() {
    modalQuantity++;
    document.getElementById('modalQuantity').textContent = modalQuantity;
    updateModalTotalPrice();
}

function decreaseModalQuantity() {
    if (modalQuantity > 1) {
        modalQuantity--;
        document.getElementById('modalQuantity').textContent = modalQuantity;
        updateModalTotalPrice();
    }
}

function updateModalTotalPrice() {
    if (currentModalItem) {
        const total = currentModalItem.price * modalQuantity;
        document.getElementById('modalTotalPrice').textContent = `₹${total.toFixed(0)}`;
    }
}

// Add modal item to cart
function addModalItemToCart() {
    if (currentModalItem) {
        for (let i = 0; i < modalQuantity; i++) {
            addToCart({
                ...currentModalItem,
                restaurantId: currentRestaurant.id,
                restaurantName: currentRestaurant.name
            });
        }
        updateCartDisplay();
        updateMobileCartDisplay();
        closeItemModal();
    }
}

// Update cart display
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartItemCount = document.querySelector('.cart-item-count');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <small>Add items from the menu to get started</small>
            </div>
        `;
        cartFooter.style.display = 'none';
        cartItemCount.textContent = '0 items';
        return;
    }
    
    // Filter cart items for current restaurant
    const restaurantCartItems = cart.filter(item => item.restaurantId === currentRestaurant.id);
    
    cartItemsContainer.innerHTML = '';
    
    restaurantCartItems.forEach(item => {
        const cartItem = createCartItem(item);
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Update totals
    updateCartTotals(restaurantCartItems);
    cartFooter.style.display = 'block';
    
    const totalItems = restaurantCartItems.reduce((total, item) => total + item.quantity, 0);
    cartItemCount.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
}

// Create cart item element
function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    
    cartItem.innerHTML = `
        <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">₹${item.price.toFixed(0)} each</div>
        </div>
        <div class="cart-item-controls">
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateItemQuantity('${item.id}', ${item.quantity - 1})">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateItemQuantity('${item.id}', ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-item" onclick="removeItemFromCart('${item.id}')">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    return cartItem;
}

// Update item quantity in cart
function updateItemQuantity(itemId, newQuantity) {
    updateCartQuantity(itemId, newQuantity);
    updateCartDisplay();
    updateMobileCartDisplay();
}

// Remove item from cart
function removeItemFromCart(itemId) {
    removeFromCart(itemId);
    updateCartDisplay();
    updateMobileCartDisplay();
}

// Update cart totals
function updateCartTotals(restaurantCartItems) {
    const subtotal = restaurantCartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const deliveryFee = currentRestaurant.deliveryFee;
    const total = subtotal + deliveryFee;
    
    cartSubtotal.textContent = `₹${subtotal.toFixed(0)}`;
    cartDeliveryFee.textContent = deliveryFee === 0 ? 'Free' : `₹${deliveryFee.toFixed(0)}`;
    cartTotal.textContent = `₹${total.toFixed(0)}`;
}

// Initialize mobile cart
function initializeMobileCart() {
    updateMobileCartDisplay();
}

// Update mobile cart display
function updateMobileCartDisplay() {
    const restaurantCartItems = cart.filter(item => item.restaurantId === currentRestaurant.id);
    const totalItems = restaurantCartItems.reduce((total, item) => total + item.quantity, 0);
    const totalPrice = restaurantCartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    if (totalItems > 0) {
        mobileCartButton.style.display = 'block';
        document.querySelector('.mobile-cart-count').textContent = totalItems;
        document.querySelector('.mobile-cart-total').textContent = `₹${totalPrice.toFixed(0)}`;
    } else {
        mobileCartButton.style.display = 'none';
    }
}

// Toggle mobile cart
function toggleMobileCart() {
    cartSidebar.classList.toggle('mobile-open');
    if (cartSidebar.classList.contains('mobile-open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Go to cart page
function goToCart() {
    window.location.href = 'cart.html';
}

// Show no items message
function showNoItems() {
    menuItemsContainer.innerHTML = `
        <div class="no-items">
            <i class="fas fa-utensils"></i>
            <h3>No items found</h3>
            <p>Try adjusting your search or browse different categories</p>
        </div>
    `;
}

// Format cuisine name
function formatCuisine(cuisine) {
    return cuisine.charAt(0).toUpperCase() + cuisine.slice(1);
}

// Handle image errors
function handleImageError(img) {
    // Use the same reliable base64 SVG as other pages
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjZmY2YjZiIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0iY2VudHJhbCIgZmlsbD0id2hpdGUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNiI+Rm9vZCBJbWFnZTwvdGV4dD4KPHN2Zz4=';
    img.alt = 'Food placeholder image';
    img.onerror = null; // Prevent infinite loop
}

// Get extended restaurants data (reuse from main.js)
function getExtendedRestaurantsData() {
    return [
        {
            id: '1',
            name: 'Pizza Palace',
            cuisine: 'italian',
            rating: 4.5,
            deliveryTime: 30,
            deliveryFee: 49,
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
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
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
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
            image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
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
            image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
            badge: 'Spicy',
            description: 'Authentic Mexican tacos and fresh guacamole'
        },
        {
            id: '5',
            name: 'Curry House',
            cuisine: 'indian',
            rating: 4.4,
            deliveryTime: 35,
            deliveryFee: 39,
            image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
            badge: 'Authentic',
            description: 'Traditional Indian curries and aromatic spices'
        },
        {
            id: '6',
            name: 'Dragon Palace',
            cuisine: 'chinese',
            rating: 4.1,
            deliveryTime: 28,
            deliveryFee: 49,
            image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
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
            image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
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
            image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
            badge: 'Smoky',
            description: 'Smoked meats and BBQ specialties'
        },
        {
            id: '9',
            name: 'Vegan Garden',
            cuisine: 'vegan',
            rating: 4.5,
            deliveryTime: 30,
            deliveryFee: 29,
            image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
            badge: 'Plant-Based',
            description: 'Fresh organic vegan meals and smoothies'
        },
        {
            id: '10',
            name: 'Italian Bistro',
            cuisine: 'italian',
            rating: 4.3,
            deliveryTime: 40,
            deliveryFee: 49,
            image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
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
            image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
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
            image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300',
            badge: 'Traditional',
            description: 'Traditional Greek dishes and gyros'
        }
    ];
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

// Close modal when clicking outside
itemModal.addEventListener('click', function(e) {
    if (e.target === itemModal) {
        closeItemModal();
    }
});

// Close mobile cart when clicking outside (for tablets)
document.addEventListener('click', function(e) {
    if (cartSidebar.classList.contains('mobile-open') && 
        !cartSidebar.contains(e.target) && 
        !mobileCartButton.contains(e.target)) {
        toggleMobileCart();
    }
});
