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

Checkout is disabled until the backend has an orders endpoint.

## Things you may want to change

- Currency: `CURRENCY` in `src/utils.js` (for example "INR")
- Backend field names: `normalize()` in `src/api.js` is the only place that knows them
- Production: set `VITE_API_URL` (see `.env.example`) or add `@CrossOrigin` to the controller
