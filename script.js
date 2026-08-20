/**
 * HUDSON CHOPSTICKS - INTERACTIVE LUXURY RESTAURANT APPLICATION
 * Features: Menu search & filter, Veg/Non-Veg toggle, Order Cart Drawer,
 * WhatsApp Dispatch, Gallery Lightbox, Mobile Dock Controls, Scroll Effects.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Components
  initNavbar();
  initMobileMenu();
  initMenuFilters();
  initCartDrawer();
  initGalleryLightbox();
  initScrollAnimations();
});

/* --------------------------------------------------------------------------
   1. NAVIGATION & SCROLL EFFECTS
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const overlay = document.getElementById('mobileNavOverlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

  if (!toggleBtn || !overlay) return;

  toggleBtn.addEventListener('click', () => {
    overlay.classList.toggle('active');
    document.body.style.overflow = overlay.classList.contains('active') ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* --------------------------------------------------------------------------
   2. DIGITAL MENU DATA & INTERACTIVE FILTERING
   -------------------------------------------------------------------------- */
const menuData = [
  // Momos
  { id: 'm1', name: 'Steamed Veg Momos', category: 'Momos', type: 'veg', price: 160, desc: 'Handcrafted dumplings packed with finely chopped garden vegetables and fresh herbs, served with spicy red chili garlic chutney.', img: './assets/dish_momos.png' },
  { id: 'm2', name: 'Chicken Schezwan Momos', category: 'Momos', type: 'non-veg', price: 190, desc: 'Juicy minced chicken momos tossed in wok-fried Schezwan garlic sauce with crunchy capsicum.', img: './assets/dish_momos.png' },
  { id: 'm3', name: 'Kurkure Crispy Momos', category: 'Momos', type: 'veg', price: 180, desc: 'Golden crunchy coated momos fried to perfection, served with house special mayo dip and schezwan sauce.', img: './assets/dish_momos.png' },

  // Starters
  { id: 's1', name: 'Crispy Chilli Paneer Dry', category: 'Starters', type: 'veg', price: 240, desc: 'Fresh cottage cheese cubes tossed with diced peppers, green chilies and dark soya glaze.', img: './assets/chilli_chicken.png' },
  { id: 's2', name: 'Chilli Chicken Wok Style', category: 'Starters', type: 'non-veg', price: 270, desc: 'Crispy chicken bites wok-tossed with green chili, garlic shoots and aromatic spices.', img: './assets/chilli_chicken.png' },
  { id: 's3', name: 'Veg Manchurian Dry', category: 'Starters', type: 'veg', price: 210, desc: 'Hand-rolled vegetable dumplings tossed in a savory ginger-garlic soya sauce with scallions.', img: './assets/chilli_chicken.png' },
  { id: 's4', name: 'Golden Crispy Spring Rolls', category: 'Starters', type: 'veg', price: 190, desc: 'Thin delicate wrappers rolled with seasoned glass noodles and shredded veggies with sweet chili sauce.', img: './assets/chilli_chicken.png' },

  // Soups
  { id: 'so1', name: 'Hot & Sour Asian Soup', category: 'Soups', type: 'veg', price: 150, desc: 'Zesty pepper broth infused with bamboo shoots, wood ear mushrooms, and tofu curd.', img: './assets/khow_suey.png' },
  { id: 'so2', name: 'Chicken Manchow Soup', category: 'Soups', type: 'non-veg', price: 170, desc: 'Rich cilantro garlic thick soup served hot topped with crispy fried noodles.', img: './assets/khow_suey.png' },

  // Noodles
  { id: 'n1', name: 'Street Style Hakka Noodles', category: 'Noodles', type: 'veg', price: 190, desc: 'Thin wok-tossed noodles with shredded cabbage, carrots, bell peppers, and touch of white pepper.', img: './assets/dish_hakka_noodles.png' },
  { id: 'n2', name: 'Schezwan Egg Noodles', category: 'Noodles', type: 'non-veg', price: 210, desc: 'Flame-tossed fiery red noodles with fluffy scrambled eggs and aromatic chili oil.', img: './assets/dish_hakka_noodles.png' },
  { id: 'n3', name: 'Chicken Chilli Garlic Noodles', category: 'Noodles', type: 'non-veg', price: 240, desc: 'Spicy wok-tossed noodles infused with roasted burnt garlic and succulently grilled chicken slices.', img: './assets/dish_hakka_noodles.png' },

  // Fried Rice
  { id: 'r1', name: 'Hudson Signature Fried Rice', category: 'Fried Rice', type: 'veg', price: 200, desc: 'Aromatic long grain rice tossed over high wok heat with crunchy veggies and natural seasoning.', img: './assets/dish_fried_rice.png' },
  { id: 'r2', name: 'Chicken Schezwan Fried Rice', category: 'Fried Rice', type: 'non-veg', price: 240, desc: 'Fiery house-blend Schezwan sauce tossed with tender chicken chunks and scallions.', img: './assets/dish_fried_rice.png' },

  // Asian Specials
  { id: 'a1', name: 'Burmese Khow Suey Bowl', category: 'Asian Specials', type: 'veg', price: 320, desc: 'Signature coconut curry soup with egg noodles, array of crispy condiments, fried garlic, and lime.', img: './assets/khow_suey.png' },
  { id: 'a2', name: 'Thai Green Curry with Jasmine Rice', category: 'Asian Specials', type: 'veg', price: 340, desc: 'Fragrant basil green curry simmered with Asian vegetables, Served with steamed jasmine rice.', img: './assets/khow_suey.png' }
];

let activeCategory = 'All';
let activeDiet = 'all';
let searchQuery = '';

function initMenuFilters() {
  const menuContainer = document.getElementById('menuGridContainer');
  const catTabs = document.querySelectorAll('.cat-tab');
  const dietBtns = document.querySelectorAll('.diet-btn');
  const searchInput = document.getElementById('menuSearchInput');

  if (!menuContainer) return;

  renderMenu();

  // Category Tab Click
  catTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      catTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.category;
      renderMenu();
    });
  });

  // Diet Filter Click
  dietBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dietBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeDiet = btn.dataset.diet;
      renderMenu();
    });
  });

  // Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderMenu();
    });
  }
}

function renderMenu() {
  const container = document.getElementById('menuGridContainer');
  if (!container) return;

  const filtered = menuData.filter(item => {
    const matchCategory = (activeCategory === 'All' || item.category === activeCategory);
    const matchDiet = (activeDiet === 'all' || item.type === activeDiet);
    const matchSearch = (item.name.toLowerCase().includes(searchQuery) || item.desc.toLowerCase().includes(searchQuery));
    return matchCategory && matchDiet && matchSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem; color: var(--color-ivory-dim);">
        <p style="font-size: 1.2rem; margin-bottom: 0.5rem;">No dishes found matching your selection.</p>
        <p style="font-size: 0.9rem;">Try switching categories or clearing search.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div class="menu-card" data-id="${item.id}">
      <div class="menu-card-img-box">
        <img src="${item.img}" alt="${item.name}" class="menu-card-img" loading="lazy">
      </div>
      <div class="menu-card-content">
        <div class="menu-card-header">
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span class="diet-badge ${item.type}"></span>
            <h4 class="menu-card-title">${item.name}</h4>
          </div>
          <span class="menu-card-price">₹${item.price}</span>
        </div>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-footer">
          <button class="btn btn-primary btn-sm add-to-cart-btn" onclick="addToCart('${item.id}')">
            + Add to Order
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

/* --------------------------------------------------------------------------
   3. ORDER BAG / SHOPPING CART SYSTEM
   -------------------------------------------------------------------------- */
let cart = [];

function initCartDrawer() {
  const cartTriggerBtns = document.querySelectorAll('.trigger-cart');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartClose = document.getElementById('cartClose');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const whatsappDispatchBtn = document.getElementById('whatsappDispatchBtn');

  cartTriggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCart();
    });
  });

  if (cartClose) {
    cartClose.addEventListener('click', closeCart);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeCart);
  }

  if (whatsappDispatchBtn) {
    whatsappDispatchBtn.addEventListener('click', dispatchWhatsAppOrder);
  }
}

function openCart() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('modalBackdrop');
  if (drawer && backdrop) {
    drawer.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('modalBackdrop');
  if (drawer && backdrop) {
    drawer.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function addToCart(itemId) {
  const item = menuData.find(m => m.id === itemId);
  if (!item) return;

  const existing = cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCartUI();
  openCart();
}

function changeQty(itemId, delta) {
  const index = cart.findIndex(c => c.id === itemId);
  if (index > -1) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
  }
  updateCartUI();
}

function updateCartUI() {
  const cartBody = document.getElementById('cartItemsBody');
  const cartTotalEl = document.getElementById('cartTotalPrice');
  const cartBadgeEls = document.querySelectorAll('.cart-badge');

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  cartBadgeEls.forEach(badge => {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'inline-flex' : 'none';
  });

  if (cartTotalEl) {
    cartTotalEl.textContent = `₹${totalPrice}`;
  }

  if (!cartBody) return;

  if (cart.length === 0) {
    cartBody.innerHTML = `<p class="cart-empty-text">Your order bag is currently empty.<br>Explore our digital menu to add your cravings!</p>`;
    return;
  }

  cartBody.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <h5 class="cart-item-title">${item.name}</h5>
        <span class="cart-item-price">₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</span>
      </div>
      <div class="cart-qty-ctrl">
        <button onclick="changeQty('${item.id}', -1)">-</button>
        <span style="font-weight:700; font-size:0.85rem;">${item.qty}</span>
        <button onclick="changeQty('${item.id}', 1)">+</button>
      </div>
    </div>
  `).join('');
}

function dispatchWhatsAppOrder() {
  if (cart.length === 0) {
    alert('Please add items to your order bag first.');
    return;
  }

  const serviceTypeSelect = document.getElementById('orderServiceType');
  const serviceType = serviceTypeSelect ? serviceTypeSelect.value : 'Takeaway';

  let text = `*New Order - Hudson Chopsticks Website*\n`;
  text += `Service Mode: *${serviceType}*\n\n`;
  text += `*Ordered Items:*\n`;

  let total = 0;
  cart.forEach(item => {
    const sub = item.price * item.qty;
    total += sub;
    text += `• ${item.name} (${item.qty}x) - ₹${sub}\n`;
  });

  text += `\n*Total Amount:* ₹${total}\n`;
  text += `\nLocation: Sadar Bazar, Shahjahanpur, UP`;

  const encodedText = encodeURIComponent(text);
  const whatsappUrl = `https://wa.me/919956566194?text=${encodedText}`;
  window.open(whatsappUrl, '_blank');
}

/* --------------------------------------------------------------------------
   4. GALLERY LIGHTBOX MODAL
   -------------------------------------------------------------------------- */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  if (!lightbox || !lightboxImg) return;

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/* --------------------------------------------------------------------------
   5. SCROLL REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
}
