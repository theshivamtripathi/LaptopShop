/* ============================================================
   SHIVAM LAPTOP CENTER – script.js
   ============================================================ */

// ---- PRODUCT DATA ----
const PRODUCTS = [
  {
    id: 1, brand: "Dell", name: "Dell XPS 15 OLED", category: "creator",
    price: 129999, originalPrice: 149999,
    ram: "16GB", storage: "512GB SSD", processor: "Intel Core i7", display: "15.6\" OLED",
    rating: 4.9, reviews: 312,
    badge: "hot",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&q=80",
    description: "Stunning OLED display with Dell's premium build quality. Perfect for creative professionals."
  },
  {
    id: 2, brand: "Apple", name: "MacBook Pro M3 14\"", category: "business",
    price: 189900, originalPrice: 199900,
    ram: "16GB", storage: "512GB SSD", processor: "Apple M3", display: "14\" Liquid Retina",
    rating: 4.9, reviews: 580,
    badge: "new",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80",
    description: "Blazing fast Apple M3 chip with all-day battery life. The ultimate laptop for pros."
  },
  {
    id: 3, brand: "Asus", name: "ROG Strix G16 Gaming", category: "gaming",
    price: 99999, originalPrice: 119999,
    ram: "32GB", storage: "1TB SSD", processor: "Intel Core i9", display: "16\" QHD 240Hz",
    rating: 4.8, reviews: 245,
    badge: "sale",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80",
    description: "Dominate every game with RTX 4070 GPU and a blazing 240Hz QHD display."
  },
  {
    id: 4, brand: "Lenovo", name: "ThinkPad X1 Carbon", category: "business",
    price: 114999, originalPrice: 129999,
    ram: "16GB", storage: "512GB SSD", processor: "Intel Core i7", display: "14\" IPS",
    rating: 4.7, reviews: 198,
    badge: null,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&q=80",
    description: "Ultra-thin and light with military-grade durability. The classic business workhorse."
  },
  {
    id: 5, brand: "HP", name: "HP Pavilion 15 Laptop", category: "student",
    price: 49999, originalPrice: 59999,
    ram: "8GB", storage: "256GB SSD", processor: "AMD Ryzen 5", display: "15.6\" FHD",
    rating: 4.4, reviews: 421,
    badge: "sale",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80",
    description: "Affordable yet capable — perfect for college students and everyday computing."
  },
  {
    id: 6, brand: "Acer", name: "Acer Swift X Creator", category: "creator",
    price: 74999, originalPrice: 84999,
    ram: "16GB", storage: "512GB SSD", processor: "AMD Ryzen 7", display: "14\" OLED 2.8K",
    rating: 4.6, reviews: 132,
    badge: "new",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&q=80",
    description: "OLED display perfection meets AMD Ryzen power. A creator's dream at a great price."
  },
  {
    id: 7, brand: "MSI", name: "MSI Raider GE78 HX", category: "gaming",
    price: 179999, originalPrice: 199999,
    ram: "32GB", storage: "2TB SSD", processor: "Intel Core i9 HX", display: "17\" QHD 240Hz",
    rating: 4.9, reviews: 89,
    badge: "hot",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80",
    description: "The ultimate gaming beast with RTX 4080 GPU and per-key RGB keyboard."
  },
  {
    id: 8, brand: "Lenovo", name: "IdeaPad Slim 5 Pro", category: "student",
    price: 56999, originalPrice: 64999,
    ram: "16GB", storage: "512GB SSD", processor: "AMD Ryzen 7", display: "14\" 2.8K OLED",
    rating: 4.5, reviews: 310,
    badge: null,
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&q=80",
    description: "Premium OLED display on a budget-friendly ultrabook — a rare combination."
  },
  {
    id: 9, brand: "HP", name: "HP Spectre x360 14", category: "business",
    price: 134999, originalPrice: 149999,
    ram: "16GB", storage: "1TB SSD", processor: "Intel Core Ultra 7", display: "14\" 2.8K OLED",
    rating: 4.8, reviews: 175,
    badge: "new",
    image: "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80",
    description: "360-degree convertible with OLED touch display and all-day battery life."
  },
  {
    id: 10, brand: "Razer", name: "Razer Blade 16 Gaming", category: "gaming",
    price: 249999, originalPrice: 269999,
    ram: "32GB", storage: "2TB SSD", processor: "Intel Core i9", display: "16\" QHD+ 240Hz",
    rating: 4.9, reviews: 67,
    badge: "hot",
    image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=500&q=80",
    description: "Premium aluminium chassis, Mini-LED display, RTX 4090 — no compromises."
  },
  {
    id: 11, brand: "Acer", name: "Acer Aspire 5 Lite", category: "student",
    price: 34999, originalPrice: 39999,
    ram: "8GB", storage: "512GB SSD", processor: "Intel Core i5", display: "15.6\" FHD",
    rating: 4.3, reviews: 568,
    badge: "sale",
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=500&q=80",
    description: "Reliable everyday laptop for students with solid performance at a great price."
  },
  {
    id: 12, brand: "Dell", name: "Dell Alienware m18", category: "gaming",
    price: 219999, originalPrice: 249999,
    ram: "32GB", storage: "1TB SSD", processor: "Intel Core i9 HX", display: "18\" QHD 480Hz",
    rating: 4.8, reviews: 44,
    badge: "hot",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500&q=80",
    description: "World's most powerful gaming laptop with a stunning 18-inch 480Hz display."
  }
];

// ---- CART ----
function getCart() {
  try { return JSON.parse(localStorage.getItem('slc_cart') || '[]'); } catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem('slc_cart', JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => el.textContent = count);
}
function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) { existing.qty++; }
  else { cart.push({ id: productId, qty: 1 }); }
  saveCart(cart);
  showToast('🛒 Added to cart!');
}
function removeFromCart(productId) {
  let cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
  renderCart();
}
function updateQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
  renderCart();
}

// ---- WISHLIST ----
function getWishlist() {
  try { return JSON.parse(localStorage.getItem('slc_wish') || '[]'); } catch { return []; }
}
function toggleWishlist(productId, btn) {
  let wish = getWishlist();
  if (wish.includes(productId)) {
    wish = wish.filter(i => i !== productId);
    if (btn) btn.classList.remove('active');
    showToast('💔 Removed from wishlist');
  } else {
    wish.push(productId);
    if (btn) btn.classList.add('active');
    showToast('❤️ Added to wishlist!');
  }
  localStorage.setItem('slc_wish', JSON.stringify(wish));
}

// ---- TOAST ----
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div'); t.id = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2800);
}

// ---- FORMAT PRICE ----
function fmtPrice(p) {
  return '₹' + p.toLocaleString('en-IN');
}

// ---- STAR RATING ----
function starRating(r) {
  const full = Math.floor(r); const half = r % 1 >= 0.5 ? 1 : 0;
  return '⭐'.repeat(full) + (half ? '✨' : '') + ` (${r})`;
}

// ---- PRODUCT CARD HTML ----
function productCardHTML(p, idx) {
  const wish = getWishlist();
  const off = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  return `
  <div class="product-card" style="animation: fadeUp 0.4s ${idx * 0.05}s ease both; opacity:0">
    <div class="product-img">
      <img src="${p.image}" alt="${p.name}" loading="lazy"/>
      <div class="product-badges">
        ${p.badge === 'new' ? '<span class="badge badge-new">NEW</span>' : ''}
        ${p.badge === 'sale' ? '<span class="badge badge-sale">SALE</span>' : ''}
        ${p.badge === 'hot' ? '<span class="badge badge-hot">🔥 HOT</span>' : ''}
      </div>
      <button class="wishlist-btn ${wish.includes(p.id) ? 'active' : ''}"
        onclick="toggleWishlist(${p.id}, this)">♡</button>
    </div>
    <div class="product-info">
      <div class="product-brand">${p.brand}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-specs">
        <span class="spec-tag">${p.processor}</span>
        <span class="spec-tag">${p.ram}</span>
        <span class="spec-tag">${p.storage}</span>
        <span class="spec-tag">${p.display}</span>
      </div>
      <div class="product-rating">${starRating(p.rating)} <span style="color:var(--text-muted);font-size:0.75rem">(${p.reviews})</span></div>
      <div class="product-price">
        <span class="price-current">${fmtPrice(p.price)}</span>
        <span class="price-original">${fmtPrice(p.originalPrice)}</span>
        <span class="price-off">${off}% OFF</span>
      </div>
      <div class="product-actions">
        <button class="btn-cart" onclick="addToCart(${p.id})">Add to Cart</button>
        <button class="btn-buy" onclick="buyNow(${p.id})">Buy Now</button>
      </div>
    </div>
  </div>`;
}

function buyNow(id) {
  addToCart(id);
  window.location.href = 'checkout.html';
}

// ---- HOME FEATURED GRID ----
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const featured = PRODUCTS.slice(0, 8);
  grid.innerHTML = featured.map((p, i) => productCardHTML(p, i)).join('');
}

// ---- SHOP PAGE ----
let filteredProducts = [...PRODUCTS];

function renderShopPage() {
  applyFilters();
}

function applyFilters() {
  const cats = [...document.querySelectorAll('[name="cat"]:checked')].map(e => e.value);
  const brands = [...document.querySelectorAll('[name="brand"]:checked')].map(e => e.value);
  const priceEl = document.querySelector('[name="price"]:checked');
  const price = priceEl ? priceEl.value : 'all';
  const sort = document.getElementById('sortSelect')?.value || 'default';

  filteredProducts = PRODUCTS.filter(p => {
    if (cats.length && !cats.includes(p.category)) return false;
    if (brands.length && !brands.includes(p.brand)) return false;
    if (price === 'under30' && p.price >= 30000) return false;
    if (price === '30-60' && (p.price < 30000 || p.price > 60000)) return false;
    if (price === '60-100' && (p.price < 60000 || p.price > 100000)) return false;
    if (price === 'above100' && p.price <= 100000) return false;
    return true;
  });

  if (sort === 'price-asc') filteredProducts.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filteredProducts.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filteredProducts.sort((a, b) => b.rating - a.rating);
  else if (sort === 'newest') filteredProducts.sort((a, b) => b.id - a.id);

  const grid = document.getElementById('shopGrid');
  const count = document.getElementById('resultCount');
  if (!grid) return;
  if (count) count.textContent = `Showing ${filteredProducts.length} of ${PRODUCTS.length} products`;

  if (filteredProducts.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--text-muted)">
      <div style="font-size:3rem;margin-bottom:1rem">🔍</div>
      <p>No laptops match your filters. Try adjusting them.</p>
      <button class="btn-primary" onclick="clearFilters()" style="margin-top:1rem">Clear Filters</button>
    </div>`;
    return;
  }
  grid.innerHTML = filteredProducts.map((p, i) => productCardHTML(p, i)).join('');
}

function clearFilters() {
  document.querySelectorAll('[name="cat"],[name="brand"],[name="ram"]').forEach(el => el.checked = false);
  const priceAll = document.querySelector('[name="price"][value="all"]');
  if (priceAll) priceAll.checked = true;
  applyFilters();
}

// ---- CART PAGE ----
function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartSummaryEl = document.getElementById('cartSummary');
  if (!cartItemsEl) return;

  const cart = getCart();
  updateCartCount();

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div style="font-size:4rem;margin-bottom:1rem">🛒</div>
        <p>Your cart is empty! Let's find you a great laptop.</p>
        <a href="products.html" class="btn-primary">Shop Now</a>
      </div>`;
    if (cartSummaryEl) cartSummaryEl.innerHTML = '';
    return;
  }

  const items = cart.map(ci => {
    const p = PRODUCTS.find(x => x.id === ci.id);
    if (!p) return '';
    return `<div class="cart-item">
      <img src="${p.image}" alt="${p.name}"/>
      <div class="cart-item-info">
        <h4>${p.brand} ${p.name}</h4>
        <p>${p.processor} | ${p.ram} | ${p.storage}</p>
        <div class="cart-qty">
          <button onclick="updateQty(${p.id}, -1)">−</button>
          <span>${ci.qty}</span>
          <button onclick="updateQty(${p.id}, 1)">+</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.5rem">
        <div class="cart-item-price">${fmtPrice(p.price * ci.qty)}</div>
        <button class="cart-item-remove" onclick="removeFromCart(${p.id})">🗑</button>
      </div>
    </div>`;
  }).join('');

  cartItemsEl.innerHTML = items;

  // Summary
  const subtotal = cart.reduce((s, ci) => {
    const p = PRODUCTS.find(x => x.id === ci.id);
    return s + (p ? p.price * ci.qty : 0);
  }, 0);
  const shipping = subtotal >= 20000 ? 0 : 499;
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + gst;

  if (cartSummaryEl) {
    cartSummaryEl.innerHTML = `
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>${fmtPrice(subtotal)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:var(--success)">FREE</span>' : fmtPrice(shipping)}</span></div>
      <div class="summary-row"><span>GST (18%)</span><span>${fmtPrice(gst)}</span></div>
      <div class="coupon-row">
        <input type="text" placeholder="Enter coupon code" id="couponInput"/>
        <button onclick="applyCoupon()">Apply</button>
      </div>
      <div class="summary-row total"><span>Total</span><span>${fmtPrice(total)}</span></div>
      <a href="checkout.html" class="btn-primary full-btn" style="margin-top:1.5rem;display:flex">Proceed to Checkout →</a>
      <a href="products.html" class="btn-outline full-btn" style="margin-top:0.7rem;display:flex">Continue Shopping</a>
    `;
  }
}

function applyCoupon() {
  const val = document.getElementById('couponInput')?.value?.trim().toUpperCase();
  if (val === 'SHIVAM10') showToast('🎉 Coupon applied! 10% discount added.');
  else if (val === 'FIRST50') showToast('🎉 Coupon applied! ₹50 off on first order.');
  else showToast('❌ Invalid coupon code.');
}

// ---- CHECKOUT ----
function renderCheckout() {
  const itemsEl = document.getElementById('checkoutItems');
  const totalsEl = document.getElementById('checkoutTotals');
  if (!itemsEl) return;

  const cart = getCart();
  updateCartCount();

  const items = cart.map(ci => {
    const p = PRODUCTS.find(x => x.id === ci.id);
    if (!p) return '';
    return `<div style="display:flex;gap:0.8rem;align-items:center;margin-bottom:0.8rem;padding-bottom:0.8rem;border-bottom:1px solid var(--border)">
      <img src="${p.image}" style="width:56px;height:42px;object-fit:cover;border-radius:6px"/>
      <div style="flex:1">
        <div style="font-size:0.85rem;font-weight:600">${p.brand} ${p.name}</div>
        <div style="font-size:0.75rem;color:var(--text-muted)">Qty: ${ci.qty}</div>
      </div>
      <div style="font-weight:700">${fmtPrice(p.price * ci.qty)}</div>
    </div>`;
  }).join('');

  itemsEl.innerHTML = items || '<p style="color:var(--text-muted)">No items in cart.</p>';

  const subtotal = cart.reduce((s, ci) => {
    const p = PRODUCTS.find(x => x.id === ci.id);
    return s + (p ? p.price * ci.qty : 0);
  }, 0);
  const shipping = subtotal >= 20000 ? 0 : 499;
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + gst;

  if (totalsEl) totalsEl.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>${fmtPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : fmtPrice(shipping)}</span></div>
    <div class="summary-row"><span>GST (18%)</span><span>${fmtPrice(gst)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${fmtPrice(total)}</span></div>
  `;
}

function placeOrder(e) {
  e.preventDefault();
  const modal = document.getElementById('orderModal');
  const num = document.getElementById('orderNum');
  if (num) num.textContent = `Order #SLC${Date.now().toString().slice(-6)}`;
  if (modal) modal.style.display = 'flex';
  localStorage.removeItem('slc_cart');
  updateCartCount();
}

// ---- NEWSLETTER ----
function subscribeNewsletter(e) {
  e.preventDefault();
  const msg = document.getElementById('newsletterMsg');
  if (msg) msg.textContent = '✅ Subscribed successfully! Watch your inbox for deals.';
  e.target.reset();
  setTimeout(() => { if (msg) msg.textContent = ''; }, 4000);
}

// ---- NAV ----
function toggleMenu() {
  document.getElementById('mobileMenu')?.classList.toggle('open');
}

// Scroll effect on navbar
window.addEventListener('scroll', () => {
  document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 30);
});

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderFeatured();
});