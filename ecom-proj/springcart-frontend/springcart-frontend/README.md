# SpringCart frontend (React + Vite)

Storefront UI for the `ecom-proj` Spring Boot backend.

## Run it

1. Start the backend (port 8080). Check that http://localhost:8080/api/products returns JSON.
2. In this folder:

   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:5173

## What it does today

- Loads products from `GET /api/products`
- Search, category filter, "in stock only", and sorting (all in the browser)
- Product details dialog
- Cart with quantity limits based on stock (kept in the browser's localStorage)


