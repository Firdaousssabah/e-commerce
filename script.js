const SLIDES = [
  {
    eyebrow: 'RENÉ FURTERER',
    title: 'Natural Care<br />for <em>Stronger Hair</em>',
    subtitle: 'The power of plants. The science of hair care.',
  },
  {
    eyebrow: 'FORTICEA · GUARANA',
    title: 'Energize Roots<br />with <em>Botanical Power</em>',
    subtitle: 'Biospheres of essential oils for resilient, fuller-looking hair.',
  },
  {
    eyebrow: 'TRIPHASIC · PARIS',
    title: 'Pure Rituals<br />for <em>Lasting Vitality</em>',
    subtitle: 'Clinically proven plant extracts to preserve hair density.',
  },
];

const PRODUCTS = [
  {
    id: 'forticea-shampoo',
    image: 'assets/1.jpg',
    name: 'Forticea Fortifying Shampoo',
    subtitle: 'With Guarana extract & essential oil biospheres',
    category: 'Shampoos',
    hairType: 'Hair Loss',
    price: 34,
    color: '#0f3d21',
  },
  {
    id: 'triphasic-serum',
    image: 'assets/2.jpg',
    name: 'Triphasic Progressive',
    subtitle: 'Concentrated botanical scalp treatment',
    category: 'Treatments',
    hairType: 'Hair Loss',
    price: 78,
    color: '#17482a',
  },
  {
    id: 'karite-hydra',
    image: 'assets/3.jpg',
    name: 'Karité Hydra Mask',
    subtitle: 'Deep shea butter hydration for dry strands',
    category: 'Masks & Care',
    hairType: 'Dry Hair',
    price: 46,
    color: '#254a28',
  },
  {
    id: 'okara-conditioner',
    image: 'assets/4.jpg',
    name: 'Okara Color Conditioner',
    subtitle: 'Witch hazel & okara protein radiance care',
    category: 'Conditioners',
    hairType: 'Color-Treated Hair',
    price: 32,
    color: '#1b3e2b',
  },
  {
    id: 'curbicia-shampoo',
    image: 'assets/5.jpg',
    name: 'Curbicia Purifying Shampoo',
    subtitle: 'Hydrolyzed squash seed extract for balanced scalp',
    category: 'Shampoos',
    hairType: 'Oily Hair',
    price: 30,
    color: '#14442c',
  },
  {
    id: 'astera-fresh',
    image: 'assets/6.jpg',
    name: 'Astera Fresh Soothing Serum',
    subtitle: 'Asteraceae & cooling mint for sensitive scalps',
    category: 'Treatments',
    hairType: 'Sensitive Scalp',
    price: 38,
    color: '#123a2c',
  },
  {
    id: 'style-mist',
    image: 'assets/7.jpg',
    name: 'Vegetal Texture Spray',
    subtitle: 'Jojoba-infused natural volume & flexible hold',
    category: 'Styling',
    hairType: 'Dry Hair',
    price: 29,
    color: '#1e3c23',
  },
  {
    id: 'absolue-keratine',
    image: 'assets/8.jpg',
    name: 'Absolue Kératine Mask',
    subtitle: 'Plant-based keratin repair for damaged hair',
    category: 'Masks & Care',
    hairType: 'Dry Hair',
    price: 52,
    color: '#203b21',
  },
];

let currentSlide = 0;
let activeFilter = 'All';
let searchQuery = '';
const wishlist = new Set(JSON.parse(localStorage.getItem('rf_wishlist') || '[]'));
const cart = new Map(JSON.parse(localStorage.getItem('rf_cart') || '[]'));
let currentUser = JSON.parse(localStorage.getItem('rf_user') || 'null');

function saveState() {
  localStorage.setItem('rf_wishlist', JSON.stringify([...wishlist]));
  localStorage.setItem('rf_cart', JSON.stringify([...cart.entries()]));
}

// Elements
const shopMenuBtn = document.getElementById('shopMenuBtn');
const shopDropdown = document.getElementById('shopDropdown');
const shopMenuWrapper = document.getElementById('shopMenuWrapper');
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const filterPills = document.getElementById('filterPills');
const wishCountEl = document.getElementById('wishCount');
const cartCountEl = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const cartItemsEl = document.getElementById('cartItems');
const cartSubtotalEl = document.getElementById('cartSubtotal');

// Dropdown behavior (open on click or hover)
function setDropdown(open) {
  shopDropdown.classList.toggle('is-visible', open);
  shopMenuBtn.classList.toggle('is-open', open);
  shopMenuBtn.setAttribute('aria-expanded', String(open));
}

shopMenuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = shopDropdown.classList.contains('is-visible');
  setDropdown(!isOpen);
});

shopMenuWrapper.addEventListener('mouseenter', () => setDropdown(true));
shopMenuWrapper.addEventListener('mouseleave', () => setDropdown(false));

document.addEventListener('click', (e) => {
  if (!shopMenuWrapper.contains(e.target)) {
    setDropdown(false);
  }
});

// Hero Slider
function updateSlide(index) {
  currentSlide = (index + SLIDES.length) % SLIDES.length;
  const slide = SLIDES[currentSlide];
  document.getElementById('heroEyebrow').textContent = slide.eyebrow;
  document.getElementById('heroTitle').innerHTML = slide.title;
  document.getElementById('heroSubtitle').textContent = slide.subtitle;

  document.querySelectorAll('.hero__num').forEach((btn, idx) => {
    btn.classList.toggle('is-active', idx === currentSlide);
  });
}

document.querySelectorAll('.hero__num').forEach((btn) => {
  btn.addEventListener('click', () => updateSlide(Number(btn.dataset.slide)));
});
document.getElementById('prevSlideBtn').addEventListener('click', () => updateSlide(currentSlide - 1));
document.getElementById('nextSlideBtn').addEventListener('click', () => updateSlide(currentSlide + 1));

// Scroll Reveal Observer & 3D Tilt Setup
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

function attachCardInteractions() {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach((card, idx) => {
    card.style.setProperty('--reveal-delay', `${(idx % 4) * 80}ms`);
    revealObserver.observe(card);

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-y * 12).toFixed(2);
      const rotateY = (x * 12).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    });
  });
}

// Render Products
function renderProducts() {
  const filtered = PRODUCTS.filter((p) => {
    const matchesFilter =
      activeFilter === 'All' || p.category === activeFilter || p.hairType === activeFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML =
      '<p style="color: var(--text-muted); grid-column: 1 / -1;">No botanical products match your selection.</p>';
    return;
  }

  productGrid.innerHTML = filtered
    .map((p) => {
      const wished = wishlist.has(p.id);
      return `
      <article class="product-card">
        <div class="product-card__top">
          <span class="product-card__tag">${p.category}</span>
          <button class="product-card__wish ${wished ? 'is-wished' : ''}" data-wish="${p.id}" aria-label="Toggle wishlist">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6">
              <path d="M12 20.5s-7.5-4.7-9.2-9C1.5 8.1 3.7 4.5 7.3 4.5c2 0 3.6 1 4.7 2.5 1.1-1.5 2.7-2.5 4.7-2.5 3.6 0 5.8 3.6 4.5 7-1.7 4.3-9.2 9-9.2 9z" />
            </svg>
          </button>
        </div>




        <div class="product-card__visual">
  <img
    src="${p.image}"
    alt="${p.name}"
    class="bottle-svg"
    loading="lazy"
  />
</div>




        <h3 class="product-card__name">${p.name}</h3>
        <p class="product-card__sub">${p.subtitle}</p>
        <div class="product-card__footer">
          <span class="product-card__price">$${p.price}.00</span>
          <button class="add-btn" data-add="${p.id}">Add to Bag</button>
        </div>
      </article>
    `;
    })
    .join('');

  attachCardInteractions();
}

// Filters & Search
filterPills.addEventListener('click', (e) => {
  const pill = e.target.closest('.filter-pill');
  if (!pill) return;
  activeFilter = pill.dataset.filter;
  document.querySelectorAll('.filter-pill').forEach((el) => el.classList.remove('is-active'));
  pill.classList.add('is-active');
  updateWishlistUI();
updateCartUI();
updateAccountUI();
renderProducts();
});

document.querySelectorAll('.mega-dropdown__link').forEach((link) => {
  link.addEventListener('click', () => {
    activeFilter = link.dataset.filter;
    document.querySelectorAll('.filter-pill').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.filter === activeFilter);
    });
    setDropdown(false);
    updateWishlistUI();
updateCartUI();
updateAccountUI();
renderProducts();
  });
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  updateWishlistUI();
updateCartUI();
updateAccountUI();
renderProducts();
});

const wishlistDrawer = document.getElementById('wishlistDrawer');
const wishlistItemsEl = document.getElementById('wishlistItems');
const accountModal = document.getElementById('accountModal');
const accountBtn = document.getElementById('accountBtn');
const accountForm = document.getElementById('accountForm');
const accountProfile = document.getElementById('accountProfile');
const accountTabs = document.getElementById('accountTabs');
const accNameField = document.getElementById('accNameField');
const accNameInput = document.getElementById('accName');
const accountSubmitBtn = document.getElementById('accountSubmitBtn');
const accountError = document.getElementById('accountError');

let authMode = 'signin';
const usersDB = JSON.parse(localStorage.getItem('rf_users') || '[]');
const ordersDB = JSON.parse(localStorage.getItem('rf_orders') || '[]');

// Wishlist & Cart Actions
productGrid.addEventListener('click', (e) => {
  const wishBtn = e.target.closest('[data-wish]');
  if (wishBtn) {
    const id = wishBtn.dataset.wish;
    if (wishlist.has(id)) wishlist.delete(id);
    else wishlist.add(id);
    saveState();
    updateWishlistUI();
    updateWishlistUI();
updateCartUI();
updateAccountUI();
renderProducts();
    return;
  }

  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    const id = addBtn.dataset.add;
    cart.set(id, (cart.get(id) || 0) + 1);
    saveState();
    updateCartUI();

    addBtn.classList.add('is-added');
    addBtn.textContent = 'Added ✓';
    setTimeout(() => {
      addBtn.classList.remove('is-added');
      addBtn.textContent = 'Add to Bag';
    }, 900);

    openCart();
  }
});

function updateWishlistUI() {
  wishCountEl.textContent = String(wishlist.size);
  const accWishStat = document.getElementById('accWishStat');
  if (accWishStat) accWishStat.textContent = String(wishlist.size);

  if (wishlist.size === 0) {
    wishlistItemsEl.innerHTML =
      '<p style="color: var(--text-muted); font-size: 13.5px;">No saved rituals yet. Tap the heart icon on any product.</p>';
    return;
  }

  const rows = [];
  wishlist.forEach((id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    rows.push(`
      <div class="cart-item">
        <div>
          <div class="cart-item__title">${p.name}</div>
          <div class="cart-item__price">$${p.price}.00</div>
        </div>
        <div class="wish-actions">
          <button class="add-btn" data-wish-add="${p.id}" style="padding: 5px 10px; font-size: 11px;">Add</button>
          <button data-wish-remove="${p.id}" aria-label="Remove from wishlist" style="color: var(--text-muted); font-size: 14px;">✕</button>
        </div>
      </div>
    `);
  });
  wishlistItemsEl.innerHTML = rows.join('');
}

wishlistItemsEl.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-wish-add]');
  const removeBtn = e.target.closest('[data-wish-remove]');
  if (addBtn) {
    const id = addBtn.dataset.wishAdd;
    cart.set(id, (cart.get(id) || 0) + 1);
    saveState();
    updateCartUI();
    openCart();
  } else if (removeBtn) {
    wishlist.delete(removeBtn.dataset.wishRemove);
    saveState();
    updateWishlistUI();
    updateWishlistUI();
updateCartUI();
updateAccountUI();
renderProducts();
  }
});

document.getElementById('moveAllToBagBtn').addEventListener('click', () => {
  if (wishlist.size === 0) return;
  wishlist.forEach((id) => {
    cart.set(id, (cart.get(id) || 0) + 1);
  });
  saveState();
  updateCartUI();
  openCart();
});

function updateCartUI() {
  let totalQty = 0;
  let subtotal = 0;
  const rows = [];

  cart.forEach((qty, id) => {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    totalQty += qty;
    subtotal += product.price * qty;
    rows.push(`
      <div class="cart-item">
        <div>
          <div class="cart-item__title">${product.name}</div>
          <div class="cart-item__price">$${product.price}.00</div>
        </div>
        <div class="cart-item__qty">
          <button data-qty-dec="${id}" aria-label="Decrease">−</button>
          <span>${qty}</span>
          <button data-qty-inc="${id}" aria-label="Increase">+</button>
        </div>
      </div>
    `);
  });

  cartCountEl.textContent = String(totalQty);
  const accBagStat = document.getElementById('accBagStat');
  if (accBagStat) accBagStat.textContent = String(totalQty);

  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  cartItemsEl.innerHTML = rows.length
    ? rows.join('')
    : '<p style="color: var(--text-muted); font-size: 13.5px;">Your bag is currently empty.</p>';

  const shippingText = document.getElementById('shippingText');
  const shippingFill = document.getElementById('shippingFill');
  if (shippingText && shippingFill) {
    const remaining = Math.max(0, 50 - subtotal);
    const pct = Math.min(100, (subtotal / 50) * 100);
    shippingFill.style.width = `${pct}%`;
    shippingText.textContent =
      remaining === 0
        ? 'You unlocked complimentary delivery!'
        : `Add $${remaining.toFixed(2)} more for complimentary delivery`;
  }
}

cartItemsEl.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-qty-inc]');
  const dec = e.target.closest('[data-qty-dec]');
  if (inc) {
    const id = inc.dataset.qtyInc;
    cart.set(id, (cart.get(id) || 0) + 1);
    saveState();
    updateCartUI();
  } else if (dec) {
    const id = dec.dataset.qtyDec;
    const next = (cart.get(id) || 1) - 1;
    if (next <= 0) cart.delete(id);
    else cart.set(id, next);
    saveState();
    updateCartUI();
  }
});

function closeAllPanels() {
  cartDrawer.classList.remove('is-open');
  wishlistDrawer.classList.remove('is-open');
  accountModal.classList.remove('is-open');
  drawerBackdrop.classList.remove('is-open');
}

function openCart() {
  closeAllPanels();
  cartDrawer.classList.add('is-open');
  drawerBackdrop.classList.add('is-open');
}

function openWishlist() {
  closeAllPanels();
  updateWishlistUI();
  wishlistDrawer.classList.add('is-open');
  drawerBackdrop.classList.add('is-open');
}

function openAccount() {
  closeAllPanels();
  updateAccountUI();
  accountModal.classList.add('is-open');
  drawerBackdrop.classList.add('is-open');
}

function setAuthMode(mode) {
  authMode = mode;
  accountError.textContent = '';
  document.querySelectorAll('.account-tab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.authTab === mode);
  });
  const isSignup = mode === 'signup';
  accNameField.hidden = !isSignup;
  accNameInput.required = isSignup;
  accountSubmitBtn.textContent = isSignup ? 'Create Account' : 'Sign In';
  document.getElementById('accountTitle').textContent = isSignup ? 'Join the Maison' : 'Welcome Back';
}

accountTabs.addEventListener('click', (e) => {
  const tab = e.target.closest('[data-auth-tab]');
  if (tab) setAuthMode(tab.dataset.authTab);
});

function updateAccountUI() {
  const titleEl = document.getElementById('accountTitle');
  if (currentUser) {
    titleEl.textContent = 'Your Account';
    accountTabs.hidden = true;
    accountForm.hidden = true;
    accountProfile.hidden = false;
    document.getElementById('accDisplayName').textContent = currentUser.name;
    document.getElementById('accDisplayEmail').textContent = currentUser.email;
    document.getElementById('accAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById('accWishStat').textContent = String(wishlist.size);
    document.getElementById('accBagStat').textContent = cartCountEl.textContent;

    const userOrders = ordersDB.filter((o) => o.email === currentUser.email);
    document.getElementById('accOrdersStat').textContent = String(userOrders.length);
    const ordersEl = document.getElementById('accountOrders');
    ordersEl.innerHTML = userOrders.length
      ? userOrders
          .map(
            (o) =>
              `<div class="account-order-row"><span>Order #${o.id} · ${o.items} items</span><strong style="color: var(--gold-light);">$${o.total.toFixed(2)}</strong></div>`
          )
          .join('')
      : '<p style="font-size: 12px; color: var(--text-muted); text-align: center;">No orders placed yet.</p>';

    accountBtn.classList.add('is-active');
  } else {
    accountTabs.hidden = false;
    accountForm.hidden = false;
    accountProfile.hidden = true;
    accountBtn.classList.remove('is-active');
    setAuthMode(authMode);
  }
}

accountForm.addEventListener('submit', (e) => {
  e.preventDefault();
  accountError.textContent = '';
  const name = accNameInput.value.trim();
  const email = document.getElementById('accEmail').value.trim().toLowerCase();
  const pass = document.getElementById('accPass').value;

  if (authMode === 'signup') {
    if (usersDB.some((u) => u.email === email)) {
      accountError.textContent = 'An account with this email already exists. Please Sign In.';
      return;
    }
    const newUser = { name: name || email.split('@')[0], email, pass };
    usersDB.push(newUser);
    localStorage.setItem('rf_users', JSON.stringify(usersDB));
    currentUser = { name: newUser.name, email: newUser.email };
  } else {
    const existing = usersDB.find((u) => u.email === email);
    if (existing) {
      if (existing.pass !== pass) {
        accountError.textContent = 'Incorrect password. Please try again.';
        return;
      }
      currentUser = { name: existing.name, email: existing.email };
    } else {
      // Auto-register quick demo sign-in if email is new
      const fallbackName = email.split('@')[0];
      const newUser = { name: fallbackName, email, pass };
      usersDB.push(newUser);
      localStorage.setItem('rf_users', JSON.stringify(usersDB));
      currentUser = { name: fallbackName, email };
    }
  }

  localStorage.setItem('rf_user', JSON.stringify(currentUser));
  accountForm.reset();
  updateAccountUI();
});

document.getElementById('signOutBtn').addEventListener('click', () => {
  currentUser = null;
  localStorage.removeItem('rf_user');
  accountForm.reset();
  setAuthMode('signin');
  updateAccountUI();
});

document.getElementById('cartOpenBtn').addEventListener('click', openCart);
document.getElementById('cartCloseBtn').addEventListener('click', closeAllPanels);
document.getElementById('wishlistBtn').addEventListener('click', openWishlist);
document.getElementById('wishlistCloseBtn').addEventListener('click', closeAllPanels);
accountBtn.addEventListener('click', openAccount);
document.getElementById('accountCloseBtn').addEventListener('click', closeAllPanels);
drawerBackdrop.addEventListener('click', closeAllPanels);

document.getElementById('checkoutBtn').addEventListener('click', () => {
  const feedback = document.getElementById('checkoutFeedback');
  if (cart.size === 0) {
    feedback.textContent = 'Your bag is empty.';
    return;
  }
  let itemCount = 0;
  let total = 0;
  cart.forEach((qty, id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (p) {
      itemCount += qty;
      total += p.price * qty;
    }
  });
  if (currentUser) {
    ordersDB.unshift({
      id: Math.floor(1000 + Math.random() * 9000),
      email: currentUser.email,
      items: itemCount,
      total,
    });
    localStorage.setItem('rf_orders', JSON.stringify(ordersDB));
  }
  feedback.textContent = 'Order confirmed! Thank you for choosing René Furterer Paris.';
  cart.clear();
  saveState();
  updateCartUI();
  updateAccountUI();
  setTimeout(() => {
    feedback.textContent = '';
    closeAllPanels();
  }, 1800);
});

document.getElementById('langToggle').addEventListener('click', () => {
  const label = document.getElementById('langLabel');
  label.textContent = label.textContent === 'EN' ? 'FR' : 'EN';
});

// Put your Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxxx') to receive real emails in your inbox
const FORMSPREE_ENDPOINT = '';

const subscribeForm = document.getElementById('subscribeForm');
if (subscribeForm) {
  subscribeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('subscribeEmail');
    const note = document.getElementById('subscribeNote');
    const btn = subscribeForm.querySelector('.subscribe-btn');
    const email = emailInput.value.trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      note.textContent = 'Please enter a valid email address.';
      note.style.color = '#f08a7e';
      return;
    }

    const subscribers = JSON.parse(localStorage.getItem('rf_subscribers') || '[]');
    if (subscribers.includes(email)) {
      note.textContent = 'You are already subscribed to our botanical world.';
      note.style.color = 'var(--gold-main)';
      return;
    }

    const originalBtnHTML = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'SENDING...';

    try {
      if (FORMSPREE_ENDPOINT) {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email }),
        });
        if (!res.ok) throw new Error('Request failed');
      }

      subscribers.push(email);
      localStorage.setItem('rf_subscribers', JSON.stringify(subscribers));
      note.textContent = 'Thank you for joining our botanical world.';
      note.style.color = 'var(--gold-light)';
      emailInput.value = '';
    } catch {
      note.textContent = 'Something went wrong. Please try again.';
      note.style.color = '#f08a7e';
    } finally {
      btn.disabled = false;
      btn.innerHTML = originalBtnHTML;
    }
  });
}

updateWishlistUI();
updateCartUI();
updateAccountUI();
renderProducts();