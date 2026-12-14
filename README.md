# Paradise Nursery Shopping Application (e-plantShopping)

Paradise Nursery is a front-end e-commerce application for buying indoor plants. Shoppers can read about the company, browse plants by category and manage a shopping cart whose totals update as they go.

It is built with React, Redux Toolkit and Vite.

## Features

- **Landing page** with the company name, an About Us section, a background image and a **Get Started** button.
- **Product catalog** with 18 plants in three categories: Air Purifying, Aromatic Fragrant and Low Maintenance.
- **Product cards** with an image, name, price, description and an **Add to Cart** button that is disabled once the plant is in the cart.
- **Fixed navigation bar** with Home, Plants and a cart icon showing the total number of items.
- **Shopping cart** with unit prices, a subtotal per plant, the total cart amount, quantity controls and a Delete button.
- **Continue Shopping** returns to the catalog. **Checkout** shows a "Coming Soon" message.

Cart contents are held in memory, so they reset when the page is reloaded.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/vdelahoz7/e-plantShopping.git
cd e-plantShopping
npm install
npm run dev
```

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

| File | Purpose |
| --- | --- |
| `src/App.jsx` | Landing page and switch to the product list |
| `src/AboutUs.jsx` | Company story, mission and value proposition |
| `src/ProductList.jsx` | Navigation bar and plant catalog |
| `src/CartItem.jsx` | Shopping cart view |
| `src/CartSlice.jsx` | Redux slice with `addItem`, `removeItem` and `updateQuantity` |
| `src/store.js` | Redux store |

## Image credits

Photographs are loaded from [Wikimedia Commons](https://commons.wikimedia.org/) and remain under the licenses stated on their respective file pages.
