import { useEffect, useMemo, useReducer, useRef, useState, useCallback } from "react";
import {
  fetchProducts,
  searchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  imageAsFile,
} from "./api.js";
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

/* ------------------------------------------------------------------ */
/*  Add / edit product form                                            */
/* ------------------------------------------------------------------ */

// Your add and update endpoints both require the image part.
// If you later make it optional on the backend, set this to false.
const IMAGE_REQUIRED = true;
// Spring's default upload limit is 1 MB. If you raise spring.servlet.multipart.max-file-size, raise this too.
const MAX_IMAGE_MB = 1;

const EMPTY_FORM = {
  prodName: "",
  brand: "",
  category: "",
  desc: "",
  price: "",
  quantity: "",
  releaseDate: "",
  available: true,
};

const dateInputValue = (d) => (d && !Number.isNaN(d.getTime()) ? d.toISOString().slice(0, 10) : "");

const formFromProduct = (p) => ({
  prodName: p.name,
  brand: p.brand,
  category: p.category,
  desc: p.description,
  price: String(p.price),
  quantity: String(p.quantity),
  releaseDate: dateInputValue(p.releaseDate),
  available: p.available,
});

function ProductForm({ product, categories, onCancel, onSaved }) {
  const editing = Boolean(product);
  const hasExistingImage = editing && Boolean(product.imageUrl);

  const [form, setForm] = useState(() => (editing ? formFromProduct(product) : EMPTY_FORM));
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const set = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  function pickFile(e) {
    const f = e.target.files?.[0];
    if (!f) return setFile(null);
    if (!f.type.startsWith("image/")) {
      setError("Choose an image file such as JPG, PNG or WebP.");
      e.target.value = "";
      return;
    }
    if (f.size > MAX_IMAGE_MB * 1024 * 1024) {
      setError(`That image is larger than ${MAX_IMAGE_MB} MB. Choose a smaller one.`);
      e.target.value = "";
      return;
    }
    setError("");
    setFile(f);
  }

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const fields = {
        prodName: form.prodName.trim(),
        brand: form.brand.trim(),
        category: form.category.trim(),
        desc: form.desc.trim(),
        price: Number(form.price),
        quantity: Number(form.quantity),
        releaseDate: form.releaseDate || null,
        available: form.available,
      };

      if (editing) {
        // The update endpoint always expects an image, so keep the current one if none was chosen.
        const upload = file ?? (hasExistingImage ? await imageAsFile(product) : null);
        await updateProduct(product.id, { ...fields, prod_ID: product.id }, upload);
        onSaved(`Updated "${fields.prodName}".`);
      } else {
        const saved = await addProduct(fields, file);
        onSaved(`Added "${saved?.prodName ?? fields.prodName}" to the catalog.`);
      }
    } catch (err) {
      setError(err.message || "The product could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  const shownImage = preview || (hasExistingImage ? product.imageUrl : "");
  const imageNeeded = IMAGE_REQUIRED && !hasExistingImage;

  return (
    <form className="form" onSubmit={submit}>
      <header className="form__head">
        <h2>{editing ? "Edit product" : "Add a product"}</h2>
        <button type="button" className="icon-btn" onClick={onCancel} aria-label="Close">
          ×
        </button>
      </header>

      <div className="form__grid">
        <label className="field field--full">
          <span>Product name</span>
          <input required value={form.prodName} onChange={set("prodName")} placeholder="Wireless Mouse" />
        </label>

        <label className="field">
          <span>Brand</span>
          <input required value={form.brand} onChange={set("brand")} placeholder="Logitech" />
        </label>

        <label className="field">
          <span>Category</span>
          <input required list="category-options" value={form.category} onChange={set("category")} placeholder="Electronics" />
          <datalist id="category-options">
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </label>

        <label className="field field--full">
          <span>Description</span>
          <textarea rows="3" value={form.desc} onChange={set("desc")} placeholder="What is it and why would someone buy it?" />
        </label>

        <label className="field">
          <span>Price</span>
          <input required type="number" min="0" step="0.01" value={form.price} onChange={set("price")} placeholder="29.99" />
        </label>

        <label className="field">
          <span>Quantity in stock</span>
          <input required type="number" min="0" step="1" value={form.quantity} onChange={set("quantity")} placeholder="100" />
        </label>

        <label className="field">
          <span>Release date</span>
          <input type="date" value={form.releaseDate} onChange={set("releaseDate")} />
        </label>

        <label className="field field--check">
          <input type="checkbox" checked={form.available} onChange={set("available")} />
          <span>Available for sale</span>
        </label>

        <div className="field field--full">
          <span>Product image{imageNeeded ? "" : " (optional)"}</span>
          <div className="upload">
            <div className="upload__preview">
              {shownImage ? <img src={shownImage} alt="Product" /> : <span>No image</span>}
            </div>
            <div>
              <input type="file" accept="image/*" required={imageNeeded} onChange={pickFile} aria-label="Product image" />
              <p className="muted upload__hint">
                {hasExistingImage ? "Leave empty to keep the current image. " : ""}
                JPG, PNG or WebP, up to {MAX_IMAGE_MB} MB.
              </p>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <p className="form__error" role="alert">
          {error}
        </p>
      )}

      <footer className="form__foot">
        <button type="button" className="btn" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? "Saving..." : editing ? "Save changes" : "Save product"}
        </button>
      </footer>
    </form>
  );
}

function ProductFormDialog({ state, categories, onClose, onSaved }) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (state.open && !dlg.open) dlg.showModal();
    if (!state.open && dlg.open) dlg.close();
  }, [state.open]);

  // The form only exists while the dialog is open, so it starts fresh every time.
  return (
    <dialog ref={ref} className="dialog dialog--form" onClose={onClose}>
      {state.open && (
        <ProductForm
          key={state.product?.id ?? "new"}
          product={state.product}
          categories={categories}
          onCancel={onClose}
          onSaved={onSaved}
        />
      )}
    </dialog>
  );
}

/* ------------------------------------------------------------------ */
/*  Delete confirmation                                                */
/* ------------------------------------------------------------------ */

function DeleteDialog({ product, onClose, onDeleted }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (product && !dlg.open) {
      setError("");
      dlg.showModal();
    }
    if (!product && dlg.open) dlg.close();
  }, [product]);

  async function confirm() {
    setBusy(true);
    setError("");
    try {
      await deleteProduct(product.id);
      onDeleted(product);
    } catch (err) {
      setError(err.message || "The product could not be deleted.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog ref={ref} className="dialog dialog--confirm" onClose={onClose}>
      {product && (
        <div className="confirm">
          <h2>Delete this product?</h2>
          <p className="muted">
            "{product.name}" will be removed from the catalog. This can't be undone.
          </p>
          {error && (
            <p className="form__error form__error--flush" role="alert">
              {error}
            </p>
          )}
          <div className="confirm__actions">
            <button className="btn" onClick={onClose} disabled={busy}>
              Cancel
            </button>
            <button className="btn btn--danger" onClick={confirm} disabled={busy}>
              {busy ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

/* ------------------------------------------------------------------ */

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
  const [knownCategories, setKnownCategories] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [busy, setBusy] = useState(false); // true while a (re)load or search is in flight
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [inStockOnly, setInStockOnly] = useState(false);

  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [formState, setFormState] = useState({ open: false, product: null });
  const [deleting, setDeleting] = useState(null);
  const [toast, setToast] = useState("");
  const [cart, dispatch] = useReducer(cartReducer, undefined, loadCart);

  useEffect(() => saveCart(cart), [cart]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  // Wait until the user pauses typing before asking the server to search.
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(t);
  }, [query]);

  // Load everything, or the server-side search results when there is a search term.
  useEffect(() => {
    const ctrl = new AbortController();
    setBusy(true);
    const request = debounced ? searchProducts(debounced, ctrl.signal) : fetchProducts(ctrl.signal);
    request
      .then((list) => {
        setProducts(list);
        const names = list.map((p) => p.category);
        // A full load defines the category chips. A search only adds to them, so the chips don't jump around.
        setKnownCategories((prev) => Array.from(new Set(debounced ? [...prev, ...names] : names)).sort());
        setStatus("ready");
        setBusy(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message || "Something went wrong.");
        setStatus("error");
        setBusy(false);
      });
    return () => ctrl.abort();
  }, [reloadKey, debounced]);

  const categories = useMemo(() => ["All", ...knownCategories], [knownCategories]);

  // Text search happens on the server now; category, stock and sorting stay in the browser.
  const visible = useMemo(() => {
    let list = products.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (inStockOnly && (!p.available || p.quantity <= 0)) return false;
      return true;
    });
    const fn = SORTS[sort].fn;
    if (fn) list = [...list].sort(fn);
    return list;
  }, [products, category, sort, inStockOnly]);

  const qtyInCart = (id) => cart.find((i) => i.product.id === id)?.qty ?? 0;
  const cartCount = cart.reduce((n, i) => n + i.qty, 0);

  const addToCart = (product) => dispatch({ type: "add", product });
  const closeDialog = useCallback(() => setSelected(null), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const closeForm = useCallback(() => setFormState({ open: false, product: null }), []);
  const closeDelete = useCallback(() => setDeleting(null), []);

  const openAdd = () => setFormState({ open: true, product: null });
  const openEdit = (product) => setFormState({ open: true, product });

  const resetFilters = () => {
    setQuery("");
    setDebounced("");
    setCategory("All");
    setInStockOnly(false);
  };

  const handleSaved = (message) => {
    closeForm();
    setToast(message);
    setReloadKey((k) => k + 1);
  };

  const handleDeleted = (product) => {
    setDeleting(null);
    dispatch({ type: "remove", id: product.id });
    setToast(`Deleted "${product.name}".`);
    setReloadKey((k) => k + 1);
  };

  const retry = () => {
    setStatus("loading");
    setReloadKey((k) => k + 1);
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
            <button className="btn btn--primary btn--small" onClick={openAdd}>
              + Add product
            </button>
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
            <h2>{debounced ? "The search failed" : "We couldn't load the products"}</h2>
            <p>{error}</p>
            <p className="muted">
              Check that the Spring Boot app is running on port 8080 and look at the IntelliJ console for the
              exact error.
            </p>
            <button className="btn btn--primary" onClick={retry}>
              Try again
            </button>
          </div>
        )}

        {status === "ready" && (
          <>
            <p className="count" aria-live="polite">
              {visible.length} {visible.length === 1 ? "product" : "products"}
              {debounced && <> matching “{debounced}”</>}
            </p>
            {visible.length === 0 ? (
              <div className="notice">
                {debounced ? (
                  <>
                    <h2>No products found</h2>
                    <p className="muted">Nothing matched “{debounced}”. Try another word.</p>
                    <button className="btn" onClick={resetFilters}>
                      Clear search
                    </button>
                  </>
                ) : products.length === 0 ? (
                  <>
                    <h2>The catalog is empty</h2>
                    <p className="muted">Add your first product to get started.</p>
                    <button className="btn btn--primary" onClick={openAdd}>
                      + Add product
                    </button>
                  </>
                ) : (
                  <>
                    <h2>No products match</h2>
                    <p className="muted">Try a different category, or clear the filters.</p>
                    <button className="btn" onClick={resetFilters}>
                      Clear filters
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className={`grid ${busy ? "grid--busy" : ""}`}>
                {visible.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    inCart={qtyInCart(p.id)}
                    onOpen={setSelected}
                    onAdd={addToCart}
                    onEdit={openEdit}
                    onDelete={setDeleting}
                  />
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

      <ProductFormDialog state={formState} categories={knownCategories} onClose={closeForm} onSaved={handleSaved} />

      <DeleteDialog product={deleting} onClose={closeDelete} onDeleted={handleDeleted} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={closeCart}
        onQty={(id, qty) => dispatch({ type: "setQty", id, qty })}
        onRemove={(id) => dispatch({ type: "remove", id })}
        onClear={() => dispatch({ type: "clear" })}
      />

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
