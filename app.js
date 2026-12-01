const menus = {
  'Chick-fil-A': [
    { name: 'Chick-fil-A Sandwich', category: 'entree', price: 4.99, img: "pictures/CFL/CFSC.jpg", desc: "Sandvich" },
    { name: 'Spicy Chicken Sandwich', category: 'entree', price: 5.49, img: "pictures/CFL/CFS.png", desc: "Spicy Sandvich" },
    { name: 'Waffle Fries', category: 'entree', price: 2.49, img: "pictures/CFL/CFWF.jpg", desc: "Waffle Sandvich"},
    { name: 'Lemonade', category: 'drinks', price: 2.19, img: "pictures/CFL/CFL.jpg", desc: "Lemonade" },
    { name: 'Chick-fil-A Sandwich Meal', category: 'entree', price: 8.49, img: 'pictures/CFL/CFCM.jpg', desc: "Chick-fil-A Sandwich Meal" },
    { name: 'Spicy Chicken Sandwich Meal', category: 'entree', price: 8.99, img: 'pictures/CFL/meal.jpeg', desc: "Spicy Chicken Sandwich Meal" },
  ],
  'Fiesta Grill': [
    { name: 'Tacos (3)', category: 'entree', price: 6.99, img: 'pictures/FG/MT.jpg', desc: '' },
    { name: 'Burrito', category: 'entree', price: 7.49, img: 'pictures/FG/MB.jpeg', desc: '' },
    { name: 'Chips & Queso', category: 'entree', price: 3.99, img: 'pictures/FG/MCD.jpg', desc: '' },
    { name: 'Horchata', category: 'drinks', price: 2.50, img: 'pictures/FG/MH.jpg', desc: '' },
    { name: 'Burrito Meal', category: 'entree', price: 10.49, img: 'pictures/FG/MBM.jpg', desc: '' },
    { name: 'Taco Meal', category: 'entree', price: 9.99, img: 'pictures/FG/MTM.jpg', desc: '' },
  ],
  'Bistro\'s 1877': [
    { name: 'Fried Catfish Plate', category: 'entree', price: 11.99, img: 'pictures/Bistro/CFP.jpg', desc: '' },
    { name: 'Chicken Alfredo', category: 'entree', price: 10.99, img: 'pictures/Bistro/CH.jpg', desc: '' },
    { name: 'Mac & Cheese', category: 'entree', price: 3.50, img: 'pictures/Bistro/MC.jpg', desc: '' },
    { name: 'Iced Tea', category: 'drinks', price: 1.99, img: 'pictures/Bistro/IT.jpg', desc: '' },
    { name: 'Catfish Meal (Plate + Drink)', category: 'entree', price: 13.49, img: 'pictures/Bistro/FCM.jpg', desc: '' },
  ],
  'China Kitchen': [
    { name: 'General Tso\'s Chicken Combo Plate', category: 'entree', price: 14.99, img: 'pictures/CK/GeneralTso\'sChicken_Combo_Plate14.99.jpeg', desc: '' },
    { name: 'Orange Chicken', category: 'entree', price: 15.99, img: 'pictures/CK/orange_chicken15.99.jpg', desc: '' },
    { name: 'Kung Pao 3 Delight', category: 'entree', price: 18.25, img: 'pictures/CK/kungpao3delight18.25.webp', desc: '' },
    { name: 'Beef Lo Mein', category: 'entree', price: 10.99, img: 'pictures/CK/beef_lo_mein.webp', desc: '' },
    { name: 'Shrimp Fried Rice', category: 'entree', price: 8.35, img: 'pictures/CK/shrimpfriedrice8.35.jpg', desc: '' },
    { name: 'Chicken Egg Foo Young', category: 'entree', price: 11.99, img: 'pictures/CK/chickenegg-foo-yung-11.99.jpg', desc: '' },
    { name: 'Pork & Broccoli', category: 'entree', price: 8.75, img: 'pictures/CK/porkbroc8.75.jpg', desc: '' },
    { name: 'Four Honey Wings', category: 'entree', price: 9.99, img: 'pictures/CK/FourHoneyWings999.jpg', desc: '' },
    { name: 'Dumplings', category: 'entree', price: 9.25, img: 'pictures/CK/dumplings9.25.jpg', desc: '' },
    { name: 'Vegetable Egg Roll', category: 'entree', price: 3.00, img: 'pictures/CK/vegetable_egg_roll3.jpg', desc: '' },
    { name: 'Shrimp Yat Gaw Mein', category: 'entree', price: 5.95, img: 'pictures/CK/shrimp_yat_gaw_mein5.95.jpg', desc: '' },
    { name: 'Fountain Drink', category: 'drinks', price: 2.99, img: 'pictures/CK/fountaindrinkbottle2.99.jpg', desc: '' },
  ],
  'Dr. Juice Cleanse': [
    { name: 'Mississippi Philly', category: 'entree', price: 16.99, img: 'pictures/DJC/mississippi_philly16.99.webp', desc: '' },
    { name: 'Chef\'s Signature Vegan Burger', category: 'entree', price: 21.99, img: 'pictures/DJC/chef_signature_vegan_burger_21.99.webp', desc: '' },
    { name: 'Plant Based Burger', category: 'entree', price: 13.99, img: 'pictures/DJC/Plant based burger13.99.webp', desc: '' },
    { name: 'Smokin\' Kale Salad', category: 'entree', price: 17.00, img: 'pictures/DJC/smokin_kale_salad17.webp', desc: '' },
    { name: 'Fires', category: 'entree', price: 3.99, img: 'pictures/DJC/Fires399.webp', desc: '' },
    { name: 'Yogurt', category: 'drinks', price: 0.75, img: 'pictures/DJC/Yogurt75.webp', desc: '' },
    { name: 'Kosmic Shots', category: 'drinks', price: 2.74, img: 'pictures/DJC/kosmic_shots2.74.webp', desc: '' },
    { name: 'Herbal Fruitox Cleanser II', category: 'drinks', price: 60.00, img: 'pictures/DJC/Dr-Juice-Cleanse-Herbal-Fruitox-Cleanser-II60.webp', desc: '' },
    { name: 'Nite Nite Parasite Remover III', category: 'drinks', price: 60.00, img: 'pictures/DJC/Dr-Juice-Cleanse-Nite-Nite-Parasite-Remover-III60.jpg', desc: '' },
    { name: 'Herbal Fruitox Cleanser Kit', category: 'entree', price: 145.00, img: 'pictures/DJC/Dr-Juice-Cleanse-Herbal-Fruitox-Cleanser-Kit.145.webp', desc: '' },
    { name: 'Herbal Soaps', category: 'entree', price: 17.00, img: 'pictures/DJC/herbal_soaps17.webp', desc: '' },
    { name: 'Avoid Fibroid', category: 'entree', price: 99.00, img: 'pictures/DJC/avoid_fibroid99.jpg', desc: '' },
  ],
};

let cart = [];

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('tigerbites_current_user') || 'null');
}

function loadCart() {
  const savedCart = localStorage.getItem('tigerbites_cart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
  updateCartCount();
}

function saveCart() {
  localStorage.setItem('tigerbites_cart', JSON.stringify(cart));
}

function updateCartCount() {
  const el = document.querySelector('.cart-count');
  if (el) el.textContent = cart.length;
}

function addToCart(name, price) {
  cart.push({ name, price });
  saveCart();
  updateCartCount();
  renderCart();
  showToast(`${name} added to cart!`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    totalEl.textContent = '$0.00';
    return;
  }

  let total = 0;
  container.innerHTML = cart.map((item, i) => {
    total += item.price;
    return `
      <div class="cart-item">
        <span class="cart-item-name">${item.name}</span>
        <span>
          <span class="cart-item-price">$${item.price.toFixed(2)}</span>
          <button class="cart-item-remove" onclick="removeFromCart(${i})">✕</button>
        </span>
      </div>`;
  }).join('');

  totalEl.textContent = `$${total.toFixed(2)}`;
}

function toggleCart() {
  const sidebar = document.getElementById('cart-sidebar');
  sidebar.classList.toggle('hidden');
  if (!sidebar.classList.contains('hidden')) {
    renderCart();
  }
}

function checkout() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }

  const currentUser = getCurrentUser();
  if (!currentUser) {
    alert('Please log in to checkout.');
    window.location.href = 'login.html';
    return;
  }

  window.location.href = 'checkout.html';
}

const cartIconElement = document.querySelector('.cart-icon');
if (cartIconElement) {
  cartIconElement.addEventListener('click', function(e) {
    e.preventDefault();
    toggleCart();
  });
}

let currentCategory = 'all';
let currentRestaurant = '';

function openMenu(restaurantName) {
  if (!menus[restaurantName]) return;

  const cards = document.querySelectorAll('.restaurant-card');
  for (const card of cards) {
    const nameEl = card.querySelector('h3');
    if (nameEl && nameEl.textContent === restaurantName) {
      const statusEl = card.querySelector('.restaurant-status');
      if (statusEl && statusEl.classList.contains('closed')) {
        showToast("This restaurant is closed. You can't order right now.");
        return;
      }
      break;
    }
  }

  currentRestaurant = restaurantName;
  currentCategory = 'all';
  selectedRating = 0;
  document.getElementById('modal-restaurant-name').textContent = restaurantName;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.cat-btn').classList.add('active');
  document.getElementById('reviews-section').classList.add('hidden');
  document.getElementById('menu-grid').classList.remove('hidden');
  renderMenu();
  document.getElementById('menu-modal').classList.remove('hidden');
  document.getElementById('modal-backdrop').classList.remove('hidden');
}

function closeMenu() {
  document.getElementById('menu-modal').classList.add('hidden');
  document.getElementById('modal-backdrop').classList.add('hidden');
}

function filterCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('reviews-section').classList.add('hidden');
  document.getElementById('menu-grid').classList.remove('hidden');
  renderMenu();
}

function renderMenu() {
  const items = menus[currentRestaurant] || [];
  const filtered = currentCategory === 'all' ? items : items.filter(i => i.category === currentCategory);
  const grid = document.getElementById('menu-grid');

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="menu-empty">No items in this category.</p>';
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const index = items.indexOf(item);
    return `
    <div class="menu-item-card">
      <img src="${item.img}" alt="${item.name}">
      <div class="menu-item-body">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <div class="menu-item-footer">
          <span class="menu-price">$${item.price.toFixed(2)}</span>
          <button class="add-to-cart-btn" onclick="addMenuItem(${index})">+ Add</button>
        </div>
      </div>
    </div>
  `;
  }).join('');
}

function addMenuItem(index) {
  const item = menus[currentRestaurant][index];
  addToCart(item.name, item.price);
}

function quickAdd(name, price) {
  addToCart(name, price);
}

function searchRestaurants() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();
  if (!query) return;
  const section = document.getElementById('restaurants');
  section.scrollIntoView({ behavior: 'smooth' });

  const cards = document.querySelectorAll('.restaurant-card');
  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    card.classList.toggle('dimmed', !text.includes(query));
  });
}

document.getElementById('search-input')?.addEventListener('input', function() {
  if (!this.value) {
    document.querySelectorAll('.restaurant-card').forEach(c => c.classList.remove('dimmed'));
  }
});

const seededReviews = {
  'Chick-fil-A': [
    { author: 'Marcus J.', rating: 5, text: 'Best spot on campus. The spicy deluxe is unmatched!', date: '2026-04-15' },
    { author: 'Aaliyah R.', rating: 5, text: 'Waffle fries are always hot and fresh. 10/10 every time.', date: '2026-04-10' },
    { author: 'Devon T.', rating: 4, text: 'Great food. Line can get long around noon but it moves fast.', date: '2026-04-02' },
  ],
  'Fiesta Grill': [
    { author: 'Kayla M.', rating: 5, text: 'The burrito is MASSIVE. Totally worth every dollar.', date: '2026-04-18' },
    { author: 'Trey B.', rating: 4, text: 'Tacos hit different on Taco Tuesday. Quick service too.', date: '2026-04-11' },
    { author: 'Janae W.', rating: 5, text: 'Chips and queso are so good. My go-to between classes!', date: '2026-04-06' },
  ],
  "Bistro's 1877": [
    { author: 'Simone A.', rating: 5, text: 'Fried catfish is incredible. Tastes like home cooking.', date: '2026-04-14' },
    { author: 'Chris D.', rating: 4, text: 'Chicken alfredo is creamy and filling. Good portion size.', date: '2026-04-09' },
    { author: 'Brianna L.', rating: 3, text: 'Food is good but sometimes takes a while. Worth the wait.', date: '2026-03-28' },
  ],
  'China Kitchen': [
    { author: 'Jordan P.', rating: 5, text: "General Tso's is fire. Best Chinese food I've had on any campus.", date: '2026-04-17' },
    { author: 'Taylor S.', rating: 5, text: 'Kung Pao 3 Delight is worth every cent. Huge portions!', date: '2026-04-12' },
    { author: 'Maya N.', rating: 4, text: 'Shrimp fried rice is always on point. Quick pick-up too.', date: '2026-04-03' },
  ],
  'Dr. Juice Cleanse': [
    { author: 'Destiny F.', rating: 5, text: 'Mississippi Philly slaps. Never expected a vegan spot to be this good!', date: '2026-04-16' },
    { author: 'Elijah C.', rating: 4, text: 'Smokin Kale Salad is actually delicious. Great healthy option.', date: '2026-04-08' },
    { author: 'Naomi G.', rating: 5, text: 'Plant based burger tastes just like the real thing. Highly recommend!', date: '2026-04-01' },
  ],
};

let selectedRating = 0;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showReviews(btn) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('menu-grid').classList.add('hidden');
  document.getElementById('reviews-section').classList.remove('hidden');
  selectedRating = 0;
  renderReviews();
}

function renderReviews() {
  const key = `tigerbites_reviews_${currentRestaurant}`;
  const stored = JSON.parse(localStorage.getItem(key) || '[]');
  const seeded = seededReviews[currentRestaurant] || [];
  const all = [...seeded, ...stored];

  const listEl = document.getElementById('reviews-list');
  listEl.innerHTML = all.length === 0
    ? '<p class="no-reviews">No reviews yet. Be the first!</p>'
    : all.map(r => `
        <div class="review-card">
          <div class="review-card-header">
            <span class="review-author">${escapeHtml(r.author)}</span>
            <span class="review-date">${escapeHtml(r.date)}</span>
          </div>
          <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
          <p class="review-text">${escapeHtml(r.text)}</p>
        </div>
      `).join('');

  const formWrap = document.getElementById('review-form-wrap');
  const currentUser = getCurrentUser();

  if (currentUser) {
    formWrap.innerHTML = `
      <div class="review-form">
        <h4>Leave a Review</h4>
        <div class="star-select" id="star-select">
          <span class="star-opt" onclick="selectStar(1)">&#9734;</span>
          <span class="star-opt" onclick="selectStar(2)">&#9734;</span>
          <span class="star-opt" onclick="selectStar(3)">&#9734;</span>
          <span class="star-opt" onclick="selectStar(4)">&#9734;</span>
          <span class="star-opt" onclick="selectStar(5)">&#9734;</span>
        </div>
        <textarea id="review-text-input" class="review-textarea" placeholder="Share your experience..." rows="3"></textarea>
        <button class="add-to-cart-btn" onclick="submitReview()">Submit Review</button>
      </div>
    `;
  } else {
    formWrap.innerHTML = '<p class="no-reviews">Log in to leave a review.</p>';
  }
}

function selectStar(n) {
  selectedRating = n;
  document.querySelectorAll('.star-opt').forEach((s, i) => {
    s.innerHTML = i < n ? '&#9733;' : '&#9734;';
    s.classList.toggle('selected', i < n);
  });
}

function submitReview() {
  if (!selectedRating) { showToast('Please select a star rating.'); return; }
  const textInput = document.getElementById('review-text-input');
  const text = textInput.value.trim();
  if (!text) { showToast('Please write a review.'); return; }

  const currentUser = getCurrentUser();
  const key = `tigerbites_reviews_${currentRestaurant}`;
  const stored = JSON.parse(localStorage.getItem(key) || '[]');

  stored.push({
    author: currentUser.name || currentUser.jnumber,
    rating: selectedRating,
    text,
    date: new Date().toISOString().split('T')[0],
  });

  localStorage.setItem(key, JSON.stringify(stored));
  selectedRating = 0;
  showToast('Review submitted!');
  renderReviews();
}

function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function updateNavForUser() {
  const currentUser = getCurrentUser();
  const signupBtn = document.getElementById('signup-btn');
  const loginBtn = document.getElementById('login-btn');
  const profileBtn = document.getElementById('profile-btn');

  const loggedIn = !!(currentUser && currentUser.name);

  if (signupBtn) signupBtn.classList.toggle('hidden', loggedIn);
  if (loginBtn) loginBtn.classList.toggle('hidden', loggedIn);
  if (profileBtn) {
    if (loggedIn) profileBtn.textContent = currentUser.name;
    profileBtn.classList.toggle('hidden', !loggedIn);
  }
}

document.addEventListener('DOMContentLoaded', function() {
  loadCart();
  updateNavForUser();
});
