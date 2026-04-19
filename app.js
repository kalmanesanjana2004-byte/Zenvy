// ═══════════════════════════════════════════════════════════════
// 🛍️ ZENVY — Complete E-Commerce Application Logic
// ═══════════════════════════════════════════════════════════════

// ─── PRODUCT DATABASE ────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: "Classic White Sneakers",
    category: "Footwear",
    price: 89.99,
    originalPrice: 129.99,
    emoji: "👟",
    rating: 4.8,
    reviews: 2341,
    badge: "Bestseller",
    badgeColor: "bg-amber-500",
    description: "Premium leather sneakers with cloud-like cushioning. Perfect for everyday wear with a timeless design that pairs with anything in your wardrobe.",
    features: ["Premium Leather Upper", "Memory Foam Insole", "Anti-Slip Rubber Sole", "Breathable Lining"]
  },
  {
    id: 2,
    name: "Wireless Pro Headphones",
    category: "Electronics",
    price: 199.99,
    originalPrice: 279.99,
    emoji: "🎧",
    rating: 4.9,
    reviews: 5672,
    badge: "Top Rated",
    badgeColor: "bg-zenvy-500",
    description: "Immerse yourself in crystal-clear audio with active noise cancellation. 40-hour battery life and ultra-comfortable memory foam ear cushions.",
    features: ["Active Noise Cancellation", "40hr Battery Life", "Bluetooth 5.3", "Hi-Res Audio Certified"]
  },
  {
    id: 3,
    name: "Minimalist Watch",
    category: "Accessories",
    price: 149.99,
    originalPrice: 199.99,
    emoji: "⌚",
    rating: 4.7,
    reviews: 1892,
    badge: "New",
    badgeColor: "bg-blue-500",
    description: "Elegant timepiece featuring a Japanese quartz movement, sapphire crystal glass, and genuine Italian leather strap for the modern minimalist.",
    features: ["Japanese Quartz Movement", "Sapphire Crystal Glass", "Italian Leather Strap", "5ATM Water Resistant"]
  },
  {
    id: 4,
    name: "Canvas Backpack",
    category: "Bags",
    price: 59.99,
    originalPrice: 89.99,
    emoji: "🎒",
    rating: 4.6,
    reviews: 3421,
    badge: "Popular",
    badgeColor: "bg-purple-500",
    description: "Durable waxed canvas backpack with padded laptop compartment. Vintage-inspired design meets modern functionality for the urban explorer.",
    features: ["Waxed Canvas Material", "15.6\" Laptop Compartment", "Water-Resistant Coating", "YKK Zippers"]
  },
  {
    id: 5,
    name: "Polarized Sunglasses",
    category: "Accessories",
    price: 79.99,
    originalPrice: 119.99,
    emoji: "🕶️",
    rating: 4.5,
    reviews: 1256,
    badge: "Trending",
    badgeColor: "bg-rose-500",
    description: "UV400 polarized lenses in lightweight titanium frames. Reduce glare and protect your eyes in style with these premium shades.",
    features: ["UV400 Protection", "Polarized Lenses", "Titanium Frame", "Anti-Scratch Coating"]
  },
  {
    id: 6,
    name: "Smart Fitness Band",
    category: "Electronics",
    price: 49.99,
    originalPrice: 79.99,
    emoji: "📱",
    rating: 4.4,
    reviews: 4532,
    badge: "Sale",
    badgeColor: "bg-red-500",
    description: "Track your health 24/7 with heart rate monitoring, sleep analysis, SpO2 sensor, and 14-day battery life. Your personal health companion.",
    features: ["Heart Rate Monitor", "SpO2 Sensor", "Sleep Tracking", "14-Day Battery"]
  },
  {
    id: 7,
    name: "Leather Wallet",
    category: "Accessories",
    price: 39.99,
    originalPrice: 59.99,
    emoji: "👛",
    rating: 4.7,
    reviews: 2187,
    badge: null,
    badgeColor: null,
    description: "Handcrafted from full-grain leather with RFID-blocking technology. Slim profile with 8 card slots and a full-length bill compartment.",
    features: ["Full-Grain Leather", "RFID Blocking", "8 Card Slots", "Slim Profile Design"]
  },
  {
    id: 8,
    name: "Running Jacket",
    category: "Clothing",
    price: 119.99,
    originalPrice: 169.99,
    emoji: "🧥",
    rating: 4.6,
    reviews: 987,
    badge: "New",
    badgeColor: "bg-blue-500",
    description: "Lightweight, windproof running jacket with reflective details for visibility. Packable design fits in its own pocket for on-the-go convenience.",
    features: ["Windproof Material", "Reflective Details", "Packable Design", "Moisture Wicking"]
  },
  {
    id: 9,
    name: "Ceramic Coffee Mug",
    category: "Home",
    price: 24.99,
    originalPrice: 34.99,
    emoji: "☕",
    rating: 4.8,
    reviews: 6234,
    badge: "Bestseller",
    badgeColor: "bg-amber-500",
    description: "Hand-glazed ceramic mug with double-wall insulation to keep your drinks hot longer. Microwave and dishwasher safe for everyday convenience.",
    features: ["Double-Wall Insulation", "Hand-Glazed Finish", "Microwave Safe", "Dishwasher Safe"]
  },
  {
    id: 10,
    name: "Yoga Mat Premium",
    category: "Sports",
    price: 44.99,
    originalPrice: 69.99,
    emoji: "🧘",
    rating: 4.5,
    reviews: 1876,
    badge: "Popular",
    badgeColor: "bg-purple-500",
    description: "Extra-thick 6mm natural rubber yoga mat with alignment markings. Non-slip surface on both sides for a secure and comfortable practice.",
    features: ["Natural Rubber", "6mm Thickness", "Alignment Markings", "Non-Slip Both Sides"]
  },
  {
    id: 11,
    name: "Wireless Earbuds",
    category: "Electronics",
    price: 69.99,
    originalPrice: 99.99,
    emoji: "🎵",
    rating: 4.6,
    reviews: 8921,
    badge: "Trending",
    badgeColor: "bg-rose-500",
    description: "True wireless earbuds with deep bass, transparency mode, and IPX5 water resistance. Compact charging case provides 24 hours of total playtime.",
    features: ["Deep Bass Driver", "IPX5 Water Resistant", "24hr Total Playtime", "Transparency Mode"]
  },
  {
    id: 12,
    name: "Denim Jacket",
    category: "Clothing",
    price: 89.99,
    originalPrice: 139.99,
    emoji: "🧥",
    rating: 4.7,
    reviews: 2345,
    badge: "Sale",
    badgeColor: "bg-red-500",
    description: "Classic denim jacket in premium selvedge denim. Washed for a perfectly broken-in feel from day one. A timeless wardrobe essential.",
    features: ["Selvedge Denim", "Pre-Washed Finish", "Brass Button Hardware", "Lined Interior"]
  }
];

// ─── CATEGORY COLORS ─────────────────────────────────────────
const CATEGORY_COLORS = {
  "All": { bg: "bg-dark-900", text: "text-white", icon: "✨" },
  "Electronics": { bg: "bg-blue-50", text: "text-blue-700", icon: "⚡" },
  "Footwear": { bg: "bg-amber-50", text: "text-amber-700", icon: "👟" },
  "Accessories": { bg: "bg-purple-50", text: "text-purple-700", icon: "💎" },
  "Bags": { bg: "bg-emerald-50", text: "text-emerald-700", icon: "👜" },
  "Clothing": { bg: "bg-rose-50", text: "text-rose-700", icon: "👕" },
  "Home": { bg: "bg-orange-50", text: "text-orange-700", icon: "🏠" },
  "Sports": { bg: "bg-cyan-50", text: "text-cyan-700", icon: "⚽" }
};

// ─── STATE ───────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('zenvy_cart')) || [];
let orders = JSON.parse(localStorage.getItem('zenvy_orders')) || [];
let wishlist = JSON.parse(localStorage.getItem('zenvy_wishlist')) || [];
let activeCategory = "All";
let searchQuery = "";
let currentSection = "home";
let productQty = 1;

// ─── INITIALIZATION ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Only run on index.html
  if (document.getElementById('products-grid')) {
    showSkeletons();
    setTimeout(() => {
      renderCategories();
      renderProducts();
      renderDiscoverCategories();
      updateCartBadges();
    }, 600);
  }
});

// ─── SKELETON LOADER ─────────────────────────────────────────
function showSkeletons() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  let html = '';
  for (let i = 0; i < 6; i++) {
    html += `
      <div class="bg-white rounded-2xl overflow-hidden shadow-sm">
        <div class="skeleton h-40 w-full"></div>
        <div class="p-3 space-y-2">
          <div class="skeleton h-3 w-3/4 rounded-full"></div>
          <div class="skeleton h-4 w-1/2 rounded-full"></div>
          <div class="skeleton h-3 w-1/3 rounded-full"></div>
        </div>
      </div>`;
  }
  grid.innerHTML = html;
}

// ─── RENDER CATEGORY CHIPS ───────────────────────────────────
function renderCategories() {
  const container = document.getElementById('category-chips');
  if (!container) return;
  const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];
  container.innerHTML = categories.map(cat => `
    <button onclick="filterCategory('${cat}')" class="category-chip flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 active:scale-95 ${
      activeCategory === cat ? 'active bg-zenvy-500 text-white' : 'bg-white text-dark-600 border border-dark-200 hover:border-dark-300'
    }">
      ${CATEGORY_COLORS[cat]?.icon || '📦'} ${cat}
    </button>
  `).join('');
}

// ─── RENDER PRODUCTS ─────────────────────────────────────────
function renderProducts(products = null) {
  const grid = document.getElementById('products-grid');
  const noResults = document.getElementById('no-results');
  const countEl = document.getElementById('product-count');
  if (!grid) return;

  let filtered = products || PRODUCTS;

  // Apply category filter
  if (activeCategory !== "All") {
    filtered = filtered.filter(p => p.category === activeCategory);
  }

  // Apply search filter
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  if (countEl) countEl.textContent = `${filtered.length} items`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (noResults) noResults.classList.remove('hidden');
    return;
  }

  if (noResults) noResults.classList.add('hidden');

  grid.innerHTML = filtered.map((p, i) => {
    const discount = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
    const inCart = cart.find(c => c.id === p.id);
    return `
      <div class="product-card bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-dark-100/50 transition-all duration-300 active:scale-[0.97] cursor-pointer group" style="animation-delay:${i * 0.05}s">
        <div onclick="goToProduct(${p.id})" class="relative">
          <div class="bg-gradient-to-b from-dark-50 to-white p-4 flex items-center justify-center h-40 relative overflow-hidden">
            <span class="text-6xl group-hover:scale-110 transition-transform duration-500">${p.emoji}</span>
            ${p.badge ? `<span class="absolute top-2 left-2 ${p.badgeColor} text-white text-[9px] font-bold px-2 py-0.5 rounded-lg shadow-sm">${p.badge}</span>` : ''}
            <span class="absolute top-2 right-2 bg-red-50 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded-md">-${discount}%</span>
          </div>
        </div>
        <div class="p-3">
          <div onclick="goToProduct(${p.id})">
            <p class="text-[10px] text-dark-400 font-semibold uppercase tracking-wider mb-0.5">${p.category}</p>
            <h3 class="text-xs font-bold text-dark-900 leading-tight mb-1.5 line-clamp-2">${p.name}</h3>
            <div class="flex items-center gap-1 mb-2">
              <span class="text-amber-400 text-[10px]">★</span>
              <span class="text-[10px] font-semibold text-dark-600">${p.rating}</span>
              <span class="text-[10px] text-dark-300">(${formatNumber(p.reviews)})</span>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <div>
              <span class="text-sm font-extrabold text-dark-900">$${p.price}</span>
              <span class="text-[10px] text-dark-300 line-through ml-1">$${p.originalPrice}</span>
            </div>
            <button onclick="event.stopPropagation();addToCart(${p.id})" class="w-8 h-8 rounded-xl ${inCart ? 'bg-zenvy-500 shadow-lg shadow-zenvy-500/30' : 'bg-dark-900'} flex items-center justify-center text-white active:scale-90 transition-all hover:shadow-lg">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                ${inCart ? '<path d="M5 13l4 4L19 7"/>' : '<path d="M12 5v14M5 12h14"/>'}
              </svg>
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ─── CATEGORY FILTER ─────────────────────────────────────────
function filterCategory(cat) {
  activeCategory = cat;
  renderCategories();
  renderProducts();
}

// ─── SEARCH ──────────────────────────────────────────────────
function handleSearch(value) {
  searchQuery = value.trim();
  const clearBtn = document.getElementById('search-clear');
  if (clearBtn) {
    clearBtn.classList.toggle('hidden', !searchQuery);
  }
  renderProducts();
}

function clearSearch() {
  const input = document.getElementById('search-input');
  if (input) input.value = '';
  searchQuery = '';
  document.getElementById('search-clear')?.classList.add('hidden');
  renderProducts();
}

function handleDiscoverSearch(value) {
  const q = value.trim().toLowerCase();
  const container = document.getElementById('discover-results');
  if (!container) return;

  if (!q) {
    container.innerHTML = '';
    return;
  }

  const filtered = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  );

  container.innerHTML = filtered.map(p => `
    <div onclick="goToProduct(${p.id})" class="bg-white rounded-2xl p-4 flex flex-col items-center gap-2 border border-dark-100/50 active:scale-95 transition-all cursor-pointer">
      <span class="text-4xl">${p.emoji}</span>
      <p class="text-xs font-bold text-dark-900 text-center leading-tight">${p.name}</p>
      <p class="text-sm font-extrabold text-zenvy-600">$${p.price}</p>
    </div>
  `).join('');
}

// ─── DISCOVER CATEGORIES ─────────────────────────────────────
function renderDiscoverCategories() {
  const container = document.getElementById('discover-categories');
  if (!container) return;

  const cats = [...new Set(PRODUCTS.map(p => p.category))];
  container.innerHTML = cats.map(cat => {
    const c = CATEGORY_COLORS[cat] || { bg: 'bg-dark-50', text: 'text-dark-700', icon: '📦' };
    const count = PRODUCTS.filter(p => p.category === cat).length;
    return `
      <div onclick="switchSection('home');filterCategory('${cat}')" class="relative ${c.bg} rounded-2xl p-4 cursor-pointer active:scale-95 transition-all overflow-hidden group">
        <div class="absolute -top-2 -right-2 text-4xl opacity-20 group-hover:opacity-30 transition-opacity">${c.icon}</div>
        <p class="text-2xl mb-1">${c.icon}</p>
        <p class="${c.text} text-sm font-bold">${cat}</p>
        <p class="text-dark-400 text-[10px] font-medium">${count} items</p>
      </div>`;
  }).join('');
}

// ─── NAVIGATION ──────────────────────────────────────────────
function switchSection(section) {
  currentSection = section;
  const sections = ['home', 'search', 'profile'];
  sections.forEach(s => {
    const el = document.getElementById(`section-${s}`);
    if (el) {
      el.classList.remove('section-visible', 'section-hidden');
      el.classList.add(s === section ? 'section-visible' : 'section-hidden');
    }
  });

  // Update nav
  document.querySelectorAll('.bottom-nav-item').forEach(btn => {
    const sec = btn.dataset.section;
    const isActive = sec === section;
    btn.classList.toggle('active', isActive);

    const icon = btn.querySelector('.nav-icon');
    const label = btn.querySelector('.nav-label');
    const indicator = btn.querySelector('.nav-indicator');
    if (icon) {
      icon.classList.toggle('text-dark-400', !isActive);
      icon.style.color = isActive ? '#22c55e' : '';
    }
    if (label) {
      label.classList.toggle('text-dark-400', !isActive);
      label.style.color = isActive ? '#22c55e' : '';
    }
    if (indicator) {
      indicator.style.transform = isActive ? 'translateX(-50%) scaleX(1)' : 'translateX(-50%) scaleX(0)';
    }
  });

  // Render profile data when switching to profile
  if (section === 'profile') renderProfile();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToProducts() {
  const el = document.getElementById('products-section');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ─── GO TO PRODUCT ───────────────────────────────────────────
function goToProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

// ─── CART SYSTEM ─────────────────────────────────────────────
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartBadges();
  renderProducts();
  renderCartItems();
  showToast(`${product.name} added to cart! 🛒`, 'success');
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  saveCart();
  updateCartBadges();
  renderProducts();
  renderCartItems();
}

function updateCartQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem('zenvy_cart', JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartBadges() {
  const count = getCartCount();
  const badges = [document.getElementById('header-cart-badge'), document.getElementById('nav-cart-badge')];
  badges.forEach(badge => {
    if (!badge) return;
    badge.textContent = count;
    badge.style.transform = count > 0 ? 'scale(1)' : 'scale(0)';
  });
  const countEl = document.getElementById('cart-item-count');
  if (countEl) countEl.textContent = count;
}

// ─── CART DRAWER ─────────────────────────────────────────────
function openCartDrawer() {
  renderCartItems();
  document.getElementById('cart-drawer')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

function renderCartItems() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center h-full py-16 animate-fadeIn">
        <div class="text-6xl mb-4">🛒</div>
        <p class="text-dark-500 font-bold text-sm mb-1">Your cart is empty</p>
        <p class="text-dark-400 text-xs">Start adding items you love!</p>
      </div>`;
    if (totalEl) totalEl.textContent = '$0.00';
    if (checkoutBtn) checkoutBtn.disabled = true;
    updateCartBadges();
    return;
  }

  if (checkoutBtn) checkoutBtn.disabled = false;

  container.innerHTML = cart.map(item => `
    <div class="bg-dark-50 rounded-2xl p-3 flex gap-3 animate-fadeIn">
      <div class="w-16 h-16 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
        <span class="text-3xl">${item.emoji}</span>
      </div>
      <div class="flex-1 min-w-0">
        <h4 class="text-xs font-bold text-dark-900 truncate">${item.name}</h4>
        <p class="text-[10px] text-dark-400 font-medium">${item.category}</p>
        <div class="flex items-center justify-between mt-2">
          <span class="text-sm font-extrabold text-dark-900">$${(item.price * item.qty).toFixed(2)}</span>
          <div class="flex items-center gap-2">
            <button onclick="updateCartQty(${item.id},-1)" class="w-7 h-7 rounded-lg bg-white border border-dark-200 flex items-center justify-center text-dark-500 text-xs font-bold active:scale-90 transition-all">−</button>
            <span class="text-xs font-bold text-dark-900 w-4 text-center">${item.qty}</span>
            <button onclick="updateCartQty(${item.id},1)" class="w-7 h-7 rounded-lg bg-zenvy-500 flex items-center justify-center text-white text-xs font-bold active:scale-90 transition-all">+</button>
          </div>
        </div>
      </div>
      <button onclick="removeFromCart(${item.id})" class="self-start p-1.5 rounded-lg hover:bg-red-50 group transition-colors">
        <svg class="w-4 h-4 text-dark-300 group-hover:text-red-500 transition-colors" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
  `).join('');

  if (totalEl) totalEl.textContent = `$${getCartTotal().toFixed(2)}`;
  updateCartBadges();
}

// ─── CHECKOUT / PAYMENT SIMULATION ───────────────────────────
function initiateCheckout() {
  closeCartDrawer();
  showCheckoutModal('processing');

  // Simulate payment processing (2-3 seconds)
  setTimeout(() => {
    const success = Math.random() > 0.3; // 70% success rate
    if (success) {
      handlePaymentSuccess();
    } else {
      handlePaymentFailure();
    }
  }, 2000 + Math.random() * 1000);
}

function showCheckoutModal(state, orderId = null) {
  const modal = document.getElementById('checkout-modal');
  const content = document.getElementById('checkout-content');
  if (!modal || !content) return;

  modal.classList.remove('hidden');

  if (state === 'processing') {
    content.innerHTML = `
      <div class="text-center py-4">
        <div class="relative w-20 h-20 mx-auto mb-5">
          <div class="absolute inset-0 rounded-full border-4 border-dark-100"></div>
          <div class="absolute inset-0 rounded-full border-4 border-zenvy-500 border-t-transparent animate-spin"></div>
          <div class="absolute inset-3 rounded-full bg-zenvy-50 flex items-center justify-center">
            <span class="text-2xl">💳</span>
          </div>
        </div>
        <h3 class="text-lg font-extrabold text-dark-900 mb-1">Processing Payment</h3>
        <p class="text-dark-400 text-xs">Please wait while we process your order...</p>
        <div class="flex items-center justify-center gap-2 mt-4 bg-dark-50 rounded-xl px-4 py-2.5">
          <span class="text-sm font-bold text-dark-600">Total:</span>
          <span class="text-sm font-extrabold text-dark-900">$${getCartTotal().toFixed(2)}</span>
        </div>
      </div>`;
  } else if (state === 'success') {
    content.innerHTML = `
      <div class="text-center py-4">
        <div class="w-20 h-20 mx-auto mb-5 bg-zenvy-50 rounded-full flex items-center justify-center animate-scaleIn">
          <span class="text-4xl">✅</span>
        </div>
        <h3 class="text-lg font-extrabold text-dark-900 mb-1">Payment Successful!</h3>
        <p class="text-dark-400 text-xs mb-1">Your order has been placed successfully</p>
        <p class="text-zenvy-600 text-xs font-bold mb-4">Order #${orderId}</p>
        <div class="bg-zenvy-50 rounded-xl p-3 mb-4">
          <div class="flex justify-between text-xs mb-1">
            <span class="text-dark-500">Items</span>
            <span class="font-semibold text-dark-700">${getCartCount()}</span>
          </div>
          <div class="flex justify-between text-xs mb-1">
            <span class="text-dark-500">Delivery</span>
            <span class="font-semibold text-zenvy-600">Free</span>
          </div>
          <div class="border-t border-zenvy-200 my-2"></div>
          <div class="flex justify-between text-sm">
            <span class="font-bold text-dark-700">Total Paid</span>
            <span class="font-extrabold text-dark-900">$${getCartTotal().toFixed(2)}</span>
          </div>
        </div>
        <button onclick="closeCheckoutModal();switchSection('profile')" class="w-full bg-gradient-to-r from-zenvy-500 to-zenvy-600 text-white font-bold py-3 rounded-xl active:scale-[.98] transition-all shadow-lg shadow-zenvy-500/30 text-sm">
          View My Orders
        </button>
        <button onclick="closeCheckoutModal()" class="w-full text-dark-400 font-semibold py-2 text-xs mt-1 hover:text-dark-600 transition-colors">
          Continue Shopping
        </button>
      </div>`;
    spawnConfetti();
  } else if (state === 'failed') {
    content.innerHTML = `
      <div class="text-center py-4">
        <div class="w-20 h-20 mx-auto mb-5 bg-red-50 rounded-full flex items-center justify-center animate-scaleIn">
          <span class="text-4xl">❌</span>
        </div>
        <h3 class="text-lg font-extrabold text-dark-900 mb-1">Payment Failed</h3>
        <p class="text-dark-400 text-xs mb-5">Something went wrong. Please try again.</p>
        <button onclick="retryCheckout()" class="w-full bg-gradient-to-r from-zenvy-500 to-zenvy-600 text-white font-bold py-3 rounded-xl active:scale-[.98] transition-all shadow-lg shadow-zenvy-500/30 text-sm mb-2">
          🔄 Retry Payment
        </button>
        <button onclick="closeCheckoutModal();openCartDrawer()" class="w-full bg-dark-100 text-dark-700 font-bold py-3 rounded-xl active:scale-[.98] transition-all text-sm">
          Back to Cart
        </button>
      </div>`;
  }
}

function handlePaymentSuccess() {
  const orderId = 'ZNV' + Date.now().toString(36).toUpperCase();
  const order = {
    id: orderId,
    items: [...cart],
    total: getCartTotal(),
    itemCount: getCartCount(),
    date: new Date().toISOString(),
    status: 'Confirmed'
  };

  orders.unshift(order);
  localStorage.setItem('zenvy_orders', JSON.stringify(orders));

  showCheckoutModal('success', orderId);

  // Clear cart
  cart = [];
  saveCart();
  updateCartBadges();
  renderCartItems();
  if (document.getElementById('products-grid')) renderProducts();
}

function handlePaymentFailure() {
  showCheckoutModal('failed');
}

function retryCheckout() {
  showCheckoutModal('processing');
  setTimeout(() => {
    const success = Math.random() > 0.2; // 80% success on retry
    if (success) {
      handlePaymentSuccess();
    } else {
      handlePaymentFailure();
    }
  }, 2000 + Math.random() * 1000);
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  if (modal) modal.classList.add('hidden');
}

// ─── CONFETTI ────────────────────────────────────────────────
function spawnConfetti() {
  const colors = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
  for (let i = 0; i < 30; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.top = '50%';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    piece.style.animationDuration = (0.8 + Math.random() * 0.5) + 's';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2000);
  }
}

// ─── PROFILE & ORDERS ────────────────────────────────────────
function renderProfile() {
  const statsEl = document.getElementById('profile-stats');
  const ordersEl = document.getElementById('orders-list');
  if (!statsEl || !ordersEl) return;

  const totalSpent = orders.reduce((s, o) => s + o.total, 0);

  statsEl.innerHTML = `
    <div class="bg-zenvy-50 rounded-xl p-3 text-center">
      <p class="text-lg font-extrabold text-zenvy-700">${orders.length}</p>
      <p class="text-[10px] text-zenvy-600 font-medium">Orders</p>
    </div>
    <div class="bg-blue-50 rounded-xl p-3 text-center">
      <p class="text-lg font-extrabold text-blue-700">$${totalSpent.toFixed(0)}</p>
      <p class="text-[10px] text-blue-600 font-medium">Total Spent</p>
    </div>
    <div class="bg-purple-50 rounded-xl p-3 text-center">
      <p class="text-lg font-extrabold text-purple-700">${wishlist.length}</p>
      <p class="text-[10px] text-purple-600 font-medium">Wishlist</p>
    </div>`;

  if (orders.length === 0) {
    ordersEl.innerHTML = `
      <div class="text-center py-10 animate-fadeIn">
        <div class="text-5xl mb-3">📦</div>
        <p class="text-dark-500 font-semibold text-sm">No orders yet</p>
        <p class="text-dark-400 text-xs mt-1">Start shopping to see your orders here</p>
      </div>`;
    return;
  }

  ordersEl.innerHTML = orders.map(order => {
    const date = new Date(order.date);
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const timeStr = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    return `
      <div class="bg-white border border-dark-100 rounded-2xl p-4 mb-3 animate-fadeIn">
        <div class="flex items-center justify-between mb-3">
          <div>
            <p class="text-xs font-bold text-dark-900">${order.id}</p>
            <p class="text-[10px] text-dark-400">${dateStr} • ${timeStr}</p>
          </div>
          <span class="px-2.5 py-1 bg-zenvy-50 text-zenvy-700 text-[10px] font-bold rounded-lg">${order.status}</span>
        </div>
        <div class="flex gap-2 mb-3 overflow-x-auto">
          ${order.items.map(item => `
            <div class="w-10 h-10 bg-dark-50 rounded-lg flex items-center justify-center flex-shrink-0" title="${item.name}">
              <span class="text-lg">${item.emoji}</span>
            </div>`).join('')}
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-dark-50">
          <span class="text-[10px] text-dark-400 font-medium">${order.itemCount} item${order.itemCount > 1 ? 's' : ''}</span>
          <span class="text-sm font-extrabold text-dark-900">$${order.total.toFixed(2)}</span>
        </div>
      </div>`;
  }).join('');
}

function clearOrders() {
  if (orders.length === 0) return;
  orders = [];
  localStorage.setItem('zenvy_orders', JSON.stringify(orders));
  renderProfile();
  showToast('All orders cleared', 'info');
}

// ─── PRODUCT DETAIL PAGE ─────────────────────────────────────
function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    document.getElementById('product-detail').innerHTML = `
      <div class="flex flex-col items-center justify-center min-h-screen px-4">
        <div class="text-6xl mb-4">😕</div>
        <p class="text-lg font-bold text-dark-900 mb-1">Product not found</p>
        <a href="index.html" class="text-zenvy-600 text-sm font-semibold mt-2">← Back to store</a>
      </div>`;
    return;
  }

  document.title = `${product.name} — Zenvy`;

  // Fill in product data
  document.getElementById('product-emoji').textContent = product.emoji;
  document.getElementById('product-category').textContent = product.category;
  document.getElementById('product-name').textContent = product.name;
  document.getElementById('product-price').textContent = `$${product.price}`;
  document.getElementById('product-original-price').textContent = `$${product.originalPrice}`;
  document.getElementById('product-description').textContent = product.description;

  // Badge
  if (product.badge) {
    document.getElementById('product-badge').innerHTML = `
      <span class="${product.badgeColor} text-white text-[10px] font-bold px-3 py-1 rounded-lg shadow-sm">${product.badge}</span>`;
  }

  // Rating stars
  const stars = document.getElementById('product-stars');
  let starsHtml = '';
  for (let i = 1; i <= 5; i++) {
    starsHtml += `<span class="text-xs ${i <= Math.floor(product.rating) ? 'text-amber-400' : 'text-dark-200'}">★</span>`;
  }
  stars.innerHTML = starsHtml;
  document.getElementById('product-rating').textContent = product.rating;
  document.getElementById('product-reviews').textContent = `(${formatNumber(product.reviews)} reviews)`;

  // Features
  const featEl = document.getElementById('product-features');
  featEl.innerHTML = `
    <h3 class="text-sm font-bold text-dark-900 mb-2">Features</h3>
    <div class="grid grid-cols-2 gap-2">
      ${product.features.map(f => `
        <div class="flex items-center gap-2 bg-dark-50 rounded-xl px-3 py-2.5">
          <span class="text-zenvy-500 text-xs">✓</span>
          <span class="text-[11px] text-dark-600 font-medium">${f}</span>
        </div>`).join('')}
    </div>`;

  // Update total price
  updateDetailTotal(product);

  // Wishlist state
  const isWished = wishlist.includes(product.id);
  updateWishlistUI(isWished);

  // Store product reference on window for functions
  window._currentProduct = product;
}

function changeQty(delta) {
  productQty = Math.max(1, Math.min(10, productQty + delta));
  document.getElementById('qty-display').textContent = productQty;
  if (window._currentProduct) {
    updateDetailTotal(window._currentProduct);
  }
}

function updateDetailTotal(product) {
  const totalEl = document.getElementById('total-price');
  if (totalEl) totalEl.textContent = `$${(product.price * productQty).toFixed(2)}`;
}

function addToCartFromDetail() {
  if (!window._currentProduct) return;
  const product = window._currentProduct;

  const existing = cart.find(c => c.id === product.id);
  if (existing) {
    existing.qty += productQty;
  } else {
    cart.push({ ...product, qty: productQty });
  }
  saveCart();

  // Animate button
  const btn = document.getElementById('add-to-cart-btn');
  if (btn) {
    btn.innerHTML = `<svg class="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg> Added!`;
    btn.classList.remove('from-zenvy-500', 'to-zenvy-600');
    btn.classList.add('from-emerald-500', 'to-emerald-600');
    setTimeout(() => {
      btn.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg> Add to Cart`;
      btn.classList.remove('from-emerald-500', 'to-emerald-600');
      btn.classList.add('from-zenvy-500', 'to-zenvy-600');
    }, 1500);
  }

  showToast(`${product.name} × ${productQty} added to cart! 🛒`, 'success');
}

// ─── WISHLIST ────────────────────────────────────────────────
function toggleWishlist() {
  if (!window._currentProduct) return;
  const id = window._currentProduct.id;
  const idx = wishlist.indexOf(id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    updateWishlistUI(false);
    showToast('Removed from wishlist', 'info');
  } else {
    wishlist.push(id);
    updateWishlistUI(true);
    showToast('Added to wishlist! ❤️', 'success');
  }
  localStorage.setItem('zenvy_wishlist', JSON.stringify(wishlist));
}

function updateWishlistUI(isWished) {
  const icon = document.getElementById('wishlist-icon');
  if (!icon) return;
  if (isWished) {
    icon.setAttribute('fill', '#ef4444');
    icon.style.color = '#ef4444';
    icon.style.animation = 'heartBeat 0.6s ease-out';
  } else {
    icon.setAttribute('fill', 'none');
    icon.style.color = '#94a3b8';
    icon.style.animation = '';
  }
}

// ─── TOAST NOTIFICATIONS ─────────────────────────────────────
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const colors = {
    success: 'bg-zenvy-500',
    error: 'bg-red-500',
    info: 'bg-dark-800'
  };

  const toast = document.createElement('div');
  toast.className = `toast-enter ${colors[type] || colors.info} text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg flex items-center gap-2`;
  toast.innerHTML = `
    <span class="flex-1">${message}</span>
    <button onclick="this.parentElement.remove()" class="p-0.5 rounded hover:bg-white/20 transition-colors">
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('toast-enter');
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ─── UTILITIES ───────────────────────────────────────────────
function formatNumber(num) {
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
}

// ─── HEADER SCROLL EFFECT ────────────────────────────────────
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const header = document.getElementById('main-header');
  if (!header) return;
  const st = window.pageYOffset;
  if (st > lastScroll && st > 80) {
    header.style.transform = 'translateY(-100%)';
  } else {
    header.style.transform = 'translateY(0)';
  }
  lastScroll = st;
}, { passive: true });