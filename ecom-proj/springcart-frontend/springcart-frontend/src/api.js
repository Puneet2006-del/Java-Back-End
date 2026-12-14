// Base URL of the Spring Boot API. In development "/api" is proxied by Vite (see vite.config.js).
const BASE = import.meta.env.VITE_API_URL ?? "/api";

// Your Product entity serializes as: prod_ID, prodName, desc, brand, price,
// category, releaseDate, available, quantity. We map it to cleaner names once,
// here, so the rest of the app never depends on the backend's field spelling.
function normalize(p) {
  return {
    id: p.prod_ID ?? p.prodID ?? p.prodId ?? p.id,
    name: p.prodName ?? p.name ?? "Unnamed product",
    description: p.desc ?? p.description ?? "",
    brand: p.brand ?? "",
    price: Number(p.price ?? 0),
    category: p.category ?? "Other",
    releaseDate: p.releaseDate ? new Date(p.releaseDate) : null,
    available: Boolean(p.available),
    quantity: Number(p.quantity ?? 0),
  };
}

export async function fetchProducts(signal) {
  const res = await fetch(`${BASE}/products`, { signal });
  if (!res.ok) throw new Error(`The server answered with status ${res.status}.`);
  const data = await res.json();
  if (!Array.isArray(data)) throw new Error("Unexpected response from /products.");
  return data.map(normalize);
}
