# Paradise Nursery 🌿

Paradise Nursery is a responsive online houseplant shop built with React, Vite, React Router, Redux Toolkit, and React Redux.

## Project overview

Customers can explore indoor plants by category, add plants to a shopping cart, adjust quantities, remove products, and view automatically calculated totals.

## Main features

- Landing page with the Paradise Nursery brand and a **Get Started** call to action.
- About Us page describing the company.
- Product catalogue with three categories and six unique plants in each category.
- Product thumbnails, names, prices, and descriptions.
- Add-to-cart buttons that become disabled after adding a product.
- Shared navigation with Home, Plants, and Cart links.
- Live cart item count in the navigation bar.
- Redux Toolkit cart state with `addItem`, `removeItem`, and `updateQuantity` reducers.
- Cart line totals, order total, quantity controls, delete buttons, and continue-shopping navigation.
- Checkout button with a “Coming Soon” confirmation.
- Responsive layout for desktop, tablet, and mobile.

## Technology stack

- React 18
- Vite
- Redux Toolkit
- React Redux
- React Router
- Lucide React icons

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Main submission files

- `src/App.jsx`
- `src/App.css`
- `src/components/AboutUs.jsx`
- `src/features/cart/CartSlice.jsx`
- `src/components/ProductList.jsx`
- `src/components/CartItem.jsx`

## Notes

Product photographs are loaded from Unsplash image URLs and therefore require an internet connection. Prices are sample catalogue prices for this course project.
