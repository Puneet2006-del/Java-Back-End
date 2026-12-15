// Base URL of the Spring Boot API. In development "/api" is proxied by Vite (see vite.config.js).
const BASE = import.meta.env.VITE_API_URL ?? "/api";

// Browsers cache images by URL. After an update we change this stamp so the new picture is fetched.
let imageStamp = 0;
export const bumpImageCache = () => {
  imageStamp = Date.now();
};

// Your Product entity serializes as: prod_ID, prodName, desc, brand, price,
// category, releaseDate, available, quantity, imageName, imageType.
// We map it to cleaner names once, here, so the rest of the app never depends on the backend's spelling.
function normalize(p) {
  const id = p.prod_ID ?? p.prodID ?? p.prodId ?? p.id;
  // The list JSON does not carry the image bytes; it only tells us whether one exists.
  // The picture itself is served by GET /api/product/{id}/image.
  const hasImage = Boolean(p.imageName || p.imageType);
  return {
    id,
    imageUrl: hasImage ? `${BASE}/product/${id}/image${imageStamp ? `?v=${imageStamp}` : ""}` : null,
    imageName: p.imageName ?? "image",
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

// Turns a failed response into a readable message (Spring sends plain text or a JSON error body).
async function errorFrom(res) {
  const text = await res.text().catch(() => "");
  try {
    const json = JSON.parse(text);
    return json.message || json.error || `The server answered with status ${res.status}.`;
  } catch {
    return text || `The server answered with status ${res.status}.`;
  }
}

async function readList(res) {
  if (!res.ok) throw new Error(await errorFrom(res));
  const data = await res.json();
  if (!Array.isArray(data)) throw new Error("Unexpected response from the server.");
  return data.map(normalize);
}

// GET /api/products
export async function fetchProducts(signal) {
  return readList(await fetch(`${BASE}/products`, { signal }));
}

// GET /api/products/keyword?keyword=...
export async function searchProducts(keyword, signal) {
  return readList(await fetch(`${BASE}/products/keyword?keyword=${encodeURIComponent(keyword)}`, { signal }));
}

// Multipart body with the two parts your controller expects:
//   "product"   -> the product fields as JSON (this part must be sent as application/json)
//   "imageFile" -> the image file
// Do NOT set a Content-Type header yourself; the browser adds it together with the boundary.
function buildForm(fields, imageFile) {
  const body = new FormData();
  body.append("product", new Blob([JSON.stringify(fields)], { type: "application/json" }));
  if (imageFile) body.append("imageFile", imageFile);
  return body;
}

// POST /api/product
export async function addProduct(fields, imageFile) {
  const res = await fetch(`${BASE}/product`, { method: "POST", body: buildForm(fields, imageFile) });
  if (!res.ok) throw new Error(await errorFrom(res));
  return res.json();
}

// PUT /api/product/{id}  (your backend answers with the plain text "Updated")
export async function updateProduct(id, fields, imageFile) {
  const res = await fetch(`${BASE}/product/${id}`, { method: "PUT", body: buildForm(fields, imageFile) });
  if (!res.ok) throw new Error(await errorFrom(res));
  bumpImageCache();
  return res.text();
}

// DELETE /api/product/{id}
// Your controller answers 200 with "Product Not Found" when the id does not exist, so we check the text too.
export async function deleteProduct(id) {
  const res = await fetch(`${BASE}/product/${id}`, { method: "DELETE" });
  const text = await res.text().catch(() => "");
  if (!res.ok || /not found/i.test(text)) {
    throw new Error(text || `The server answered with status ${res.status}.`);
  }
  return text;
}

// The update endpoint requires an image part. When the user edits a product without choosing
// a new picture, we download the current one and send it back unchanged.
export async function imageAsFile(product) {
  const res = await fetch(product.imageUrl);
  if (!res.ok) throw new Error("Could not read the current image. Please choose an image to upload.");
  const blob = await res.blob();
  return new File([blob], product.imageName || "image", { type: blob.type });
}
