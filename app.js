/* ==========================================================================
   PIZZA POP MORE KHUNDA - APPLICATION SCRIPT (JAVASCRIPT)
   ========================================================================== */

// --- Comprehensive Menu Dataset ---
const MENU_DATA = {
    pizza: [
        {
            id: 'classic_tikka',
            name: 'Chicken Tikka Pizza',
            category: 'pizza',
            type: 'classic',
            description: 'Chicken Tikka chunks, fresh onions, tomatoes, mozzarella cheese, and signature tikka sauce.',
            sizes: { small: 550, medium: 1050, large: 1450 },
            tags: ['Popular', 'Spicy']
        },
        {
            id: 'classic_fajita',
            name: 'Chicken Fajita Pizza',
            category: 'pizza',
            type: 'classic',
            description: 'Fajita chicken chunks, capsicum, onions, mozzarella cheese, tomatoes, and jalapenos.',
            sizes: { small: 550, medium: 1050, large: 1450 },
            tags: ['Classic']
        },
        {
            id: 'classic_seekh',
            name: 'Seekh Kabab Pizza',
            category: 'pizza',
            type: 'classic',
            description: 'Grilled seekh kabab rings, green creamy sauce, onions, jalapenos, and lots of mozzarella cheese.',
            sizes: { small: 550, medium: 1050, large: 1450 },
            tags: ['Spicy']
        },
        {
            id: 'classic_mexican',
            name: 'Mexican Supreme Pizza',
            category: 'pizza',
            type: 'classic',
            description: 'Spicy chicken, black olives, jalapenos, capsicum, sweet corns, mozzarella, and Mexican pizza sauce.',
            sizes: { small: 550, medium: 1050, large: 1450 },
            tags: ['Spicy']
        },
        {
            id: 'classic_veg',
            name: 'Vegetarian Pizza',
            category: 'pizza',
            type: 'classic',
            description: 'A rich load of sweet corn, capsicum, black olives, onions, tomatoes, and melting mozzarella.',
            sizes: { small: 550, medium: 1050, large: 1450 },
            tags: ['Veg']
        },
        {
            id: 'sig_pop',
            name: 'Pizza Pop Special',
            category: 'pizza',
            type: 'signature',
            description: 'Special grill BBQ chicken, black olives, tomatoes, bell peppers, creamy garlic sauce, topped with dynamite sauce.',
            sizes: { small: 600, medium: 1150, large: 1550 },
            tags: ['Chef Special', 'Popular']
        },
        {
            id: 'sig_mughlai',
            name: 'Mughlai Pizza',
            category: 'pizza',
            type: 'signature',
            description: 'BBQ Mughlai chicken, onions, capsicum, sweet corn, jalapenos, Mughlai sauce, topped with special chef sauce.',
            sizes: { small: 600, medium: 1150, large: 1550 },
            tags: ['New']
        },
        {
            id: 'sig_malai',
            name: 'Malai Boti Pizza',
            category: 'pizza',
            type: 'signature',
            description: 'Charcoal-grilled chicken malai boti, green creamy sauce, mozzarella cheese, jalapenos, and fresh tomatoes.',
            sizes: { small: 600, medium: 1150, large: 1550 },
            tags: ['Popular']
        },
        {
            id: 'sig_malai_extreme',
            name: 'Malai Boti Extreme',
            category: 'pizza',
            type: 'signature',
            description: 'Extreme combo of malai boti, special extreme white sauce, onions, jalapenos, bell pepper, sweet corn, and daffodils sauce.',
            sizes: { small: 600, medium: 1150, large: 1550 },
            tags: ['Extreme', 'Spicy']
        }
    ],
    burgers: [
        { id: 'burger_patty', name: 'Patty Burger', category: 'burgers', price: 350, description: 'Classic chicken patty, fresh lettuce, and house mayo on a soft toasted bun.', tags: ['Classic'] },
        { id: 'burger_zinger', name: 'Zinger Burger', category: 'burgers', price: 400, description: 'Crispy fried zinger breast piece, lettuce, and premium burger sauce.', tags: ['Popular'] },
        { id: 'burger_grill', name: 'Grill Burger', category: 'burgers', price: 400, description: 'Grilled chicken fillet, onion ring, lettuce, and smoky BBQ mayo.', tags: ['Grilled'] },
        { id: 'burger_sp_zinger', name: 'Special Zinger Burger', category: 'burgers', price: 500, description: 'Double crispy chicken zinger fillet, slice of cheese, lettuce, and extreme chili sauce.', tags: ['Spicy'] },
        { id: 'burger_pantagone', name: 'Pantagone Burger', category: 'burgers', price: 550, description: 'Unique pentagram-styled crispy zinger burger with melting double cheese, lettuce, and dynamite sauce.', tags: ['Premium'] },
        { id: 'burger_pop_special', name: 'Pop Special Burger', category: 'burgers', price: 600, description: 'Signature colossal burger loaded with crispy zinger, grilled fillet, cheese, egg, and secret pop dressing.', tags: ['Chef Special'] },
        { id: 'burger_beef_smash', name: 'Beef Smash Burger', category: 'burgers', price: 800, description: 'Double smashed beef patties, double cheddar cheese, grilled onions, pickles, and luxury smash sauce.', tags: ['Luxury'] },
        
        { id: 'roll_zinger', name: 'Zinger Paratha', category: 'burgers', price: 400, description: 'Crispy zinger strips rolled in a golden paratha with garlic sauce and onions.', tags: ['Popular'] },
        { id: 'roll_malai', name: 'Malai Boti Paratha', category: 'burgers', price: 450, description: 'Grilled malai boti chunks in a crispy paratha with green chutney.', tags: ['Classic'] },
        { id: 'roll_kabab', name: 'Kabab Paratha', category: 'burgers', price: 450, description: 'Double seekh kabab wrapped in flatbread with onions and spicy sauce.', tags: ['Spicy'] },
        { id: 'roll_chicken', name: 'Chicken Paratha', category: 'burgers', price: 350, description: 'Spicy chicken chunks rolled in soft paratha with mayo.', tags: ['Classic'] },
        { id: 'wrap_spin', name: 'Spin Roll', category: 'burgers', price: 600, description: 'Giant tortilla roll stuffed with loaded chicken fajita, olives, and jalapenos.', tags: ['Huge'] },
        { id: 'wrap_bazinga', name: 'Bazinga Wrap', category: 'burgers', price: 500, description: 'Crispy zinger strips, tomato, jalapenos, cheese, wrapped in tortilla.', tags: ['New'] },
        { id: 'wrap_grill', name: 'Grill Chicken Wrap', category: 'burgers', price: 600, description: 'Charcoal grilled chicken strips, capsicum, onions, BBQ dressing in flatbread.', tags: ['Healthy'] }
    ],
    pasta: [
        {
            id: 'pasta_mac',
            name: 'Mecn Cheese Pasta',
            category: 'pasta',
            description: 'Premium elbow pasta tossed in rich, bubbling cheddar cheese sauce and topped with baked chicken.',
            portions: { half: 450, full: 800 },
            tags: ['Cheese Load']
        },
        {
            id: 'pasta_creamy',
            name: 'Creamy Pasta',
            category: 'pasta',
            description: 'Fettuccine pasta in luxury white sauce with garlic, mushrooms, black olives, and grilled chicken breast.',
            portions: { half: 500, full: 900 },
            tags: ['Popular']
        },
        {
            id: 'pasta_crunchy',
            name: 'Crunchy Pasta',
            category: 'pasta',
            description: 'Baked pasta in spicy red & white sauce topped with crispy zinger bits and melted mozzarella.',
            portions: { half: 550, full: 1000 },
            tags: ['Chef Special', 'Spicy']
        },
        { id: 'sand_tikka', name: 'Tikka Sandwich', category: 'pasta', price: 500, description: 'Club sandwich layers with chicken tikka salad, fried egg, lettuce, and tomatoes.', tags: ['Popular'] },
        { id: 'sand_malai', name: 'Malai Boti Sandwich', category: 'pasta', price: 600, description: 'Soft club bread filled with malai boti mix, lettuce, and cucumber mayonnaise.', tags: ['Creamy'] },
        { id: 'sand_grill', name: 'Grill Sandwich', category: 'pasta', price: 700, description: 'Grilled bread stuffed with roasted chicken, bell pepper, and thick melting mozzarella layer.', tags: ['Cheese Load'] },
        { id: 'shaw_chick', name: 'Chicken Shawarma', category: 'pasta', price: 250, description: 'Shredded roasted chicken wrap with garlic mayo, pickle, and cabbage.', tags: ['Classic'] },
        { id: 'shaw_zinger', name: 'Zinger Shawarma', category: 'pasta', price: 350, description: 'Crispy zinger bits rolled in pita bread with extreme burger sauce.', tags: ['Popular'] }
    ],
    sides: [
        {
            id: 'wings_hot',
            name: 'Hot Wings',
            category: 'sides',
            description: 'Crispy fried wings tossed in hot pepper batter.',
            sizes: { '5pcs': 350, '10pcs': 700 },
            tags: ['Spicy']
        },
        {
            id: 'wings_baked',
            name: 'Oven Baked Wings',
            category: 'sides',
            description: 'Juicy chicken wings baked in smoky BBQ marinade.',
            sizes: { '5pcs': 400, '10pcs': 800 },
            tags: ['Popular']
        },
        {
            id: 'nuggets',
            name: 'Nuggets',
            category: 'sides',
            description: 'Golden crispy tempura chicken breast nuggets.',
            sizes: { '5pcs': 300, '10pcs': 600 },
            tags: ['Kids Fav']
        },
        { id: 'wings_beflo', name: 'Beflo Wings', category: 'sides', price: 800, description: '10 pieces of crispy chicken wings drenched in hot buffalo sauce.', tags: ['Spicy'] },
        
        { id: 'fries_half', name: 'Half Fries', category: 'sides', price: 250, description: 'Classic salted crispy French fries.', tags: ['Side'] },
        { id: 'fries_full', name: 'Full Fries', category: 'sides', price: 400, description: 'Large portion of salted French fries.', tags: ['Side'] },
        { id: 'fries_monster', name: 'Monster Fries', category: 'sides', price: 500, description: 'Monster portion of fries sprinkled with peri peri spice powder.', tags: ['Popular'] },
        { id: 'fries_loaded', name: 'Loaded Fries', category: 'sides', price: 700, description: 'Fries covered with signature cheese sauce, chicken tikka chunks, olives, and jalapenos.', tags: ['Best Seller'] }
    ],
    drinks: [
        { id: 'drink_margarita', name: 'Mint Margarita', category: 'drinks', price: 150, description: 'Refreshing blended ice drink with fresh mint leaves, lime juice, and soda.', tags: ['Best Seller'] },
        { id: 'drink_colada', name: 'Pina Colada', category: 'drinks', price: 400, description: 'Creamy coconut cream blended with fresh pineapple juice and ice.', tags: ['Creamy'] },
        { id: 'drink_coffee', name: 'Cold Coffee', category: 'drinks', price: 500, description: 'Premium rich espresso blended with chilled milk, sugar, and vanilla ice cream scoop.', tags: ['Premium'] },
        { id: 'drink_oreo', name: 'Oreo Shake', category: 'drinks', price: 450, description: 'Milkshake blended with vanilla ice cream, chocolate syrup, and Oreo cookies.', tags: ['Sweet'] },
        { id: 'drink_shakes', name: 'Ice Cream Shakes', category: 'drinks', price: 450, description: 'Rich shakes available in Strawberry, Mango, or Vanilla flavors.', tags: ['Sweet'] },
        { id: 'drink_cup', name: 'Ice Cream Cup', category: 'drinks', price: 300, description: 'Premium double scoop ice cream cup with chocolate syrup.', tags: ['Sweet'] },
        { id: 'drink_bubble_blue', name: 'Bubble Tea Blueberry', category: 'drinks', price: 400, description: 'Chilled blueberry milk tea containing popping tapioca boba pearls.', tags: ['New'] },
        { id: 'drink_bubble_straw', name: 'Bubble Tea Strawberry', category: 'drinks', price: 400, description: 'Chilled strawberry milk tea containing popping tapioca boba pearls.', tags: ['New'] }
    ]
};

// --- Deals Dataset ---
const DEALS_DATA = {
    deal1: { id: 'deal1', name: 'POP DEAL 1', price: 650, description: '1 Small Pizza + 1 Regular Drink', itemsSummary: '1x Small Pizza, 1x Regular Drink' },
    deal2: { id: 'deal2', name: 'POP DEAL 2', price: 1150, description: '1 Medium Pizza + 2 Regular Drinks', itemsSummary: '1x Medium Pizza, 2x Regular Drinks' },
    deal3: { id: 'deal3', name: 'POP DEAL 3', price: 1550, description: '1 Large Pizza + 1 Litre Soft Drink', itemsSummary: '1x Large Pizza, 1x 1Litre Soft Drink' },
    zinger_jumbo: { id: 'zinger_jumbo', name: 'ZINGER JUMBO COMBO', price: 1100, description: '2 Zinger Burgers + Full Fries + 1 Litre Soft Drink', itemsSummary: '2x Zinger Burgers, 1x Full Fries, 1x 1Litre Soft Drink' }
};

// --- App State ---
let cart = [];
let deliveryMethod = 'delivery'; // 'delivery' or 'takeaway'
const DELIVERY_FEE_STANDARD = 150;
const FREE_DELIVERY_MINIMUM = 500;
let currentActiveCategory = 'pizza';

// --- DOM Elements ---
const navBar = document.querySelector('.navbar');
const menuItemsGrid = document.getElementById('menu-items-grid');
const menuTabs = document.getElementById('menu-tabs');
const searchInput = document.getElementById('menu-search-input');
const searchBox = document.querySelector('.search-box');
const searchBtn = document.querySelector('.search-btn');

const cartToggle = document.getElementById('cart-toggle');
const cartClose = document.getElementById('cart-close');
const cartDrawer = document.getElementById('cart-drawer');
const cartBackdrop = document.getElementById('cart-backdrop');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartCountBadge = document.getElementById('cart-count');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const cartDeliveryFeeEl = document.getElementById('cart-delivery-fee');
const cartTotalEl = document.getElementById('cart-total');

const toggleDeliveryBtn = document.getElementById('toggle-delivery');
const toggleTakeawayBtn = document.getElementById('toggle-takeaway');
const checkoutTriggerBtn = document.getElementById('checkout-trigger-btn');
const startShoppingBtn = document.getElementById('start-shopping-btn');

const checkoutModal = document.getElementById('checkout-modal');
const checkoutClose = document.getElementById('checkout-close');
const checkoutBackBtn = document.getElementById('checkout-back-btn');
const orderForm = document.getElementById('order-form');
const custDeliveryType = document.getElementById('cust-delivery-type');
const addressGroup = document.getElementById('address-group');
const custAddressField = document.getElementById('cust-address');
const receiptItemsSummary = document.getElementById('receipt-items-summary');

const successOverlay = document.getElementById('success-overlay');
const successReceiptDetails = document.getElementById('success-receipt-details');
const successWhatsappBtn = document.getElementById('success-whatsapp-btn');
const successCloseBtn = document.getElementById('success-close-btn');

const contactForm = document.getElementById('contact-form');

const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileDrawerClose = document.getElementById('mobile-drawer-close');
const mobileDrawerLinks = document.querySelectorAll('.mobile-nav-link');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderMenu(currentActiveCategory);
    initMap();
    setupEventListeners();
    updateCartDisplay();
});

// --- Setup Event Listeners ---
function setupEventListeners() {
    // Navbar Scroll class
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navBar.classList.add('scrolled');
        } else {
            navBar.classList.remove('scrolled');
        }
        highlightActiveSection();
    });

    // Mobile Navigation Toggle
    mobileMenuToggle.addEventListener('click', () => {
        mobileDrawer.classList.add('open');
    });
    
    mobileDrawerClose.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
    });

    mobileDrawerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            mobileDrawer.classList.remove('open');
            // Smooth Scroll
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                const headerOffset = 90;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Menu Tab Clicks
    menuTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.menu-tab-btn');
        if (!btn) return;
        
        document.querySelectorAll('.menu-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        currentActiveCategory = btn.dataset.category;
        renderMenu(currentActiveCategory, searchInput.value.trim());
    });

    // Search Operations
    searchBtn.addEventListener('click', () => {
        searchBox.classList.toggle('expanded');
        if (searchBox.classList.contains('expanded')) {
            searchInput.focus();
        } else {
            searchInput.value = '';
            renderMenu(currentActiveCategory);
        }
    });

    searchInput.addEventListener('input', () => {
        renderMenu(currentActiveCategory, searchInput.value.trim());
    });

    // Cart Sidebar Toggles
    cartToggle.addEventListener('click', () => {
        cartDrawer.classList.add('open');
        cartBackdrop.classList.add('open');
    });

    const closeCartFn = () => {
        cartDrawer.classList.remove('open');
        cartBackdrop.classList.remove('open');
    };
    cartClose.addEventListener('click', closeCartFn);
    cartBackdrop.addEventListener('click', closeCartFn);
    
    if (startShoppingBtn) {
        startShoppingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            closeCartFn();
            document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Delivery method toggles inside Cart
    toggleDeliveryBtn.addEventListener('click', () => {
        setDeliveryMethod('delivery');
    });

    toggleTakeawayBtn.addEventListener('click', () => {
        setDeliveryMethod('takeaway');
    });

    // Checkout modal triggers
    checkoutTriggerBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        closeCartFn();
        openCheckout();
    });

    checkoutClose.addEventListener('click', () => {
        checkoutModal.classList.remove('open');
    });

    checkoutBackBtn.addEventListener('click', () => {
        checkoutModal.classList.remove('open');
        cartDrawer.classList.add('open');
        cartBackdrop.classList.add('open');
    });

    // Order checkout form submission
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        processOrderPlacement();
    });

    // Direct Deals adds
    document.querySelectorAll('.claim-deal-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const dealId = btn.dataset.dealId;
            addDealToCart(dealId);
        });
    });

    // Contact form message intercept (simulation)
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value;
            const phone = document.getElementById('contact-phone').value;
            const msg = document.getElementById('contact-message').value;
            
            // Build direct WhatsApp message link for queries
            const queryText = `Hi Pizza Pop, my name is ${name} (${phone}). I have a query:\n\n"${msg}"`;
            const encodedText = encodeURIComponent(queryText);
            const waLink = `https://wa.me/923004567890?text=${encodedText}`;
            
            window.open(waLink, '_blank');
            contactForm.reset();
        });
    }
}

// --- Smooth Nav Highlight on Scroll ---
function highlightActiveSection() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// --- Tab Render Engine ---
function renderMenu(category, searchQuery = '') {
    menuItemsGrid.innerHTML = '';
    const items = MENU_DATA[category] || [];
    
    // Filter items by search
    const filteredItems = items.filter(item => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return item.name.toLowerCase().includes(query) || 
               item.description.toLowerCase().includes(query) ||
               (item.tags && item.tags.some(tag => tag.toLowerCase().includes(query)));
    });

    if (filteredItems.length === 0) {
        menuItemsGrid.innerHTML = `
            <div class="empty-search" style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
                <i class="fas fa-search-minus" style="font-size: 2.5rem; margin-bottom: 15px; display: block; opacity: 0.3;"></i>
                <p>No delicious items found matching "${searchQuery}" in this category.</p>
            </div>
        `;
        return;
    }

    filteredItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'food-card card-glass';
        card.setAttribute('data-id', item.id);

        // Tags
        let tagsHtml = '';
        if (item.tags) {
            item.tags.forEach(tag => {
                const isVeg = tag.toLowerCase() === 'veg';
                tagsHtml += `<span class="food-badge ${isVeg ? 'veg' : ''}">${tag}</span>`;
            });
        }

        // Card customizations fields
        let selectorsHtml = '';
        let initialPrice = item.price || 0;

        if (item.category === 'pizza') {
            // Pizza Size Dropdown
            initialPrice = item.sizes.small; // default Small
            selectorsHtml += `
                <div class="custom-selector">
                    <label for="size-${item.id}">Select Pizza Size:</label>
                    <select id="size-${item.id}" class="custom-select size-selector" onchange="handlePizzaUpdate('${item.id}')">
                        <option value="small" data-price="${item.sizes.small}">Small (8") - Rs. ${item.sizes.small}</option>
                        <option value="medium" data-price="${item.sizes.medium}" selected>Medium (10") - Rs. ${item.sizes.medium}</option>
                        <option value="large" data-price="${item.sizes.large}">Large (13") - Rs. ${item.sizes.large}</option>
                    </select>
                </div>
                
                <div class="custom-selector">
                    <label for="crust-${item.id}">Choose Pizza Crust Style:</label>
                    <select id="crust-${item.id}" class="custom-select crust-selector" onchange="handlePizzaUpdate('${item.id}')">
                        <option value="normal">Normal Crust (Free)</option>
                        <option value="kabab_stuffur">Kabab Stuffur Crust (M:1300 / L:1800)</option>
                        <option value="crown_crust">Crown Crust (M:1300 / L:1800)</option>
                    </select>
                </div>
                
                <div class="addons-trigger" onclick="toggleAddonsDisplay('${item.id}')">
                    <i class="fas fa-plus-circle"></i> Add Extra Toppings <i class="fas fa-chevron-down"></i>
                </div>
                
                <div class="addons-panel" id="addons-${item.id}">
                    <label class="addon-option">
                        <span><input type="checkbox" class="addon-cb" value="cheese" data-s="50" data-m="100" data-l="150" onchange="handlePizzaUpdate('${item.id}')"> Extra Cheese</span>
                        <span class="addon-price-label">+Rs. 100</span>
                    </label>
                    <label class="addon-option">
                        <span><input type="checkbox" class="addon-cb" value="chicken" data-s="100" data-m="150" data-l="200" onchange="handlePizzaUpdate('${item.id}')"> Extra Grilled Chicken</span>
                        <span class="addon-price-label">+Rs. 150</span>
                    </label>
                    <label class="addon-option">
                        <span><input type="checkbox" class="addon-cb" value="dip" data-price="50" onchange="handlePizzaUpdate('${item.id}')"> Signature Dip Sauce</span>
                        <span class="addon-price-label">+Rs. 50</span>
                    </label>
                </div>
            `;
            // default initialized price is Medium for rendering ease
            initialPrice = item.sizes.medium;
        } else if (item.category === 'pasta' && item.portions) {
            // Pasta Portion sizes
            initialPrice = item.portions.half;
            selectorsHtml += `
                <div class="custom-selector">
                    <label for="portion-${item.id}">Choose Portion size:</label>
                    <select id="portion-${item.id}" class="custom-select portion-selector" onchange="handlePortionUpdate('${item.id}')">
                        <option value="half" data-price="${item.portions.half}">Half Portion - Rs. ${item.portions.half}</option>
                        <option value="full" data-price="${item.portions.full}">Full Box - Rs. ${item.portions.full}</option>
                    </select>
                </div>
            `;
        } else if (item.category === 'sides' && item.sizes) {
            // Wings count
            initialPrice = item.sizes['5pcs'];
            selectorsHtml += `
                <div class="custom-selector">
                    <label for="portion-${item.id}">Wings Quantity:</label>
                    <select id="portion-${item.id}" class="custom-select portion-selector" onchange="handlePortionUpdate('${item.id}')">
                        <option value="5pcs" data-price="${item.sizes['5pcs']}">5 Pieces - Rs. ${item.sizes['5pcs']}</option>
                        <option value="10pcs" data-price="${item.sizes['10pcs']}">10 Pieces - Rs. ${item.sizes['10pcs']}</option>
                    </select>
                </div>
            `;
        } else if (item.category === 'burgers') {
            // Burgers standard addon
            selectorsHtml += `
                <div class="addons-trigger" onclick="toggleAddonsDisplay('${item.id}')">
                    <i class="fas fa-plus-circle"></i> Add Burger Upgrades <i class="fas fa-chevron-down"></i>
                </div>
                <div class="addons-panel" id="addons-${item.id}">
                    <label class="addon-option">
                        <span><input type="checkbox" class="addon-cb" value="cheese_slice" data-price="70" onchange="handleBurgerUpdate('${item.id}')"> Extra Cheese Slice (1pcs)</span>
                        <span class="addon-price-label">+Rs. 70</span>
                    </label>
                    <label class="addon-option">
                        <span><input type="checkbox" class="addon-cb" value="dip" data-price="50" onchange="handleBurgerUpdate('${item.id}')"> Dip Sauce</span>
                        <span class="addon-price-label">+Rs. 50</span>
                    </label>
                </div>
            `;
        }

        card.innerHTML = `
            ${tagsHtml}
            <div class="card-top">
                <h3 class="food-title font-outfit">${item.name}</h3>
                <p class="food-desc">${item.description}</p>
            </div>
            
            <div class="card-mid">
                ${selectorsHtml}
            </div>
            
            <div class="card-bottom">
                <div class="price-box">
                    <span class="price-label">Price</span>
                    <span class="price-value-container font-outfit">
                        <span class="currency">PKR</span>
                        <span class="price-num" id="price-val-${item.id}">${initialPrice}</span>
                    </span>
                </div>
                <button class="add-cart-btn" onclick="addItemToCartFromCard('${item.id}')" aria-label="Add to Basket">
                    <i class="fas fa-shopping-basket"></i>
                </button>
            </div>
        `;

        menuItemsGrid.appendChild(card);
        
        // trigger initial price updates (for pizzas and others to render correctly)
        if (item.category === 'pizza') {
            handlePizzaUpdate(item.id);
        }
    });
}

// --- Menu Interaction Helpers ---
window.toggleAddonsDisplay = function(itemId) {
    const panel = document.getElementById(`addons-${itemId}`);
    if (panel) {
        panel.classList.toggle('open');
    }
};

// Pricing recalculations for Pizzas on card change
window.handlePizzaUpdate = function(itemId) {
    const sizeSelect = document.getElementById(`size-${itemId}`);
    const crustSelect = document.getElementById(`crust-${itemId}`);
    const addonsPanel = document.getElementById(`addons-${itemId}`);
    const priceValEl = document.getElementById(`price-val-${itemId}`);
    
    if (!sizeSelect || !crustSelect || !priceValEl) return;
    
    const size = sizeSelect.value;
    const crust = crustSelect.value;
    
    // Find item
    const item = MENU_DATA.pizza.find(p => p.id === itemId);
    if (!item) return;
    
    // Determine base price by size
    let basePrice = item.sizes[size];
    
    // Check Crust override (Kabab Stuffur or Crown Crust are M: 1300, L: 1800)
    // Small doesn't support stuffed crust on the original menu card, but we preserve original base if selected
    if (crust === 'kabab_stuffur' || crust === 'crown_crust') {
        if (size === 'medium') {
            basePrice = 1300;
        } else if (size === 'large') {
            basePrice = 1800;
        }
    }
    
    // Calculate Add-ons
    let addonsTotal = 0;
    if (addonsPanel) {
        const checkboxes = addonsPanel.querySelectorAll('.addon-cb');
        checkboxes.forEach(cb => {
            // Update the display label helper for pricing
            const addonType = cb.value;
            let addonPrice = 0;
            
            if (addonType === 'cheese') {
                addonPrice = size === 'small' ? 50 : (size === 'medium' ? 100 : 150);
            } else if (addonType === 'chicken') {
                addonPrice = size === 'small' ? 100 : (size === 'medium' ? 150 : 200);
            } else if (addonType === 'dip') {
                addonPrice = 50;
            }
            
            // set actual calculated price into cb data-attribute to read later
            cb.setAttribute('data-actual-price', addonPrice);
            const priceLabel = cb.closest('.addon-option').querySelector('.addon-price-label');
            if (priceLabel) priceLabel.textContent = `+Rs. ${addonPrice}`;
            
            if (cb.checked) {
                addonsTotal += addonPrice;
            }
        });
    }
    
    const finalPrice = basePrice + addonsTotal;
    priceValEl.textContent = finalPrice;
};

// Recalculations for Pasta portions and wings counts
window.handlePortionUpdate = function(itemId) {
    const portionSelect = document.getElementById(`portion-${itemId}`);
    const priceValEl = document.getElementById(`price-val-${itemId}`);
    
    if (!portionSelect || !priceValEl) return;
    
    const selectedOption = portionSelect.options[portionSelect.selectedIndex];
    const price = parseInt(selectedOption.dataset.price);
    priceValEl.textContent = price;
};

// Recalculations for burger upgrades
window.handleBurgerUpdate = function(itemId) {
    const addonsPanel = document.getElementById(`addons-${itemId}`);
    const priceValEl = document.getElementById(`price-val-${itemId}`);
    
    if (!addonsPanel || !priceValEl) return;
    
    const item = MENU_DATA.burgers.find(b => b.id === itemId);
    if (!item) return;
    
    let basePrice = item.price;
    let addonsTotal = 0;
    
    const checkboxes = addonsPanel.querySelectorAll('.addon-cb');
    checkboxes.forEach(cb => {
        if (cb.checked) {
            addonsTotal += parseInt(cb.dataset.price);
        }
    });
    
    priceValEl.textContent = basePrice + addonsTotal;
};

// --- Cart Operations ---
window.addItemToCartFromCard = function(itemId) {
    // Determine category
    let category = '';
    let itemObj = null;
    
    for (const cat in MENU_DATA) {
        const found = MENU_DATA[cat].find(i => i.id === itemId);
        if (found) {
            category = cat;
            itemObj = found;
            break;
        }
    }
    
    if (!itemObj) return;

    // Collect customization details
    let size = '';
    let crust = '';
    let portion = '';
    let addons = [];
    let basePrice = itemObj.price || 0;
    let calculatedItemPrice = 0;
    let metaDetails = [];

    if (category === 'pizza') {
        const sizeSelect = document.getElementById(`size-${itemId}`);
        const crustSelect = document.getElementById(`crust-${itemId}`);
        const addonsPanel = document.getElementById(`addons-${itemId}`);
        
        size = sizeSelect.value;
        crust = crustSelect.value;
        basePrice = itemObj.sizes[size];
        
        // Crust price adjustment
        if (crust === 'kabab_stuffur' || crust === 'crown_crust') {
            if (size === 'medium') basePrice = 1300;
            if (size === 'large') basePrice = 1800;
        }
        
        const sizeLabel = size.charAt(0).toUpperCase() + size.slice(1);
        metaDetails.push(`Size: ${sizeLabel} (${size === 'small' ? '8"' : (size === 'medium' ? '10"' : '13"')})`);
        
        const crustLabel = crust === 'normal' ? 'Normal Crust' : (crust === 'kabab_stuffur' ? 'Kabab Stuffur Crust' : 'Crown Crust');
        metaDetails.push(crustLabel);

        // Gather checked pizza addons
        if (addonsPanel) {
            addonsPanel.querySelectorAll('.addon-cb:checked').forEach(cb => {
                const addonType = cb.value;
                const actualPrice = parseInt(cb.getAttribute('data-actual-price') || 0);
                const addonName = addonType === 'cheese' ? 'Extra Cheese' : (addonType === 'chicken' ? 'Extra Chicken' : 'Signature Dip');
                
                addons.push({ name: addonName, price: actualPrice });
                metaDetails.push(addonName);
            });
        }
    } else if (category === 'pasta' && itemObj.portions) {
        const portionSelect = document.getElementById(`portion-${itemId}`);
        portion = portionSelect.value;
        basePrice = itemObj.portions[portion];
        
        const portionLabel = portion.charAt(0).toUpperCase() + portion.slice(1);
        metaDetails.push(`Portion: ${portionLabel}`);
    } else if (category === 'sides' && itemObj.sizes) {
        const portionSelect = document.getElementById(`portion-${itemId}`);
        portion = portionSelect.value;
        basePrice = itemObj.sizes[portion];
        
        metaDetails.push(`Pack size: ${portion}`);
    } else if (category === 'burgers') {
        const addonsPanel = document.getElementById(`addons-${itemId}`);
        if (addonsPanel) {
            addonsPanel.querySelectorAll('.addon-cb:checked').forEach(cb => {
                const addonType = cb.value;
                const addonPrice = parseInt(cb.dataset.price);
                const addonName = addonType === 'cheese_slice' ? 'Extra Cheese Slice' : 'Dip Sauce';
                
                addons.push({ name: addonName, price: addonPrice });
                metaDetails.push(addonName);
            });
        }
    }

    // Addons cost sum
    const addonsCost = addons.reduce((sum, ad) => sum + ad.price, 0);
    calculatedItemPrice = basePrice + addonsCost;

    // Unique cart identifier so duplicates with exact same options increment instead of separating
    const addonsKey = addons.map(a => a.name).sort().join('-');
    const cartItemId = `${itemId}_${size}_${crust}_${portion}_${addonsKey}`;

    const existingCartItem = cart.find(item => item.cartId === cartItemId);
    
    if (existingCartItem) {
        existingCartItem.quantity += 1;
    } else {
        cart.push({
            cartId: cartItemId,
            id: itemId,
            name: itemObj.name,
            category: category,
            meta: metaDetails.join(' | '),
            basePrice: basePrice,
            addons: addons,
            unitPrice: calculatedItemPrice,
            quantity: 1
        });
    }

    // Reset card UI options
    resetCardSelections(itemId, category);
    
    // UI response
    updateCartDisplay();
    animateCartIconBadge();
    
    // Show user cart drawer on add
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
};

function resetCardSelections(itemId, category) {
    if (category === 'pizza') {
        const crustSelect = document.getElementById(`crust-${itemId}`);
        const sizeSelect = document.getElementById(`size-${itemId}`);
        const addonsPanel = document.getElementById(`addons-${itemId}`);
        
        if (sizeSelect) sizeSelect.value = 'medium';
        if (crustSelect) crustSelect.value = 'normal';
        if (addonsPanel) {
            addonsPanel.querySelectorAll('.addon-cb').forEach(cb => cb.checked = false);
            addonsPanel.classList.remove('open');
        }
        handlePizzaUpdate(itemId);
    } else if (category === 'burgers') {
        const addonsPanel = document.getElementById(`addons-${itemId}`);
        if (addonsPanel) {
            addonsPanel.querySelectorAll('.addon-cb').forEach(cb => cb.checked = false);
            addonsPanel.classList.remove('open');
        }
        handleBurgerUpdate(itemId);
    }
}

// Deal Cart insertion logic
function addDealToCart(dealId) {
    const deal = DEALS_DATA[dealId];
    if (!deal) return;

    let metaDetails = [];
    let customPrice = deal.price;

    if (dealId === 'deal1') {
        const pizzaFlavor = document.getElementById('deal1-pizza').value;
        metaDetails.push(`Pizza: ${pizzaFlavor} (Small)`);
        metaDetails.push(`Drink: 1x Regular`);
    } else if (dealId === 'deal2') {
        const pizzaFlavor = document.getElementById('deal2-pizza').value;
        metaDetails.push(`Pizza: ${pizzaFlavor} (Medium)`);
        metaDetails.push(`Drink: 2x Regular`);
    } else if (dealId === 'deal3') {
        const pizzaFlavor = document.getElementById('deal3-pizza').value;
        metaDetails.push(`Pizza: ${pizzaFlavor} (Large)`);
        metaDetails.push(`Drink: 1x 1-Litre`);
    } else if (dealId === 'zinger_jumbo') {
        metaDetails.push(`2x Zinger Burgers`);
        metaDetails.push(`1x Full Fries`);
        metaDetails.push(`1x 1-Litre Soft Drink`);
    }

    const metaString = metaDetails.join(' | ');
    const cartItemId = `${dealId}_${metaString.replace(/\s+/g, '')}`;

    const existingItem = cart.find(item => item.cartId === cartItemId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            cartId: cartItemId,
            id: dealId,
            name: deal.name,
            category: 'deal',
            meta: metaString,
            basePrice: customPrice,
            addons: [],
            unitPrice: customPrice,
            quantity: 1
        });
    }

    updateCartDisplay();
    animateCartIconBadge();
    
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
}

// Update UI
function updateCartDisplay() {
    // Total count
    const totalCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountBadge.textContent = totalCount;
    
    // Display items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <i class="fas fa-shopping-basket"></i>
                <p>Your basket is currently empty.</p>
                <a href="#menu" class="btn btn-primary" id="start-shopping-btn-inner">Start Ordering</a>
            </div>
        `;
        document.getElementById('cart-summary-section').style.display = 'none';
        
        const innerShopBtn = document.getElementById('start-shopping-btn-inner');
        if (innerShopBtn) {
            innerShopBtn.addEventListener('click', (e) => {
                e.preventDefault();
                cartDrawer.classList.remove('open');
                cartBackdrop.classList.remove('open');
                document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
            });
        }
        return;
    }

    document.getElementById('cart-summary-section').style.display = 'block';
    cartItemsContainer.innerHTML = '';

    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        
        // Info meta
        const metaInfo = item.meta ? `<p class="cart-item-meta">${item.meta}</p>` : '';
        const itemCost = item.unitPrice * item.quantity;

        itemEl.innerHTML = `
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                ${metaInfo}
                <div class="cart-item-controls">
                    <div class="qty-control">
                        <button class="qty-btn" onclick="adjustQuantity('${item.cartId}', -1)"><i class="fas fa-minus"></i></button>
                        <span class="qty-num">${item.quantity}</span>
                        <button class="qty-btn" onclick="adjustQuantity('${item.cartId}', 1)"><i class="fas fa-plus"></i></button>
                    </div>
                    <span class="cart-item-price">Rs. ${itemCost}</span>
                </div>
            </div>
            <span class="cart-item-remove" onclick="removeCartItem('${item.cartId}')" aria-label="Remove item">
                <i class="fas fa-trash-alt"></i>
            </span>
        `;
        cartItemsContainer.appendChild(itemEl);
    });

    calculateTotals();
}

window.adjustQuantity = function(cartId, change) {
    const item = cart.find(i => i.cartId === cartId);
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        removeCartItem(cartId);
    } else {
        updateCartDisplay();
    }
};

window.removeCartItem = function(cartId) {
    cart = cart.filter(i => i.cartId !== cartId);
    updateCartDisplay();
};

function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    cartSubtotalEl.textContent = `Rs. ${subtotal}`;

    let deliveryFee = 0;
    if (deliveryMethod === 'delivery') {
        if (subtotal >= FREE_DELIVERY_MINIMUM) {
            deliveryFee = 0;
            cartDeliveryFeeEl.textContent = 'FREE';
            cartDeliveryFeeEl.style.color = '#4caf50';
            cartDeliveryFeeEl.style.fontWeight = '700';
        } else {
            deliveryFee = DELIVERY_FEE_STANDARD;
            cartDeliveryFeeEl.textContent = `Rs. ${DELIVERY_FEE_STANDARD}`;
            cartDeliveryFeeEl.style.color = 'inherit';
            cartDeliveryFeeEl.style.fontWeight = 'normal';
        }
    } else {
        deliveryFee = 0;
        cartDeliveryFeeEl.textContent = 'Rs. 0';
        cartDeliveryFeeEl.style.color = 'inherit';
        cartDeliveryFeeEl.style.fontWeight = 'normal';
    }

    const total = subtotal + deliveryFee;
    cartTotalEl.textContent = `Rs. ${total}`;
}

function setDeliveryMethod(method) {
    deliveryMethod = method;
    if (method === 'delivery') {
        toggleDeliveryBtn.classList.add('active');
        toggleTakeawayBtn.classList.remove('active');
    } else {
        toggleDeliveryBtn.classList.remove('active');
        toggleTakeawayBtn.classList.add('active');
    }
    calculateTotals();
}

function animateCartIconBadge() {
    cartToggle.classList.add('pop-animation');
    setTimeout(() => {
        cartToggle.classList.remove('pop-animation');
    }, 1000);
}

// --- Checkout Modal Flow ---
function openCheckout() {
    checkoutModal.classList.add('open');
    
    // Fill readonly field
    custDeliveryType.value = deliveryMethod === 'delivery' ? 'Home Delivery' : 'Takeaway';
    
    if (deliveryMethod === 'takeaway') {
        addressGroup.style.display = 'none';
        custAddressField.removeAttribute('required');
    } else {
        addressGroup.style.display = 'flex';
        custAddressField.setAttribute('required', 'true');
    }

    // Build Receipt Invoice Panel
    renderInvoiceReceipt();
}

function renderInvoiceReceipt() {
    receiptItemsSummary.innerHTML = '';
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    
    cart.forEach(item => {
        const itemTotal = item.unitPrice * item.quantity;
        const metaLine = item.meta ? `<p class="receipt-meta">${item.meta}</p>` : '';
        
        const line = document.createElement('div');
        line.className = 'receipt-item-summary';
        line.innerHTML = `
            <div class="receipt-item-info">
                <p class="receipt-name">${item.name} <span class="accent-red">x${item.quantity}</span></p>
                ${metaLine}
            </div>
            <span class="receipt-price">Rs. ${itemTotal}</span>
        `;
        receiptItemsSummary.appendChild(line);
    });

    let deliveryFee = 0;
    let deliveryTxt = 'Rs. 0';
    if (deliveryMethod === 'delivery') {
        if (subtotal >= FREE_DELIVERY_MINIMUM) {
            deliveryFee = 0;
            deliveryTxt = 'FREE';
        } else {
            deliveryFee = DELIVERY_FEE_STANDARD;
            deliveryTxt = `Rs. ${DELIVERY_FEE_STANDARD}`;
        }
    }

    const total = subtotal + deliveryFee;

    const totalsBox = document.createElement('div');
    totalsBox.className = 'receipt-totals';
    totalsBox.innerHTML = `
        <div class="summary-line">
            <span>Subtotal</span>
            <span>Rs. ${subtotal}</span>
        </div>
        <div class="summary-line">
            <span>Delivery Charge</span>
            <span>${deliveryTxt}</span>
        </div>
        <div class="summary-line grand-total">
            <span>Grand Total</span>
            <span>Rs. ${total}</span>
        </div>
    `;
    receiptItemsSummary.appendChild(totalsBox);
}

// --- Place Order Logic ---
function processOrderPlacement() {
    const customerName = document.getElementById('cust-name').value.trim();
    const customerPhone = document.getElementById('cust-phone').value.trim();
    const customerAddress = deliveryMethod === 'delivery' ? document.getElementById('cust-address').value.trim() : 'N/A (Takeaway at Branch)';
    const customerNotes = document.getElementById('cust-notes').value.trim() || 'None';

    const orderId = `POP-${Date.now().toString().slice(-6)}`;
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    let deliveryFee = (deliveryMethod === 'delivery' && subtotal < FREE_DELIVERY_MINIMUM) ? DELIVERY_FEE_STANDARD : 0;
    const grandTotal = subtotal + deliveryFee;

    // Generate Success dialog content
    generateSuccessModal(orderId, customerName, customerPhone, customerAddress, subtotal, deliveryFee, grandTotal);
    
    // Set up WhatsApp Redirection Button template
    setupWhatsAppReceiptRedirect(orderId, customerName, customerPhone, customerAddress, customerNotes, subtotal, deliveryFee, grandTotal);
    
    // Clean up forms & cart
    orderForm.reset();
    cart = [];
    updateCartDisplay();
    
    // Switch views
    checkoutModal.classList.remove('open');
    successOverlay.classList.add('open');
}

function generateSuccessModal(orderId, name, phone, address, sub, delivery, total) {
    let deliveryText = delivery === 0 ? 'Free Delivery' : `Rs. ${delivery}`;
    if (deliveryMethod === 'takeaway') deliveryText = 'Takeaway';

    successReceiptDetails.innerHTML = `
        <div class="success-receipt-line"><strong>Order ID:</strong> <span>#${orderId}</span></div>
        <div class="success-receipt-line"><strong>Customer:</strong> <span>${name}</span></div>
        <div class="success-receipt-line"><strong>Contact Phone:</strong> <span>${phone}</span></div>
        <div class="success-receipt-line"><strong>Address:</strong> <span>${address}</span></div>
        <div class="success-receipt-line"><strong>Order Type:</strong> <span>${deliveryMethod === 'delivery' ? 'Home Delivery' : 'Takeaway'}</span></div>
        <div class="success-receipt-line" style="border-top: 1px solid var(--border-glass); margin-top: 12px; padding-top: 8px;"><strong>Subtotal:</strong> <span>Rs. ${sub}</span></div>
        <div class="success-receipt-line"><strong>Delivery Charge:</strong> <span>${deliveryText}</span></div>
        <div class="success-receipt-line" style="font-size: 1rem; font-weight: 700; color: var(--text-white);"><strong>Total Payable (COD):</strong> <span>Rs. ${total}</span></div>
    `;

    successCloseBtn.onclick = () => {
        successOverlay.classList.remove('open');
    };
}

function setupWhatsAppReceiptRedirect(orderId, name, phone, address, notes, sub, delivery, total) {
    // Build receipt layout template formatted for WhatsApp messenger
    let itemMessage = '';
    cart.forEach(item => {
        const addonsTxt = item.addons.length > 0 ? ` [Customs: ${item.addons.map(a => a.name).join(', ')}]` : '';
        itemMessage += `• ${item.quantity}x ${item.name} (${item.meta || 'Standard'})${addonsTxt} — Rs. ${item.unitPrice * item.quantity}\n`;
    });

    const deliveryTypeTxt = deliveryMethod === 'delivery' ? '🚗 *Home Delivery*' : '🏃 *Takeaway at Branch*';
    const deliveryFeeTxt = delivery === 0 ? (deliveryMethod === 'delivery' ? 'FREE Delivery' : 'Rs. 0') : `Rs. ${delivery}`;

    const receiptTemplate = 
`🍕 *PIZZA POP (MORE KHUNDA) ORDER REQUEST* 🍕
--------------------------------------------
*Order Reference:* #${orderId}
*Customer Name:* ${name}
*Contact Number:* ${phone}
*Order Type:* ${deliveryTypeTxt}
*Delivery Address:* ${address}
*Special Instructions:* ${notes}

*ITEMS ORDERED:*
${itemMessage}
*Subtotal:* Rs. ${sub}
*Delivery Fee:* ${deliveryFeeTxt}
*GRAND TOTAL:* Rs. ${total}
--------------------------------------------
*Payment Mode:* Cash on Delivery (COD)
Thank you! Please confirm receipt and dispatch.`;

    const encodedText = encodeURIComponent(receiptTemplate);
    // Standard shop contact phone coordinates for WhatsApp API
    const waLink = `https://wa.me/923004567890?text=${encodedText}`;

    successWhatsappBtn.onclick = () => {
        window.open(waLink, '_blank');
    };
}

// --- Map Initialization (Leaflet JS) ---
function initMap() {
    // Latitude and longitude coordinates for More Khunda, Punjab, Pakistan
    const moreKhundaLat = 31.3323;
    const moreKhundaLng = 73.7467;
    
    // Initialize leaflet map
    const map = L.map('map', {
        center: [moreKhundaLat, moreKhundaLng],
        zoom: 15,
        scrollWheelZoom: false
    });
    
    // Load Dark Styled Street Maps tiles from OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Pizza Pop Branch Marker icon
    const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `<div style="background-color: var(--accent-crimson); width: 14px; height: 14px; border: 2px solid var(--text-white); border-radius: 50%; box-shadow: 0 0 10px rgba(211, 47, 47, 0.8);"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
    });

    // Place marker
    L.marker([moreKhundaLat, moreKhundaLng], { icon: customIcon }).addTo(map)
        .bindPopup(`
            <div style="text-align: center; font-family: var(--font-body);">
                <strong style="color: var(--accent-crimson); font-family: var(--font-heading); font-size: 0.95rem;">Pizza Pop More Khunda</strong>
                <p style="font-size: 0.75rem; margin: 4px 0 0; color: var(--text-muted);">Lahore Road, Near Usman Hospital</p>
            </div>
        `)
        .openPopup();
}
