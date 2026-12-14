import { useEffect, useMemo, useReducer, useState, useCallback } from "react";
import { fetchProducts } from "./api.js";
import { cartReducer, loadCart, saveCart } from "./cartReducer.js";
import ProductCard from "./components/ProductCard.jsx";
import ProductDialog from "./components/ProductDialog.jsx";
import CartDrawer from "./components/CartDrawer.jsx";

const SORTS = {
  featured: { label: "Featured", fn: null },
  priceAsc: { label: "Price: low to high", fn: (a, b) => a.price - b.price },
  priceDesc: { label: "Price: high to low", fn: (a, b) => b.price - a.price },
  name: { label: "Name: A to Z", fn: (a, b) => a.name.localeCompare(b.name) },
  newest: { label: "Newest first", fn: (a, b) => (b.releaseDate?.getTime() ?? 0) - (a.releaseDate?.getTime() ?? 0) },
};

function Logo() {
  return (
    <svg className="logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <path
        d="M6 9c6-4 14-4 20 0M6 15c6-4 14-4 20 0M6 21c6-4 14-4 20 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [inStockOnly, setInStockOnly] = useState(false);

  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, dispatch] = useReducer(cartReducer, undefined, loadCart);

  useEffect(() => saveCart(cart), [cart]);

  useEffect(() => {
    const ctrl = new AbortController();
    setStatus("loading");
    fetchProducts(ctrl.signal)
      .then((list) => {
        setProducts(list);
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message || "Something went wrong.");
        setStatus("error");
      });
    return () => ctrl.abort();
  }, [reloadKey]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category))).sort()],
    [products]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (inStockOnly && (!p.available || p.quantity <= 0)) return false;
      if (!q) return true;
      return [p.name, p.brand, p.category, p.description].some((f) => f.toLowerCase().includes(q));
    });
    const fn = SORTS[sort].fn;
    if (fn) list = [...list].sort(fn);
    return list;
  }, [products, query, category, sort, inStockOnly]);

  const qtyInCart = (id) => cart.find((i) => i.product.id === id)?.qty ?? 0;
  const cartCount = cart.reduce((n, i) => n + i.qty, 0);

  const addToCart = (product) => dispatch({ type: "add", product });
  const closeDialog = useCallback(() => setSelected(null), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setInStockOnly(false);
  };

  return (
    <>
      <header className="top">
        <div className="wrap top__row">
          <a className="brand" href="/">
            <Logo />
            <span>SpringCart</span>
          </a>

          <label className="search">
            <span className="sr-only">Search products</span>
            <input
              type="search"
              placeholder="Search by name, brand or category"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <button className="btn btn--cart" onClick={() => setCartOpen(true)}>
            Cart
            <span className="badge" aria-label={`${cartCount} items in cart`}>
              {cartCount}
            </span>
          </button>
        </div>
      </header>

      <main className="wrap">
        <section className="controls" aria-label="Filters">
          <div className="chips" role="group" aria-label="Category">
            {categories.map((c) => (
              <button
                key={c}
                className={`chip ${c === category ? "chip--on" : ""}`}
                aria-pressed={c === category}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="controls__right">
            <label className="check">
              <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />
              In stock only
            </label>
            <label className="select">
              <span className="sr-only">Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                {Object.entries(SORTS).map(([key, s]) => (
                  <option key={key} value={key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {status === "loading" && (
          <div className="grid" aria-busy="true" aria-label="Loading products">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="card card--skeleton" />
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="notice" role="alert">
            <h2>We couldn't load the products</h2>
            <p>{error}</p>
            <p className="muted">
              Check that the Spring Boot app is running on port 8080 and that
              http://localhost:8080/api/products returns JSON.
            </p>
            <button className="btn btn--primary" onClick={() => setReloadKey((k) => k + 1)}>
              Try again
            </button>
          </div>
        )}

        {status === "ready" && (
          <>
            <p className="count" aria-live="polite">
              {visible.length} of {products.length} products
            </p>
            {visible.length === 0 ? (
              <div className="notice">
                <h2>No products match</h2>
                <p className="muted">Try a different search, or clear the filters.</p>
                <button className="btn" onClick={resetFilters}>
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid">
                {visible.map((p) => (
                  <ProductCard key={p.id} product={p} inCart={qtyInCart(p.id)} onOpen={setSelected} onAdd={addToCart} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <ProductDialog
        product={selected}
        inCart={selected ? qtyInCart(selected.id) : 0}
        onClose={closeDialog}
        onAdd={addToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={closeCart}
        onQty={(id, qty) => dispatch({ type: "setQty", id, qty })}
        onRemove={(id) => dispatch({ type: "remove", id })}
        onClear={() => dispatch({ type: "clear" })}
      />
    </>
  );
}
