/* ==========================================================================
   LEAFY NOOK — VANILLA JAVASCRIPT
   Beginner-friendly script handling:
   1. Product catalog stored in one array (with multiple categories per item)
   2. Rendering product cards dynamically into the CSS Grid
   3. Live search + category filtering (working together)
   4. Quick view popup modal with light & water care tips
   5. Sliding shopping cart with add, remove, item count, and total price
   6. Keyboard accessibility (Escape key closes panels) & mobile menu
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. PRODUCT DATA ARRAY
   To change prices, names, or images, edit the objects in this list.
   Save your real photos inside the "images/" folder with matching filenames.
   -------------------------------------------------------------------------- */
const products = [
  /* Row 1: Architectural green · warm coral bloom · feathery palm · patterned leaf */
  {
    id: 1,
    name: "Snake Plant",
    price: 499,
    categories: ["Low-light"],
    image: "images/snake-plant.jpg",
    alt: "Upright Snake Plant with striped green leaves in a cream ceramic pot",
    description: "A sculptural, forgiving plant that purifies indoor air and thrives even on busy schedules.",
    light: "Low to bright indirect light; tolerates dim corners.",
    water: "Water every 2 to 3 weeks when the soil is completely dry."
  },
  {
    id: 14,
    name: "Hibiscus",
    price: 449,
    categories: ["Flowering", "Pet-safe"],
    image: "images/hibiscus-plant.jpg",
    alt: "Potted hibiscus plant with soft coral-peach blooms against a cream wall",
    description: "Classic tropical shrub prized for its large, joyful coral blooms and glossy foliage.",
    light: "Bright direct sunlight for at least 4 to 5 hours a day.",
    water: "Water every 2 to 3 days to keep soil evenly moist but never soggy."
  },
  {
    id: 3,
    name: "Parlor Palm",
    price: 599,
    categories: ["Low-light", "Pet-safe"],
    image: "images/parlor-palm.jpg",
    alt: "Feathery green Parlor Palm safe for homes with cats and dogs",
    description: "A soft, airy palm that brings tropical calm to shady corners and is gentle around pets.",
    light: "Low to bright indirect light; keep out of harsh midday sun.",
    water: "Water once a week when the top inch of soil feels dry."
  },
  {
    id: 4,
    name: "Calathea Orbifolia",
    price: 899,
    categories: ["Low-light", "Pet-safe"],
    image: "images/calathea-orbifolia.jpg",
    alt: "Calathea Orbifolia with large round striped leaves in a neutral pot",
    description: "Statement round leaves painted with silver-green stripes that fold gently each evening.",
    light: "Soft, indirect light or gentle morning shade.",
    water: "Keep soil lightly moist; use filtered water if possible."
  },

  /* Row 2: Glossy emerald · serene white bloom · bright arching · sunlit palm */
  {
    id: 2,
    name: "ZZ Plant",
    price: 649,
    categories: ["Low-light"],
    image: "images/zz-plant.jpg",
    alt: "Glossy dark green ZZ Plant growing in a minimalist indoor planter",
    description: "Known for its waxy, deep green foliage that stays vibrant with minimal fuss.",
    light: "Thrives in low to medium indirect light.",
    water: "Water lightly every 2 weeks; let soil dry out between waterings."
  },
  {
    id: 7,
    name: "Peace Lily",
    price: 549,
    categories: ["Low-light"],
    image: "images/peace-lily.jpg",
    alt: "Peace Lily with glossy leaves and crisp white blooms",
    description: "Elegant dark foliage crowned with serene white blooms that brighten quiet spaces.",
    light: "Low to medium indirect light.",
    water: "Water once a week or when leaves droop slightly."
  },
  {
    id: 5,
    name: "Spider Plant",
    price: 349,
    categories: ["Pet-safe"],
    image: "images/spider-plant.jpg",
    alt: "Arching green and white striped Spider Plant on a bright shelf",
    description: "Fast-growing, cheerful, and completely safe for curious cats and dogs.",
    light: "Bright indirect light, though it adapts to medium shade.",
    water: "Water once a week, letting excess water drain freely."
  },
  {
    id: 6,
    name: "Areca Palm",
    price: 1099,
    categories: ["Pet-safe"],
    image: "images/areca-palm.jpg",
    alt: "Tall lush Areca Palm placed in a living room corner",
    description: "A breezy floor plant that fills empty living room corners with natural freshness.",
    light: "Bright indirect light near a window.",
    water: "Water every 5 to 7 days when the top layer feels dry."
  },

  /* Row 3: Cream ceramic · lush fern set · warm terracotta · soft blush rose */
  {
    id: 8,
    name: "Speckled Ceramic Pot",
    price: 449,
    categories: ["Pots", "Pet-safe"],
    image: "images/speckled-pot.jpg",
    alt: "Handcrafted off-white speckled ceramic pot with drainage hole and saucer",
    description: "A matte cream planter with a built-in drainage hole and matching saucer (5-inch).",
    light: "Ideal for indoor shelves, desks, and sunny windowsills.",
    water: "Built-in drainage hole prevents soggy roots."
  },
  {
    id: 10,
    name: "Boston Fern & Pot Set",
    price: 749,
    categories: ["Low-light", "Pet-safe", "Pots"],
    image: "images/boston-fern-set.jpg",
    alt: "Lush Boston Fern paired with a sage green ceramic planter",
    description: "A lush, pet-safe fern already potted in our matte sage ceramic planter with saucer.",
    light: "Soft indirect light or shaded balconies.",
    water: "Water twice a week to keep the soil consistently damp."
  },
  {
    id: 9,
    name: "Terracotta Ribbed Pot",
    price: 399,
    categories: ["Pots"],
    image: "images/terracotta-pot.jpg",
    alt: "Warm ribbed terracotta plant pot with natural matte finish",
    description: "Breathable clay pot that naturally absorbs excess moisture for healthier roots (6-inch).",
    light: "Pairs beautifully with warm wood and sunlit rooms.",
    water: "Porous clay dries evenly, reducing the risk of overwatering."
  },
  {
    id: 11,
    name: "Rose Plant",
    price: 499,
    categories: ["Flowering", "Pet-safe"],
    image: "images/rose-plant.jpg",
    alt: "Soft blush pink miniature rose plant blooming in a cream ceramic pot",
    description: "Compact, fragrant garden roses perfect for sunny balconies and bright windowsills.",
    light: "Full to bright direct sunlight for 4 to 6 hours daily.",
    water: "Water when the top inch of soil feels dry; avoid wetting the petals."
  },

  /* Row 4: Calm white jasmine · vivid bougainvillea · serene lotus */
  {
    id: 15,
    name: "Jasmine (Mogra)",
    price: 399,
    categories: ["Flowering", "Pet-safe"],
    image: "images/jasmine-plant.jpg",
    alt: "Fragrant white mogra jasmine plant blooming in a warm terracotta pot",
    description: "Sweetly scented white blossoms that fill your evening balcony with gentle calm.",
    light: "Bright sunlight or sunny balcony spot.",
    water: "Water when the topsoil feels slightly dry; feed monthly in summer."
  },
  {
    id: 12,
    name: "Bougainvillea",
    price: 599,
    categories: ["Flowering", "Pet-safe"],
    image: "images/bougainvillea.jpg",
    alt: "Vibrant terracotta-pink bougainvillea plant in a minimalist matte pot",
    description: "A hardy, sun-loving climber bursting with papery pink-magenta blooms most of the year.",
    light: "Bright direct sunlight for best flowering.",
    water: "Water deeply once the soil dries completely; loves dry spells."
  },
  {
    id: 13,
    name: "Bowl Lotus",
    price: 849,
    categories: ["Flowering", "Pet-safe"],
    image: "images/lotus-plant.jpg",
    alt: "Serene pink lotus bloom floating above green pads in a wide ceramic water bowl",
    description: "A calming dwarf lotus suited for wide decorative water bowls on sunny balconies or patios.",
    light: "Full morning and midday sunlight (5 to 6 hours).",
    water: "Keep the ceramic bowl topped up with clean, chlorine-free water."
  }
];

/* --------------------------------------------------------------------------
   2. FALLBACK ILLUSTRATION HELPER
   If you haven't added your own photos to the "images/" folder yet, this
   function creates a calm inline SVG card so nothing looks broken.
   -------------------------------------------------------------------------- */
function createFallbackImage(label, accentColor = "#4F6F52") {
  const safeLabel = label.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" role="img" aria-label="${safeLabel}">
      <rect width="600" height="450" fill="#DCE5D4"/>
      <circle cx="300" cy="195" r="95" fill="#F7F4EC" opacity="0.7"/>
      <path d="M300 250 C255 210, 245 145, 300 95 C355 145, 345 210, 300 250 Z" fill="${accentColor}"/>
      <path d="M300 250 C235 235, 200 185, 225 140 C268 150, 290 195, 300 250 Z" fill="#2F4A3A" opacity="0.88"/>
      <path d="M300 250 C365 235, 400 185, 375 140 C332 150, 310 195, 300 250 Z" fill="#2F4A3A" opacity="0.78"/>
      <rect x="242" y="250" width="116" height="82" rx="12" fill="#C8714F"/>
      <rect x="232" y="242" width="136" height="18" rx="6" fill="#B56242"/>
      <text x="300" y="385" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#2F4A3A">${safeLabel}</text>
      <text x="300" y="414" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#2B2B2B" opacity="0.75">Add your photo in images/</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* Format numbers as Indian Rupees (e.g. ₹1,099) */
function formatRupees(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

/* --------------------------------------------------------------------------
   3. APP STATE & DOM ELEMENT REFERENCES
   -------------------------------------------------------------------------- */
let activeCategory = "All";
let searchQuery = "";
let cart = []; // Each item: { id, quantity }
let appliedPromo = null; // Stores active promo code object, e.g. { code, rate }
let activeQuickViewId = null; // Tracks which product is currently open in Quick View
let lastFocusedElement = null;
let toastTimer = null;

const heroImage = document.getElementById("heroImage");
const productGrid = document.getElementById("productGrid");
const resultsInfo = document.getElementById("resultsInfo");
const noResults = document.getElementById("noResults");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const cartToggle = document.getElementById("cartToggle");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartPanel = document.getElementById("cartPanel");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const discountRow = document.getElementById("discountRow");
const discountLabel = document.getElementById("discountLabel");
const cartDiscount = document.getElementById("cartDiscount");
const cartGst = document.getElementById("cartGst");
const cartDelivery = document.getElementById("cartDelivery");
const deliveryHint = document.getElementById("deliveryHint");
const cartTotal = document.getElementById("cartTotal");
const promoInput = document.getElementById("promoInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const promoFeedback = document.getElementById("promoFeedback");
const promoMessage = document.getElementById("promoMessage");
const removePromoBtn = document.getElementById("removePromoBtn");

const GST_RATE = 0.18;           // 18% GST
const DELIVERY_FEE = 99;         // Standard delivery fee in ₹
const FREE_DELIVERY_MIN = 1499;  // Matches offer strip threshold
const PROMO_CODES = {
  LEAFY10: 0.10                  // 10% off (matches offer strip)
};
const checkoutBtn = document.getElementById("checkoutBtn");

const quickViewModal = document.getElementById("quickViewModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalImage = document.getElementById("modalImage");
const modalTags = document.getElementById("modalTags");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");
const modalLight = document.getElementById("modalLight");
const modalWater = document.getElementById("modalWater");
const modalCartControl = document.getElementById("modalCartControl");

const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

/* Set fallback for the hero image if images/hero-plants.jpg doesn't exist yet */
heroImage.addEventListener("error", () => {
  heroImage.src = createFallbackImage("Leafy Nook Collection", "#4F6F52");
}, { once: true });

/* --------------------------------------------------------------------------
   4. RENDER PRODUCT CARDS (With Live Search & Multi-Category Filter)
   -------------------------------------------------------------------------- */
function getFilteredProducts() {
  const query = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.categories.includes(activeCategory);

    const matchesSearch = product.name.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });
}

function getCartQuantity(productId) {
  const item = cart.find((entry) => entry.id === productId);
  return item ? item.quantity : 0;
}

/* Returns either the "Add to Cart" button or the "- qty +" stepper HTML */
function buildCartControlHtml(product) {
  const qty = getCartQuantity(product.id);
  if (qty > 0) {
    return `
      <div class="qty-stepper" role="group" aria-label="Quantity for ${product.name}">
        <button type="button" class="qty-btn" data-qty-change="-1" data-product-id="${product.id}" aria-label="Decrease quantity of ${product.name}">−</button>
        <span class="qty-value" aria-live="polite">${qty}</span>
        <button type="button" class="qty-btn" data-qty-change="1" data-product-id="${product.id}" aria-label="Increase quantity of ${product.name}">+</button>
      </div>
    `;
  }

  return `
    <button type="button" class="btn btn-primary" data-add-to-cart="${product.id}">
      Add to Cart
    </button>
  `;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  productGrid.innerHTML = "";

  if (filtered.length === 0) {
    resultsInfo.textContent = "Showing 0 products";
    noResults.hidden = false;
    return;
  }

  noResults.hidden = true;
  resultsInfo.textContent =
    filtered.length === 1
      ? "Showing 1 product"
      : `Showing ${filtered.length} products`;

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.productCard = product.id;

    // Build category badges (a product can belong to multiple categories)
    const tagsHtml = product.categories
      .map((category) => {
        const isPot = category === "Pots";
        return `<span class="tag${isPot ? " tag-highlight" : ""}">${category}</span>`;
      })
      .join("");

    card.innerHTML = `
      <button type="button" class="product-image-btn" data-quick-view="${product.id}" aria-label="Quick view ${product.name}">
        <img
          src="${product.image}"
          alt="${product.alt}"
          class="product-image"
          loading="lazy"
        >
      </button>

      <div class="product-body">
        <div class="product-tags">${tagsHtml}</div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-price">${formatRupees(product.price)}</p>

        <div class="product-actions">
          <button type="button" class="btn btn-secondary" data-quick-view="${product.id}">
            Quick View
          </button>
          ${buildCartControlHtml(product)}
        </div>
      </div>
    `;

    // If the image file is missing, smoothly show a botanical SVG placeholder
    const img = card.querySelector(".product-image");
    img.addEventListener("error", () => {
      img.src = createFallbackImage(product.name);
    }, { once: true });

    productGrid.appendChild(card);
  });
}

/* Updates only the Add to Cart / stepper control on a single product card (and Quick View if open) */
function updateProductCardControl(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const card = productGrid.querySelector(`[data-product-card="${productId}"]`);
  if (card) {
    const actions = card.querySelector(".product-actions");
    const currentControl = actions && actions.querySelector("[data-add-to-cart], .qty-stepper");
    if (currentControl) {
      currentControl.outerHTML = buildCartControlHtml(product);
    }
  }

  if (activeQuickViewId === productId) {
    renderModalCartControl(productId);
  }
}

/* Renders the synced Add to Cart / - qty + control inside the Quick View popup */
function renderModalCartControl(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product || !modalCartControl) return;

  modalCartControl.innerHTML = buildCartControlHtml(product).replace(
    'class="btn btn-primary"',
    'class="btn btn-primary btn-full"'
  );
}

/* --------------------------------------------------------------------------
   5. FILTER & SEARCH EVENT HANDLERS
   -------------------------------------------------------------------------- */
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    filterButtons.forEach((btn) => {
      const isSelected = btn === button;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    renderProducts();
  });
});

searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  renderProducts();
});

resetFiltersBtn.addEventListener("click", () => {
  activeCategory = "All";
  searchQuery = "";
  searchInput.value = "";

  filterButtons.forEach((btn) => {
    const isAll = btn.dataset.category === "All";
    btn.classList.toggle("active", isAll);
    btn.setAttribute("aria-pressed", String(isAll));
  });

  renderProducts();
  searchInput.focus();
});

/* Event delegation for product cards (Quick View, Add to Cart, & + / - stepper) */
productGrid.addEventListener("click", (event) => {
  const quickViewTrigger = event.target.closest("[data-quick-view]");
  if (quickViewTrigger) {
    const productId = Number(quickViewTrigger.dataset.quickView);
    openQuickView(productId);
    return;
  }

  const addButton = event.target.closest("[data-add-to-cart]");
  if (addButton) {
    const productId = Number(addButton.dataset.addToCart);
    addToCart(productId, true);
    return;
  }

  const qtyBtn = event.target.closest("[data-qty-change]");
  if (qtyBtn) {
    const productId = Number(qtyBtn.dataset.productId);
    const delta = Number(qtyBtn.dataset.qtyChange);
    changeItemQuantity(productId, delta);
  }
});

/* --------------------------------------------------------------------------
   6. SHOPPING CART (Add, Change Qty, Remove, Render, Total Price)
   -------------------------------------------------------------------------- */
function addToCart(productId, shouldOpenPanel = false) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  updateProductCardControl(productId);
  renderCart();
  showToast(`${product.name} added to cart`);

  if (shouldOpenPanel) {
    openCart();
  }
}

function changeItemQuantity(productId, delta) {
  const existing = cart.find((item) => item.id === productId);
  if (!existing) return;

  existing.quantity += delta;
  if (existing.quantity <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  }

  updateProductCardControl(productId);
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateProductCardControl(productId);
  renderCart();
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = String(totalItems);

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <p class="cart-empty">Your cart is empty. Add a green friend to get started!</p>
    `;
    cartSubtotal.textContent = formatRupees(0);
    discountRow.hidden = true;
    cartGst.textContent = formatRupees(0);
    cartDelivery.textContent = formatRupees(0);
    cartTotal.textContent = formatRupees(0);
    deliveryHint.hidden = true;
    return;
  }

  let subtotal = 0;
  cartItemsContainer.innerHTML = "";

  cart.forEach((cartItem) => {
    const product = products.find((p) => p.id === cartItem.id);
    if (!product) return;

    subtotal += product.price * cartItem.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${product.image}" alt="${product.alt}" class="cart-item-img">
      <div class="cart-item-info">
        <h3>${product.name}</h3>
        <p class="cart-item-price">${formatRupees(product.price)} × ${cartItem.quantity}</p>
      </div>
      <button type="button" class="remove-btn" data-remove-id="${product.id}" aria-label="Remove ${product.name} from cart">
        Remove
      </button>
    `;

    const img = row.querySelector(".cart-item-img");
    img.addEventListener("error", () => {
      img.src = createFallbackImage(product.name);
    }, { once: true });

    cartItemsContainer.appendChild(row);
  });

  // Calculate discount, GST (on discounted subtotal), delivery fee, and grand total
  let discountAmount = 0;
  if (appliedPromo) {
    discountAmount = Math.round(subtotal * appliedPromo.rate);
    discountLabel.textContent = `Discount (${appliedPromo.code} · ${Math.round(appliedPromo.rate * 100)}%)`;
    cartDiscount.textContent = `−${formatRupees(discountAmount)}`;
    discountRow.hidden = false;
  } else {
    discountRow.hidden = true;
  }

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const gstAmount = Math.round(discountedSubtotal * GST_RATE);
  const deliveryAmount = discountedSubtotal >= FREE_DELIVERY_MIN ? 0 : DELIVERY_FEE;
  const grandTotal = discountedSubtotal + gstAmount + deliveryAmount;

  cartSubtotal.textContent = formatRupees(subtotal);
  cartGst.textContent = formatRupees(gstAmount);
  cartDelivery.textContent = deliveryAmount === 0 ? "Free" : formatRupees(deliveryAmount);
  cartTotal.textContent = formatRupees(grandTotal);

  deliveryHint.hidden = false;
  if (deliveryAmount === 0) {
    deliveryHint.textContent = "Free delivery applied on your order!";
  } else {
    const remaining = FREE_DELIVERY_MIN - discountedSubtotal;
    deliveryHint.textContent = `Add ${formatRupees(remaining)} more for free delivery.`;
  }
}

/* Promo / discount code controls */
function applyPromoCode() {
  const code = promoInput.value.trim().toUpperCase();

  if (!code) {
    promoFeedback.hidden = false;
    promoFeedback.className = "promo-feedback error";
    promoMessage.textContent = "Please enter a promo code.";
    removePromoBtn.hidden = true;
    return;
  }

  if (PROMO_CODES[code]) {
    appliedPromo = { code, rate: PROMO_CODES[code] };
    promoFeedback.hidden = false;
    promoFeedback.className = "promo-feedback success";
    promoMessage.textContent = `${code} applied (${Math.round(appliedPromo.rate * 100)}% off).`;
    removePromoBtn.hidden = false;
    renderCart();
  } else {
    promoFeedback.hidden = false;
    promoFeedback.className = "promo-feedback error";
    promoMessage.textContent = "Invalid code. Try LEAFY10 for 10% off.";
    removePromoBtn.hidden = true;
  }
}

applyPromoBtn.addEventListener("click", applyPromoCode);
promoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    applyPromoCode();
  }
});

removePromoBtn.addEventListener("click", () => {
  appliedPromo = null;
  promoInput.value = "";
  promoFeedback.hidden = true;
  removePromoBtn.hidden = true;
  renderCart();
});

cartItemsContainer.addEventListener("click", (event) => {
  const removeBtn = event.target.closest("[data-remove-id]");
  if (!removeBtn) return;

  const productId = Number(removeBtn.dataset.removeId);
  removeFromCart(productId);
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty.");
    return;
  }
  showToast("Checkout complete — thanks for exploring Leafy Nook!");
});

/* --------------------------------------------------------------------------
   7. OVERLAY, CART PANEL & QUICK VIEW POPUP CONTROLS
   -------------------------------------------------------------------------- */
function showOverlay() {
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("visible"));
}

function hideOverlay() {
  overlay.classList.remove("visible");
  setTimeout(() => {
    if (!cartPanel.classList.contains("open") && !quickViewModal.classList.contains("open")) {
      overlay.hidden = true;
    }
  }, 280);
}

function openCart() {
  closeQuickView(false);
  lastFocusedElement = document.activeElement;
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  cartToggle.setAttribute("aria-expanded", "true");
  showOverlay();
  closeCartBtn.focus();
}

function closeCart(restoreFocus = true) {
  if (!cartPanel.classList.contains("open")) return;
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  cartToggle.setAttribute("aria-expanded", "false");
  hideOverlay();

  if (restoreFocus && lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function openQuickView(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  closeCart(false);
  lastFocusedElement = document.activeElement;

  modalTitle.textContent = product.name;
  modalPrice.textContent = formatRupees(product.price);
  modalDescription.textContent = product.description;
  modalLight.textContent = product.light;
  modalWater.textContent = product.water;
  modalTags.innerHTML = product.categories
    .map((category) => `<span class="tag${category === "Pots" ? " tag-highlight" : ""}">${category}</span>`)
    .join("");

  modalImage.alt = product.alt;
  modalImage.onerror = () => {
    modalImage.onerror = null;
    modalImage.src = createFallbackImage(product.name);
  };
  modalImage.src = product.image;

  activeQuickViewId = productId;
  renderModalCartControl(productId);

  quickViewModal.classList.add("open");
  quickViewModal.setAttribute("aria-hidden", "false");
  showOverlay();
  closeModalBtn.focus();
}

function closeQuickView(restoreFocus = true) {
  if (!quickViewModal.classList.contains("open")) return;
  activeQuickViewId = null;
  quickViewModal.classList.remove("open");
  quickViewModal.setAttribute("aria-hidden", "true");
  hideOverlay();

  if (restoreFocus && lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

/* Sync Add to Cart and + / - stepper clicks inside the Quick View popup */
modalCartControl.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-to-cart]");
  if (addButton) {
    const productId = Number(addButton.dataset.addToCart);
    addToCart(productId, false);
    return;
  }

  const qtyBtn = event.target.closest("[data-qty-change]");
  if (qtyBtn) {
    const productId = Number(qtyBtn.dataset.productId);
    const delta = Number(qtyBtn.dataset.qtyChange);
    changeItemQuantity(productId, delta);
  }
});

cartToggle.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", () => closeCart(true));
closeModalBtn.addEventListener("click", () => closeQuickView(true));

/* Clicking outside the cart or popup closes it */
overlay.addEventListener("click", () => {
  closeCart(true);
  closeQuickView(true);
});

quickViewModal.addEventListener("click", (event) => {
  if (event.target === quickViewModal) {
    closeQuickView(true);
  }
});

/* Keyboard shortcut: Escape closes open panels */
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart(true);
    closeQuickView(true);
  }
});

/* --------------------------------------------------------------------------
   8. STICKY HEADER SHADOW ON SCROLL, MOBILE MENU & TOAST HELPER
   -------------------------------------------------------------------------- */
const siteHeader = document.querySelector(".site-header");

function updateHeaderShadow() {
  if (!siteHeader) return;
  siteHeader.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", updateHeaderShadow, { passive: true });
updateHeaderShadow();

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

/* --------------------------------------------------------------------------
   9. INITIALIZE PAGE
   -------------------------------------------------------------------------- */
renderProducts();
renderCart();
