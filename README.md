## ReactJS Shopping Cart

A simple e‑commerce shopping cart application built with React (JavaScript) to demonstrate state management, global context, routing, and basic UI/UX patterns.

### Features

- *Product List*
  - 10 sample products with name, price, image, quantity available, and category
  - Filter products by *category* and *max price*
  - Product images stored locally in src/assets/products

- *Shopping Cart*
  - Add to cart from the product list
  - Remove items from cart
  - Update quantity using +/- buttons or by typing
  - Per‑item total and *running cart total*
  - Cart state stored in *localStorage* (persists on refresh)

- *Navigation*
  - React Router with two pages:
    - / – Products
    - /cart – Cart

- *Bonus / Extras*
  - Image lightbox: click a product image to see a large image card with details
  - Mock checkout button that shows a confirmation message
  - Responsive, modern UI with custom styling

---
## Getting Started

### Prerequisites

- *Node.js* (recommended: ≥ 18)
- *npm* (comes with Node)

Check versions:

node -v
npm -v### Install dependencies

From the project root (where package.json is):

cd shopping-cart-app
npm install### Run the development server

npm startThen open your browser at:

http://localhost:3000 The page will reload automatically when you edit source files.

### Build for production

npm run buildThis creates an optimized production build in the build folder.

### Run tests (optional)

npm testRuns tests in watch mode using React Testing Library / Jest.

---
## Project Structure (key files)

- src/App.jsx – main app layout and routes
- src/index.jsx – React entry point and router setup
- src/CartContext.jsx – global cart state using React Context
- src/components/ProductList.jsx – product listing, filters, image modal
- src/components/Cart.jsx – cart UI and quantity controls
- src/assets/products/ – product images
- src/App.css – main styling

---

## Notes

- If images do not appear, ensure the filenames in src/components/ProductList.jsx match the image files in src/assets/products.
- This project was demonstrating:
  - React state (useState)
  - Context API for global cart state
  - Dynamic total calculation
  - Basic routing and UI/UX best practices.
