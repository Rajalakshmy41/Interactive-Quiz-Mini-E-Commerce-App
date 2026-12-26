# BlueCart — Interactive Mini E-Commerce Web Application

**Internship Project 05** — A polished, responsive, beginner-friendly mini online shopping application built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**. Products are rendered dynamically from JavaScript objects, and the shopping cart persists automatically using browser **LocalStorage**—with zero backend services or paid APIs required.

---

## Key Features

### Home Page & Navigation
- Sticky navigation bar with **Home**, **Products**, **Cart** (with live item count badge), and **About** links.
- Responsive mobile hamburger menu for tablet and smartphone screens.
- Modern blue-and-white hero section with store highlights and featured product preview cards.
- Smooth scroll navigation with active section highlighting.

### Dynamic Product Catalog
- **10 sample products** across **4 categories** (`Audio`, `Wearables`, `Accessories`, and `Lifestyle`).
- Every product object contains:
  - `id` (Product ID)
  - `name` (Product name)
  - `image` (Local SVG studio illustration in `images/`)
  - `description` (Product description)
  - `price` (Product price)
  - `category` (Product category)
- Dynamic **Add to Cart** button on every card with instant visual feedback (`Added!`) and a live **`In Cart: X`** badge.

### Search & Category Filtering
- Real-time **search by product name** with a one-click clear (`×`) button.
- Dynamic **category filter buttons** generated automatically from the catalog data (`All`, `Audio`, `Wearables`, `Accessories`, `Lifestyle`).
- Live results counter (`Showing X of 10 products`) and a friendly empty-search message with a **Reset Filters** button.

### Shopping Cart (with LocalStorage Persistence)
- Add products to the cart from anywhere in the catalog.
- **Increase (`+`)** or **decrease (`−`)** item quantities (automatically removes an item when its quantity reaches `0`).
- **Remove** individual products or click **Clear Cart** to empty the entire bag.
- Automatic real-time calculation of:
  - Total number of items (synced across the navbar, hero button, and summary card)
  - Individual line subtotals (`quantity × unit price`)
  - Total cart price
- Displays a clean **empty cart message** when no items are added.
- Automatically saves and restores cart data using browser **`localStorage`** so items remain after refreshing the page.

### Checkout Preview Modal
- Accessible checkout preview dialog (`role="dialog"`, `aria-modal="true"`) supporting backdrop click and `Escape` key dismissal.
- Displays all selected products, thumbnails, quantities, individual prices, line subtotals, total item count, and total amount.
- **Place Order** transitions to an **Order Confirmation** view with a generated demo order ID (e.g., `BC-2026-4821`), item count, total amount, and order date.
- Clears the cart and LocalStorage cleanly after confirmation.
- **Demo only** — no real payment processing is integrated.

---

## Tech Stack

- **HTML5** — Semantic page layout and accessible markup
- **CSS3** — Custom properties, Flexbox, CSS Grid, responsive media queries, transitions, and modal/toast animations
- **Vanilla JavaScript (ES6+)** — Dynamic DOM rendering, event delegation, search/filter logic, cart calculations, and state management
- **LocalStorage API** — Client-side persistence across page reloads
- **Local SVG Product Illustrations** — Crisp, lightweight, offline-ready visuals (no external image links that could break)

---

## Project Structure

```text
Interactive Quiz  Mini E-Commerce App_IC/
├── index.html          # Main HTML5 structure, sections & checkout modal
├── style.css           # Responsive blue-and-white CSS3 stylesheet
├── script.js           # Product data, cart logic, search, filters & modal
├── README.md           # Project documentation & testing checklist
└── images/             # Offline-ready studio SVG product illustrations
    ├── headphones.svg
    ├── speaker.svg
    ├── earbuds.svg
    ├── smartwatch.svg
    ├── fitness-band.svg
    ├── power-bank.svg
    ├── laptop-stand.svg
    ├── wireless-mouse.svg
    ├── backpack.svg
    └── desk-lamp.svg
```

---

## Sample Product Catalog

| ID | Product Name | Category | Price |
|---:|---|---|---:|
| 1 | AeroSound Wireless Headphones | Audio | $89.99 |
| 2 | PulseMini Bluetooth Speaker | Audio | $49.99 |
| 3 | ClearPod Studio Earbuds | Audio | $59.99 |
| 4 | ChronoFit Smart Watch | Wearables | $129.99 |
| 5 | StrideTrack Fitness Band | Wearables | $39.99 |
| 6 | VoltMax Power Bank 20000mAh | Accessories | $34.99 |
| 7 | SkyDock Laptop Stand | Accessories | $44.99 |
| 8 | SwiftGlide Wireless Mouse | Accessories | $29.99 |
| 9 | UrbanPack Tech Backpack | Lifestyle | $64.99 |
| 10 | LumiDesk LED Smart Lamp | Lifestyle | $54.99 |

---

## How to Run the Application

### Option 1: Open Directly in Your Browser (Fastest)
1. Open the project folder in File Explorer.
2. Double-click **`index.html`**.
3. The application launches immediately in your default browser — no installation or build step needed.

### Option 2: Using VS Code Live Server (Recommended for Development)
1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension if you don't already have it.
3. Right-click **`index.html`** and select **Open with Live Server**.
4. Your browser will open `http://127.0.0.1:5500/index.html` with live reload enabled.

### Option 3: Using Python's Built-in HTTP Server
From inside the project folder, run:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

---

## Functional Testing Checklist

Use this checklist to verify every requirement in your browser:

1. **Homepage loads successfully** — Navbar, hero section, welcome text, featured showcase cards, and footer render cleanly.
2. **All 10 products display correctly** — Each card shows its image, category badge, name, description, price, and Add to Cart button.
3. **Add to Cart works** — Clicking **Add to Cart** adds the item, updates the card's `In Cart` pill, animates the navbar badge, and shows a toast notification.
4. **Quantity controls work** — Clicking **`+`** increases quantity and **`−`** decreases quantity (removing the item automatically when it reaches `0`).
5. **Remove from Cart works** — Clicking the trash icon removes that product immediately and updates totals.
6. **Cart item count updates correctly** — Navbar badge, hero `View Cart (N)` button, and Order Summary `Total Items` always stay in sync.
7. **Total price calculates correctly** — Line subtotals and the overall total match `sum(price × quantity)` rounded to 2 decimal places.
8. **Search and category filters work** — Typing in the search bar filters by name in real time; category pills filter correctly; both work together; **Reset Filters** restores all products.
9. **Cart persists after refresh** — Refreshing the browser restores all saved items and quantities from `localStorage` (`bluecart_shopping_cart_v1`).
10. **Checkout modal opens correctly** — Clicking **Proceed to Checkout** opens the preview modal showing each selected product, quantity, unit price, line total, and total amount.
11. **Order confirmation works** — Clicking **Place Order** displays the confirmation view with an Order ID, clears the cart, and persists the empty state to `localStorage`.
12. **Responsive on mobile and desktop** — Resize your browser window (or use DevTools Device Toolbar) to verify the mobile hamburger menu, single-column product cards, stacked cart controls, and modal layout.

---

## Browser Compatibility

Works smoothly in all modern browsers:
- Google Chrome / Microsoft Edge / Brave
- Mozilla Firefox
- Safari (desktop & mobile)

---

## Note on Payment Processing

This application is strictly a **frontend demonstration project** for Internship Project 05. Placing an order generates a simulated Order ID and clears the cart without connecting to any payment gateway or storing personal payment information.

---

## Possible Future Enhancements

- Add a product quick-view modal with detailed specifications.
- Add price sorting (`Low to High`, `High to Low`, `Name A–Z`).
- Add a wishlist / favorites feature saved in `localStorage`.
- Save past demo orders to an **Order History** section.
- Add a light / dark mode theme toggle.
