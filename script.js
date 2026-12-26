/* ==========================================================================
   BlueCart — Interactive Mini E-Commerce Application
   Vanilla JavaScript (ES6+) • Dynamic Products • LocalStorage Cart
   ========================================================================== */

"use strict";

/* ==========================================================================
   1. Product Catalog Data
   Each product object includes: id, name, image, description, price, category
   ========================================================================== */
const products = [
  {
    id: 1,
    name: "AeroSound Wireless Headphones",
    image: "images/headphones.svg",
    description: "Over-ear Bluetooth 5.3 headphones with active noise cancellation and 40-hour battery life.",
    price: 89.99,
    category: "Audio",
  },
  {
    id: 2,
    name: "PulseMini Bluetooth Speaker",
    image: "images/speaker.svg",
    description: "Compact waterproof portable speaker engineered with deep bass and 360-degree stereo sound.",
    price: 49.99,
    category: "Audio",
  },
  {
    id: 3,
    name: "ClearPod Studio Earbuds",
    image: "images/earbuds.svg",
    description: "True wireless earbuds with crisp touch controls, ambient mode, and fast-charging pocket case.",
    price: 59.99,
    category: "Audio",
  },
  {
    id: 4,
    name: "ChronoFit Smart Watch",
    image: "images/smartwatch.svg",
    description: "Sleek fitness smartwatch featuring heart-rate tracking, vivid display, and 7-day battery life.",
    price: 129.99,
    category: "Wearables",
  },
  {
    id: 5,
    name: "StrideTrack Fitness Band",
    image: "images/fitness-band.svg",
    description: "Lightweight activity band that tracks daily steps, workouts, and sleep patterns comfortably.",
    price: 39.99,
    category: "Wearables",
  },
  {
    id: 6,
    name: "VoltMax Power Bank 20000mAh",
    image: "images/power-bank.svg",
    description: "High-capacity USB-C fast-charging power bank with digital percentage display and dual ports.",
    price: 34.99,
    category: "Accessories",
  },
  {
    id: 7,
    name: "SkyDock Laptop Stand",
    image: "images/laptop-stand.svg",
    description: "Ergonomic aluminum stand designed to raise your screen angle and improve laptop airflow.",
    price: 44.99,
    category: "Accessories",
  },
  {
    id: 8,
    name: "SwiftGlide Wireless Mouse",
    image: "images/wireless-mouse.svg",
    description: "Ultra-quiet ergonomic wireless mouse with adjustable DPI settings and smooth gliding feet.",
    price: 29.99,
    category: "Accessories",
  },
  {
    id: 9,
    name: "UrbanPack Tech Backpack",
    image: "images/backpack.svg",
    description: "Water-resistant 22L commuter backpack with a padded 16-inch laptop sleeve and organizer pocket.",
    price: 64.99,
    category: "Lifestyle",
  },
  {
    id: 10,
    name: "LumiDesk LED Smart Lamp",
    image: "images/desk-lamp.svg",
    description: "Minimalist dimmable desk lamp with warm-to-cool lighting modes and touch control base.",
    price: 54.99,
    category: "Lifestyle",
  },
];

/* ==========================================================================
   2. Application State & Constants
   ========================================================================== */
const CART_STORAGE_KEY = "bluecart_shopping_cart_v1";

let cart = loadCartFromStorage(); // Array of { id: number, quantity: number }
let activeCategory = "All";
let searchQuery = "";
let lastFocusedElement = null;

/* ==========================================================================
   3. DOM Element References
   ========================================================================== */
const siteHeader = document.querySelector(".site-header");
const navToggle = document.getElementById("navToggle");
const navLinksContainer = document.getElementById("navLinks");
const navLinks = document.querySelectorAll(".nav-link");
const navCartCount = document.getElementById("navCartCount");
const heroCartCount = document.getElementById("heroCartCount");

const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const categoryFilters = document.getElementById("categoryFilters");
const resultsCount = document.getElementById("resultsCount");
const productGrid = document.getElementById("productGrid");
const noProductsMessage = document.getElementById("noProductsMessage");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const cartItemsContainer = document.getElementById("cartItems");
const emptyCartMessage = document.getElementById("emptyCartMessage");
const clearCartBtn = document.getElementById("clearCartBtn");
const summaryItemCount = document.getElementById("summaryItemCount");
const summarySubtotal = document.getElementById("summarySubtotal");
const summaryTotal = document.getElementById("summaryTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

const checkoutModal = document.getElementById("checkoutModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelCheckoutBtn = document.getElementById("cancelCheckoutBtn");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const continueShoppingBtn = document.getElementById("continueShoppingBtn");
const checkoutPreviewView = document.getElementById("checkoutPreviewView");
const orderConfirmationView = document.getElementById("orderConfirmationView");
const checkoutItemsList = document.getElementById("checkoutItemsList");
const modalItemCount = document.getElementById("modalItemCount");
const modalTotalAmount = document.getElementById("modalTotalAmount");

const confirmOrderId = document.getElementById("confirmOrderId");
const confirmItemCount = document.getElementById("confirmItemCount");
const confirmTotalAmount = document.getElementById("confirmTotalAmount");
const confirmDate = document.getElementById("confirmDate");

const toastContainer = document.getElementById("toastContainer");
const currentYearEl = document.getElementById("currentYear");

/* ==========================================================================
   4. Helper Functions
   ========================================================================== */

/**
 * Formats a numeric price as USD currency (e.g. 89.99 -> "$89.99").
 */
function formatPrice(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

/**
 * Safely escapes HTML special characters to prevent broken markup.
 */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Finds a product object by its numeric ID.
 */
function getProductById(productId) {
  return products.find((item) => item.id === productId);
}

/**
 * Returns the quantity of a product currently in the cart.
 */
function getCartItemQuantity(productId) {
  const entry = cart.find((item) => item.id === productId);
  return entry ? entry.quantity : 0;
}

/**
 * Calculates total item count and total price from the current cart.
 */
function getCartTotals() {
  const totals = cart.reduce(
    (acc, entry) => {
      const product = getProductById(entry.id);
      if (!product) return acc;
      acc.totalItems += entry.quantity;
      acc.totalPrice += product.price * entry.quantity;
      return acc;
    },
    { totalItems: 0, totalPrice: 0 }
  );

  // Round to 2 decimal places to avoid floating-point artifacts
  totals.totalPrice = Math.round(totals.totalPrice * 100) / 100;
  return totals;
}

/**
 * Loads and validates cart data from LocalStorage.
 */
function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Keep only valid entries matching real products with positive integer quantities
    return parsed
      .map((entry) => ({
        id: Number(entry.id),
        quantity: Math.floor(Number(entry.quantity)),
      }))
      .filter(
        (entry) =>
          Number.isInteger(entry.id) &&
          entry.quantity > 0 &&
          Boolean(getProductById(entry.id))
      );
  } catch (error) {
    console.warn("Could not read cart from LocalStorage:", error);
    return [];
  }
}

/**
 * Saves current cart data to LocalStorage.
 */
function saveCartToStorage() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Could not save cart to LocalStorage:", error);
  }
}

/**
 * Shows a temporary toast notification in the bottom-right corner.
 */
function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.setAttribute("role", "status");
  toast.textContent = message;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("fade-out");
    setTimeout(() => toast.remove(), 260);
  }, 2400);
}

/**
 * Adds a quick pop animation to the navbar cart badge when updated.
 */
function animateCartBadge() {
  navCartCount.classList.remove("bump");
  // Trigger reflow so the CSS transition replays cleanly
  void navCartCount.offsetWidth;
  navCartCount.classList.add("bump");
  setTimeout(() => navCartCount.classList.remove("bump"), 220);
}

/* ==========================================================================
   5. Rendering Functions — Categories, Products & Cart
   ========================================================================== */

/**
 * Builds unique category filter buttons dynamically from the products array.
 */
function renderCategoryFilters() {
  const uniqueCategories = ["All", ...new Set(products.map((p) => p.category))];

  categoryFilters.innerHTML = uniqueCategories
    .map((category) => {
      const isActive = category === activeCategory;
      return `
        <button
          type="button"
          class="filter-btn ${isActive ? "active" : ""}"
          data-category="${escapeHtml(category)}"
          aria-pressed="${isActive}"
        >
          ${escapeHtml(category)}
        </button>
      `;
    })
    .join("");
}

/**
 * Filters products using the active category and search keyword.
 */
function getFilteredProducts() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    const matchesSearch =
      normalizedQuery === "" ||
      product.name.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });
}

/**
 * Renders the product cards dynamically inside #productGrid.
 */
function renderProducts() {
  const filtered = getFilteredProducts();
  const count = filtered.length;

  resultsCount.textContent =
    count === products.length
      ? `Showing all ${count} products`
      : `Showing ${count} of ${products.length} products`;

  if (count === 0) {
    productGrid.innerHTML = "";
    noProductsMessage.hidden = false;
    return;
  }

  noProductsMessage.hidden = true;

  productGrid.innerHTML = filtered
    .map((product) => {
      const qtyInCart = getCartItemQuantity(product.id);
      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-image-wrap">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.name)}"
              loading="lazy"
            />
            <span class="product-category-tag">${escapeHtml(product.category)}</span>
            ${
              qtyInCart > 0
                ? `<span class="product-in-cart-pill">In Cart: ${qtyInCart}</span>`
                : ""
            }
          </div>
          <div class="product-body">
            <h3 class="product-title">${escapeHtml(product.name)}</h3>
            <p class="product-description">${escapeHtml(product.description)}</p>
            <div class="product-footer">
              <span class="product-price">${formatPrice(product.price)}</span>
              <button
                type="button"
                class="btn btn-primary btn-add"
                data-action="add-to-cart"
                data-id="${product.id}"
                aria-label="Add ${escapeHtml(product.name)} to cart"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                Add to Cart
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/**
 * Renders the shopping cart items, empty state, summary card, and counters.
 */
function renderCart() {
  const { totalItems, totalPrice } = getCartTotals();

  // Sync live cart counts across the page
  navCartCount.textContent = String(totalItems);
  heroCartCount.textContent = String(totalItems);
  summaryItemCount.textContent = String(totalItems);
  summarySubtotal.textContent = formatPrice(totalPrice);
  summaryTotal.textContent = formatPrice(totalPrice);

  const isEmpty = cart.length === 0;
  emptyCartMessage.hidden = !isEmpty;
  cartItemsContainer.hidden = isEmpty;
  clearCartBtn.disabled = isEmpty;
  checkoutBtn.disabled = isEmpty;

  if (isEmpty) {
    cartItemsContainer.innerHTML = "";
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map((entry) => {
      const product = getProductById(entry.id);
      if (!product) return "";

      const lineSubtotal = product.price * entry.quantity;
      return `
        <article class="cart-item" data-cart-id="${product.id}">
          <img
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.name)}"
            class="cart-item-img"
          />
          <div class="cart-item-info">
            <span class="cart-item-category">${escapeHtml(product.category)}</span>
            <h3 class="cart-item-name">${escapeHtml(product.name)}</h3>
            <p class="cart-item-price">${formatPrice(product.price)} each</p>
          </div>
          <div class="cart-item-actions">
            <div class="qty-controls" role="group" aria-label="Quantity for ${escapeHtml(product.name)}">
              <button
                type="button"
                class="qty-btn"
                data-action="decrease"
                data-id="${product.id}"
                aria-label="Decrease quantity of ${escapeHtml(product.name)}"
              >
                &minus;
              </button>
              <span class="qty-value" aria-live="polite">${entry.quantity}</span>
              <button
                type="button"
                class="qty-btn"
                data-action="increase"
                data-id="${product.id}"
                aria-label="Increase quantity of ${escapeHtml(product.name)}"
              >
                +
              </button>
            </div>
            <strong class="cart-item-subtotal">${formatPrice(lineSubtotal)}</strong>
            <button
              type="button"
              class="btn-remove"
              data-action="remove"
              data-id="${product.id}"
              aria-label="Remove ${escapeHtml(product.name)} from cart"
              title="Remove item"
            >
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              </svg>
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

/**
 * Saves cart state and re-renders both cart and product cards.
 */
function syncCartUI(shouldAnimateBadge = false) {
  saveCartToStorage();
  renderCart();
  renderProducts();
  if (shouldAnimateBadge) {
    animateCartBadge();
  }
}

/* ==========================================================================
   6. Cart Actions
   ========================================================================== */

/**
 * Adds one unit of the given product to the cart.
 */
function addToCart(productId, triggerButton = null) {
  const product = getProductById(productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  syncCartUI(true);
  showToast(`Added "${product.name}" to your cart.`, "success");

  // Brief visual confirmation on the clicked button if present
  if (triggerButton) {
    const freshButton = productGrid.querySelector(
      `button[data-action="add-to-cart"][data-id="${productId}"]`
    );
    if (freshButton) {
      freshButton.classList.add("added");
      freshButton.textContent = "Added!";
      setTimeout(() => {
        if (freshButton.isConnected) {
          freshButton.classList.remove("added");
          freshButton.innerHTML = `
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            Add to Cart
          `;
        }
      }, 900);
    }
  }
}

/**
 * Adjusts the quantity of an item in the cart by delta (+1 or -1).
 * Removes the item if quantity reaches 0.
 */
function updateItemQuantity(productId, delta) {
  const entry = cart.find((item) => item.id === productId);
  if (!entry) return;

  const product = getProductById(productId);
  entry.quantity += delta;

  if (entry.quantity <= 0) {
    cart = cart.filter((item) => item.id !== productId);
    showToast(
      `Removed "${product ? product.name : "item"}" from your cart.`,
      "danger"
    );
  }

  syncCartUI(true);
}

/**
 * Removes a product completely from the cart.
 */
function removeFromCart(productId) {
  const product = getProductById(productId);
  cart = cart.filter((item) => item.id !== productId);
  syncCartUI(false);
  showToast(
    `Removed "${product ? product.name : "item"}" from your cart.`,
    "danger"
  );
}

/**
 * Removes all items from the cart.
 */
function clearCart() {
  if (cart.length === 0) return;
  cart = [];
  syncCartUI(false);
  showToast("Your shopping cart has been cleared.", "info");
}

/* ==========================================================================
   7. Checkout Preview Modal & Order Confirmation
   ========================================================================== */

/**
 * Generates a readable demo order ID (e.g. BC-2026-4821).
 */
function generateOrderId() {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `BC-${year}-${randomDigits}`;
}

/**
 * Opens the checkout preview modal populated with current cart items.
 */
function openCheckoutModal() {
  if (cart.length === 0) {
    showToast("Add at least one product before checking out.", "info");
    return;
  }

  const { totalItems, totalPrice } = getCartTotals();

  checkoutItemsList.innerHTML = cart
    .map((entry) => {
      const product = getProductById(entry.id);
      if (!product) return "";

      const lineTotal = product.price * entry.quantity;
      return `
        <div class="modal-item">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
          <div>
            <div class="modal-item-name">${escapeHtml(product.name)}</div>
            <div class="modal-item-meta">
              Qty: ${entry.quantity} &times; ${formatPrice(product.price)}
            </div>
          </div>
          <div class="modal-item-total">${formatPrice(lineTotal)}</div>
        </div>
      `;
    })
    .join("");

  modalItemCount.textContent = String(totalItems);
  modalTotalAmount.textContent = formatPrice(totalPrice);

  // Always show the preview step when opening
  checkoutPreviewView.hidden = false;
  orderConfirmationView.hidden = true;

  lastFocusedElement = document.activeElement;
  checkoutModal.hidden = false;
  document.body.classList.add("modal-open");
  closeModalBtn.focus();
}

/**
 * Closes the checkout modal and restores page scroll and focus.
 */
function closeCheckoutModal() {
  checkoutModal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

/**
 * Completes the simulated order and displays the confirmation message.
 */
function handlePlaceOrder() {
  const { totalItems, totalPrice } = getCartTotals();
  if (totalItems === 0) return;

  confirmOrderId.textContent = generateOrderId();
  confirmItemCount.textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"}`;
  confirmTotalAmount.textContent = formatPrice(totalPrice);
  confirmDate.textContent = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  // Switch modal to confirmation view
  checkoutPreviewView.hidden = true;
  orderConfirmationView.hidden = false;

  // Clear the cart after order confirmation
  cart = [];
  syncCartUI(false);
  showToast("Order placed successfully!", "success");
}

/* ==========================================================================
   8. Event Listeners
   ========================================================================== */

// Add to Cart clicks inside the product grid (event delegation)
productGrid.addEventListener("click", (event) => {
  const addBtn = event.target.closest('button[data-action="add-to-cart"]');
  if (!addBtn) return;

  const productId = Number(addBtn.dataset.id);
  addToCart(productId, addBtn);
});

// Quantity increase, decrease, and remove clicks inside the cart (event delegation)
cartItemsContainer.addEventListener("click", (event) => {
  const actionBtn = event.target.closest("button[data-action]");
  if (!actionBtn) return;

  const productId = Number(actionBtn.dataset.id);
  const action = actionBtn.dataset.action;

  if (action === "increase") {
    updateItemQuantity(productId, 1);
  } else if (action === "decrease") {
    updateItemQuantity(productId, -1);
  } else if (action === "remove") {
    removeFromCart(productId);
  }
});

// Category filter clicks
categoryFilters.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-category]");
  if (!btn) return;

  activeCategory = btn.dataset.category;
  renderCategoryFilters();
  renderProducts();
});

// Live search input
searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  clearSearchBtn.hidden = searchQuery.length === 0;
  renderProducts();
});

// Clear search button
clearSearchBtn.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  clearSearchBtn.hidden = true;
  searchInput.focus();
  renderProducts();
});

// Reset filters button (empty search state)
resetFiltersBtn.addEventListener("click", () => {
  activeCategory = "All";
  searchQuery = "";
  searchInput.value = "";
  clearSearchBtn.hidden = true;
  renderCategoryFilters();
  renderProducts();
});

// Clear cart button
clearCartBtn.addEventListener("click", clearCart);

// Checkout modal controls
checkoutBtn.addEventListener("click", openCheckoutModal);
closeModalBtn.addEventListener("click", closeCheckoutModal);
cancelCheckoutBtn.addEventListener("click", closeCheckoutModal);
placeOrderBtn.addEventListener("click", handlePlaceOrder);
continueShoppingBtn.addEventListener("click", () => {
  closeCheckoutModal();
  const productsSection = document.getElementById("products");
  if (productsSection) {
    productsSection.scrollIntoView({ behavior: "smooth" });
  }
});

// Close modal when clicking outside the dialog box
checkoutModal.addEventListener("click", (event) => {
  if (event.target === checkoutModal) {
    closeCheckoutModal();
  }
});

// Close modal or mobile menu with Escape key
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (!checkoutModal.hidden) {
    closeCheckoutModal();
  } else if (navLinksContainer.classList.contains("open")) {
    navLinksContainer.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.focus();
  }
});

// Mobile navigation toggle
navToggle.addEventListener("click", () => {
  const isOpen = navLinksContainer.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu when a nav link is selected
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinksContainer.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Sticky header subtle shadow + active nav link on scroll
function handleScroll() {
  siteHeader.classList.toggle("scrolled", window.scrollY > 12);

  const sections = document.querySelectorAll("main section[id]");
  const scrollPosition = window.scrollY + 140;
  const nearPageBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

  let currentSectionId = "home";
  if (nearPageBottom && sections.length > 0) {
    currentSectionId = sections[sections.length - 1].id;
  } else {
    sections.forEach((section) => {
      if (section.offsetTop <= scrollPosition) {
        currentSectionId = section.id;
      }
    });
  }

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.toggle("active", href === `#${currentSectionId}`);
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });

/* ==========================================================================
   9. App Initialization
   ========================================================================== */
function init() {
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  renderCategoryFilters();
  renderProducts();
  renderCart();
  handleScroll();
}

init();
