const products = [
    { 
        id: 1, 
        name: "Minimalist Watch", 
        price: 129.99, 
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=400&auto=format&fit=crop&q=80"
        ],
        desc: "A sleek, minimalist timepiece designed for everyday elegance with a genuine leather strap and reliable Japanese movement.",
        specs: ["Case Material: Stainless Steel", "Water Resistance: 30m", "Strap: Genuine Calf Leather"]
    },
    { 
        id: 2, 
        name: "Premium Leather Backpack", 
        price: 189.50, 
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&auto=format&fit=crop&q=80"
        ],
        desc: "Crafted from full-grain leather, this backpack offers a spacious interior, durable brass hardware, and a dedicated laptop sleeve.",
        specs: ["Material: Full-grain Leather", "Capacity: 18L", "Laptop Sleeve: Up to 15-inch"]
    },
    { 
        id: 3, 
        name: "Wireless Headphones", 
        price: 249.00, 
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&auto=format&fit=crop&q=80"
        ],
        desc: "Immersive high-fidelity sound with active noise cancellation and ergonomic plush ear cushions for all-day listening comfort.",
        specs: ["Battery Life: 30 Hours", "Connectivity: Bluetooth 5.2", "Active Noise Cancellation: Yes"]
    },
    { 
        id: 4, 
        name: "Ceramic Coffee Dripper", 
        price: 34.50, 
        images: [
            "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&auto=format&fit=crop&q=80"
        ],
        desc: "Elevate your morning ritual with this hand-glazed ceramic pour-over cone engineered for optimal heat retention and extraction.",
        specs: ["Material: Hand-glazed Ceramic", "Compatibility: Standard Cone Filters", "Dishwasher Safe: Yes"]
    },
    { 
        id: 5, 
        name: "Classic Sunglasses", 
        price: 89.00, 
        images: [
            "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&auto=format&fit=crop&q=80"
        ],
        desc: "Timeless frames outfitted with polarized lenses to cut glare and provide complete UV400 protection during bright days.",
        specs: ["UV Protection: 100% UV400", "Lens Type: Polarized", "Frame: Hand-polished Acetate"]
    },
    { 
        id: 6, 
        name: "Smart Fitness Tracker", 
        price: 99.00, 
        images: [
            "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1510017803434-a899398421b3?w=400&auto=format&fit=crop&q=80"
        ],
        desc: "Track your health metrics, sleep patterns, and daily workouts seamlessly with a crystal-clear AMOLED display and long battery life.",
        specs: ["Display: AMOLED Touchscreen", "Battery Life: Up to 7 Days", "Water Resistance: 5 ATM"]
    }
];

// Load saved data from localStorage or default to empty arrays
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-check" style="color: #10B981;"></i> ${message}`;
    
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Load theme on startup
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeIcon = document.getElementById('theme-icon');
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        if(themeIcon) themeIcon.className = 'fa-solid fa-sun';
    }
}

function toggleDarkMode() {
    const body = document.body;
    const themeIcon = document.getElementById('theme-icon');
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        themeIcon.className = 'fa-solid fa-moon';
        localStorage.setItem('theme', 'light'); // Save light mode
        showToast('Switched to Light Mode');
    } else {
        body.setAttribute('data-theme', 'dark');
        themeIcon.className = 'fa-solid fa-sun';
        localStorage.setItem('theme', 'dark'); // Save dark mode
        showToast('Switched to Dark Mode');
    }
}

function scrollToCart() {
    document.getElementById('cart-section').scrollIntoView({ behavior: 'smooth' });
}

function renderProducts() {
    const grid = document.getElementById('product-grid');
    const filterText = document.getElementById('search-input').value.toLowerCase();
    const sortVal = document.getElementById('sort-select').value;

    let filtered = products.filter(p => p.name.toLowerCase().includes(filterText));

    if (sortVal === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'name') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 30px;">No essentials found matching your criteria.</p>`;
        return;
    }

    grid.innerHTML = filtered.map(p => {
        const isFav = favorites.includes(p.id) ? 'active' : '';
        return `
            <div class="product-card">
                <button class="fav-btn ${isFav}" onclick="toggleFavorite(${p.id})" title="Save to wishlist">
                    <i class="fa-solid fa-heart"></i>
                </button>
                <div class="card-img-wrapper" onclick="openQuickView(${p.id})">
                    <img src="${p.images[0]}" alt="${p.name}">
                </div>
                <h3>${p.name}</h3>
                <div class="price">$${p.price.toFixed(2)}</div>
                <button class="primary-btn" onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    }).join('');
}

function handleSearch() {
    renderProducts();
}

function handleSort() {
    renderProducts();
}

function toggleFavorite(id) {
    const product = products.find(p => p.id === id);
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
        showToast(`Removed ${product.name} from wishlist`);
    } else {
        favorites.push(id);
        showToast(`Added ${product.name} to wishlist`);
    }
    
    // Save to localStorage
    localStorage.setItem('favorites', JSON.stringify(favorites));

    document.getElementById('wishlist-badge').innerText = favorites.length;
    renderProducts();
    renderWishlistModal();
}

function toggleWishlistModal() {
    const modal = document.getElementById('wishlist-modal');
    const isVisible = modal.style.display === 'flex';
    modal.style.display = isVisible ? 'none' : 'flex';
    if (!isVisible) renderWishlistModal();
}

function renderWishlistModal() {
    const container = document.getElementById('wishlist-items-container');
    if (favorites.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 20px;">Your wishlist is empty.</p>`;
        return;
    }

    const favProducts = products.filter(p => favorites.includes(p.id));
    container.innerHTML = favProducts.map(p => `
        <div class="cart-item">
            <div class="cart-item-info">
                <span>${p.name}</span>
                <span>$${p.price.toFixed(2)}</span>
            </div>
            <div style="display: flex; gap: 10px; align-items: center;">
                <button class="primary-btn" style="padding: 4px 10px; font-size: 0.75rem;" onclick="addToCart(${p.id}); toggleFavorite(${p.id});">Move to Cart</button>
                <button class="remove-item" onclick="toggleFavorite(${p.id})">❌</button>
            </div>
        </div>
    `).join('');
}

function openQuickView(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('qv-img').src = product.images[0];
    document.getElementById('qv-title').innerText = product.name;
    document.getElementById('qv-price').innerText = `$${product.price.toFixed(2)}`;
    document.getElementById('qv-desc').innerText = product.desc;
    document.getElementById('qv-specs').innerHTML = product.specs.map(s => `<li>${s}</li>`).join('');
    
    const thumbContainer = document.getElementById('qv-thumbnails');
    thumbContainer.innerHTML = product.images.map((img, idx) => `
        <div class="qv-thumb ${idx === 0 ? 'active' : ''}" onclick="switchQuickViewImage('${img}', this)">
            <img src="${img}" alt="Thumbnail">
        </div>
    `).join('');

    document.getElementById('qv-add-btn').onclick = () => {
        addToCart(product.id);
        closeQuickView();
    };

    document.getElementById('quickview-modal').style.display = 'flex';
}

function switchQuickViewImage(imgSrc, thumbElement) {
    document.getElementById('qv-img').src = imgSrc;
    document.querySelectorAll('.qv-thumb').forEach(el => el.classList.remove('active'));
    thumbElement.classList.add('active');
}

function closeQuickView() {
    document.getElementById('quickview-modal').style.display = 'none';
}

function getEstimatedDelivery() {
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() + 3);
    const end = new Date(today);
    end.setDate(today.getDate() + 5);

    const options = { month: 'short', day: 'numeric' };
    return `${start.toLocaleDateString('en-US', options)} - ${end.toLocaleDateString('en-US', options)}`;
}

function saveCartState() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadges();
}

function updateCartBadges() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-header-badge').innerText = totalQty;
    document.getElementById('cart-float-badge').innerText = totalQty;
}

function renderCart() {
    const container = document.getElementById('cart-container');
    const existingList = document.querySelector('.cart-items-list');
    const scrollPosition = existingList ? existingList.scrollTop : 0;

    updateCartBadges();

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">There's nothing in cart</div>
            <div class="empty-recommendations">
                <p>Quick Add Suggestions</p>
                <div>
                    ${products.slice(0, 3).map(p => `
                        <div class="rec-item">
                            <span>${p.name}</span>
                            <button onclick="addToCart(${p.id})">+$${p.price.toFixed(2)}</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else {
        let subtotal = 0;
        let itemsHtml = cart.map(item => {
            const itemTotal = item.price * item.qty;
            subtotal += itemTotal;
            return `
                <li class="cart-item">
                    <div class="cart-item-info">
                        <span>${item.name}</span>
                        <span>$${itemTotal.toFixed(2)}</span>
                        <div class="cart-controls">
                            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                            <span class="item-qty">${item.qty}</span>
                            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})" title="Remove item">❌</button>
                </li>
            `;
        }).join('');

        container.innerHTML = `
            <ul class="cart-items-list">${itemsHtml}</ul>
            <div class="delivery-estimate">
                <i class="fa-solid fa-truck-fast"></i> Est. Delivery: <strong>${getEstimatedDelivery()}</strong>
            </div>
            <div class="cart-summary">
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>$${subtotal.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>
                <div class="summary-row total">
                    <span>Total</span>
                    <span>$${subtotal.toFixed(2)}</span>
                </div>
            </div>
            <button class="primary-btn" onclick="proceedCheckout()">Proceed to Checkout</button>
        `;

        const newList = document.querySelector('.cart-items-list');
        if (newList) {
            newList.scrollTop = scrollPosition;
        }
    }
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    showToast(`Added ${product.name} to cart`);
    saveCartState();
    renderCart();
}

function updateQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += change;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
        showToast(`Removed item from cart`);
    }
    saveCartState();
    renderCart();
}

function removeFromCart(id) {
    const item = cart.find(i => i.id === id);
    cart = cart.filter(item => item.id !== id);
    if (item) showToast(`Removed ${item.name} from cart`);
    saveCartState();
    renderCart();
}

function proceedCheckout() {
    if (cart.length === 0) return;
    const modal = document.getElementById('checkout-modal');
    const modalBody = document.getElementById('checkout-modal-body');
    
    let subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    modalBody.innerHTML = `
        <button class="close-modal-x" onclick="closeCheckoutModal()">&times;</button>
        <h2>Checkout Details</h2>
        <p>Please enter your shipping and payment info to complete your order.</p>
        <form id="checkout-form" class="checkout-form" onsubmit="submitOrder(event)">
            <div class="form-group">
                <label>Full Name</label>
                <input type="text" id="chk-name" placeholder="John Doe" required minlength="2">
            </div>
            <div class="form-group">
                <label>Street Address</label>
                <input type="text" id="chk-address" placeholder="123 Essentials Lane" required minlength="5">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>City</label>
                    <input type="text" id="chk-city" placeholder="New York" required minlength="2">
                </div>
                <div class="form-group">
                    <label>Postal Code</label>
                    <input type="text" id="chk-zip" placeholder="10001" maxlength="5" oninput="this.value=this.value.replace(/\\D/g,'')" pattern="\\d{5}" title="Must be exactly 5 digits" required>
                </div>
            </div>
            <div class="form-group">
                <label>Card Number</label>
                <!-- Auto-formats 4-digit spaces as you type -->
                <input type="text" id="chk-card" placeholder="4242 4242 4242 4242" maxlength="19" oninput="this.value=this.value.replace(/\\D/g,'').replace(/(\\d{4})/g, '$1 ').trim()" pattern="\\d{4} \\d{4} \\d{4} \\d{4}" title="Must be 16 digits formatted as XXXX XXXX XXXX XXXX" required>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Expiry Date</label>
                    <!-- Auto-formats MM/YY slash as you type -->
                    <input type="text" id="chk-exp" placeholder="MM/YY" maxlength="5" oninput="this.value=this.value.replace(/\\D/g,'').replace(/^(\\d{2})(\\d)/,'$1/$2')" pattern="(0[1-9]|1[0-2])\\/\\d{2}" title="Format: MM/YY (e.g., 08/28)" required>
                </div>
                <div class="form-group">
                    <label>CVV</label>
                    <!-- Strictly 3 digits -->
                    <input type="password" id="chk-cvv" placeholder="123" maxlength="3" oninput="this.value=this.value.replace(/\\D/g,'')" pattern="\\d{3}" title="Must be exactly 3 digits" required>
                </div>
            </div>
            <button type="submit" class="modal-btn" style="margin-top: 10px;">Complete Order ($${subtotal.toFixed(2)})</button>
        </form>
    `;

    modal.style.display = 'flex';
}

function closeCheckoutModal() {
    document.getElementById('checkout-modal').style.display = 'none';
}

// Prevents XSS attacks by escaping potential script tags
function sanitizeInput(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
}

function submitOrder(event) {
    event.preventDefault(); // Stop default form reload

    // Grab values safely (browser HTML already validated format, numbers & lengths!)
    const name = sanitizeInput(document.getElementById('chk-name').value.trim());
    const modalBody = document.getElementById('checkout-modal-body');
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

    // Display confirmation screen
    modalBody.innerHTML = `
        <div class="success-icon"><i class="fa-solid fa-circle-check"></i></div>
        <h2>Order Confirmed</h2>
        <p>Thank you for your order, <strong>${name}</strong>!</p>
        <p id="modal-text">Successfully placed order for ${totalItems} item(s). Estimated arrival by ${getEstimatedDelivery()}.</p>
        <button class="modal-btn" onclick="closeModal()">Continue Shopping</button>
    `;
}

function closeModal() {
    document.getElementById('checkout-modal').style.display = 'none';
    cart = [];
    saveCartState();
    renderCart();
}

// Initial renders on load
initTheme(); // Check local storage for theme
document.getElementById('wishlist-badge').innerText = favorites.length;
renderProducts();
renderCart();