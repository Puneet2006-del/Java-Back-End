const base = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

export const productId = (product) => product.prod_ID ?? product.prod_id;
export const imageUrl = (id) => `${base}/product/${id}/image`;

async function request(path, options) {
  const response = await fetch(base + path, options);
  if (!response.ok) throw new Error(`The server returned HTTP ${response.status}.`);
  return response;
}

export async function listProducts(query, signal) {
  const path = query ? '/products/keyword?' + new URLSearchParams({ keyword: query }) : '/products';
  return (await request(path, { signal })).json();
}

export async function getProduct(id) {
  return (await request(`/products/${id}`)).json();
}

export async function saveProduct(product, file, original) {
  const id = original ? productId(original) : null;
  const data = new FormData();
  if (!file && original?.imageName) {
    const response = await request(`/product/${id}/image`);
    file = new File([await response.blob()], original.imageName, {
      type: original.imageType || response.headers.get('Content-Type') || 'application/octet-stream',
    });
  }
  if (!file) throw new Error('Choose an image for this product.');
  // The backend saves the body directly and does not copy the ID from the PUT URL.
  const payload = original ? { ...product, prod_ID: id } : product;
  data.append('product', new Blob([JSON.stringify(payload)], { type: 'application/json' }));
  data.append('imageFile', file);
  await request(original ? `/product/${id}` : '/product', {
    method: original ? 'PUT' : 'POST',
    body: data,
  });
}

export async function deleteProduct(id) {
  const response = await request(`/product/${id}`, { method: 'DELETE' });
  if ((await response.text()).trim() !== 'Deleted') {
    throw new Error('This product may have already been removed.');
  }
}
