const STORAGE_KEY = "springcart.cart";

export function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCart(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable: the cart just won't persist */
  }
}

// items: [{ product, qty }]
export function cartReducer(items, action) {
  switch (action.type) {
    case "add": {
      const { product } = action;
      const found = items.find((i) => i.product.id === product.id);
      if (!found) return [...items, { product, qty: 1 }];
      return items.map((i) =>
        i.product.id === product.id
          ? { ...i, product, qty: Math.min(i.qty + 1, product.quantity) }
          : i
      );
    }
    case "setQty": {
      return items
        .map((i) =>
          i.product.id === action.id
            ? { ...i, qty: Math.max(0, Math.min(action.qty, i.product.quantity)) }
            : i
        )
        .filter((i) => i.qty > 0);
    }
    case "remove":
      return items.filter((i) => i.product.id !== action.id);
    case "clear":
      return [];
    default:
      return items;
  }
}
