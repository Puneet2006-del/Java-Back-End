import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { deleteProduct, getProduct, imageUrl, listProducts, productId, saveProduct } from './api';
import './styles.css';

const money = new Intl.NumberFormat('en', {
  style: 'currency',
  currency: import.meta.env.VITE_CURRENCY || 'USD',
});
const empty = { prodName: '', brand: '', category: '', desc: '', price: '', quantity: '', releaseDate: '', available: true };

function ProductImage({ product, revision }) {
  const [failed, setFailed] = useState(false);
  return <div className="product-image">
    {product.imageName && !failed
      ? <img src={imageUrl(productId(product)) + '?v=' + revision} alt={product.prodName} loading="lazy" onError={() => setFailed(true)} />
      : <span className="placeholder" aria-label="No product image">{(product.prodName || 'P').slice(0, 1)}</span>}
  </div>;
}

function Modal({ title, onClose, children }) {
  const ref = useRef();
  useEffect(() => { ref.current.showModal(); }, []);
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); onClose(); }}>
    <header className="dialog-heading"><h2 id="dialog-title">{title}</h2>
      <button className="quiet" aria-label="Close dialog" onClick={onClose}>×</button></header>
    {children}
  </dialog>;
}

function ProductForm({ original, busy, onSave }) {
  const [form, setForm] = useState(() => original ? {
    ...empty,
    ...Object.fromEntries(Object.keys(empty).map((key) => [key, original[key] ?? empty[key]])),
    releaseDate: original.releaseDate?.slice(0, 10) || '',
  } : empty);
  const [file, setFile] = useState(null);
  function field(key, label, attributes = {}) {
    return <label>{label}<input {...attributes} value={form[key]} required
      onChange={(event) => setForm({ ...form, [key]: event.target.value })} /></label>;
  }
  return <form className="product-form" onSubmit={(event) => {
    event.preventDefault();
    onSave({ ...form, price: Number(form.price), quantity: Number(form.quantity) }, file);
  }}>
    <div className="fields">
      {field('prodName', 'Product name')}
      {field('brand', 'Brand')}
      {field('category', 'Category')}
      {field('releaseDate', 'Release date', { type: 'date' })}
      {field('price', 'Price', { type: 'number', min: 0, step: '0.01' })}
      {field('quantity', 'Stock quantity', { type: 'number', min: 0, max: 2147483647, step: 1 })}
    </div>
    <label>Description<textarea required rows="3" value={form.desc} onChange={(event) => setForm({ ...form, desc: event.target.value })} /></label>
    <label>{original?.imageName ? 'Replace image (optional)' : 'Product image'}
      <input type="file" accept="image/*" required={!original?.imageName} onChange={(event) => setFile(event.target.files[0] || null)} />
    </label>
    <label className="check"><input type="checkbox" checked={form.available} onChange={(event) => setForm({ ...form, available: event.target.checked })} /> Available for sale</label>
    <button className="primary" disabled={busy}>{busy ? 'Saving…' : 'Save product'}</button>
  </form>;
}

function App() {
  const [products, setProducts] = useState([]);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dialog, setDialog] = useState(null);
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [manage, setManage] = useState(false);
  const detailRequest = useRef(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    listProducts(query, controller.signal).then((items) => {
      if (!controller.signal.aborted) setProducts(items);
    }).catch((err) => {
      if (!controller.signal.aborted) setError(err instanceof TypeError
        ? 'Could not connect to the product API. Check that Spring Boot is running.'
        : 'Could not load products. ' + err.message);
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [query, revision]);

  const categories = [...new Set(products.map((product) => product.category).filter(Boolean))].sort();
  const activeCategory = categories.includes(category) ? category : '';
  const visible = activeCategory ? products.filter((product) => product.category === activeCategory) : products;

  function show(next) {
    detailRequest.current += 1;
    setActionError('');
    setDialog(next);
  }

  async function details(product) {
    show({ type: 'detail', product });
    const current = detailRequest.current;
    try {
      const fresh = await getProduct(productId(product));
      if (detailRequest.current === current) setDialog({ type: 'detail', product: fresh });
    } catch {
      // The catalog already contains the fields used by the detail view.
    }
  }

  async function mutate(action, message) {
    setBusy(true);
    setActionError('');
    setNotice('');
    try {
      await action();
      show(null);
      setNotice(message);
      setRevision((value) => value + 1);
    } catch (err) {
      setActionError(err instanceof TypeError ? 'Could not reach the backend. Check your connection and try again.' : err.message);
    } finally {
      setBusy(false);
    }
  }

  function search(event) {
    event.preventDefault();
    setCategory('');
    setQuery(draft.trim());
  }

  function resetSearch() {
    setDraft('');
    setCategory('');
    setQuery('');
  }

  return <>
    <header className="topbar">
      <div className="shell topbar-inner">
        <a className="wordmark" href="./" aria-label="SpringCart home"><span className="mark" aria-hidden="true">S</span>SpringCart</a>
        <button className="secondary" aria-pressed={manage} onClick={() => { setManage(!manage); setNotice(''); }}>
          {manage ? 'View storefront' : 'Manage inventory'}
        </button>
      </div>
    </header>
    <main className="shell">
      <section className="hero">
        <h1>{manage ? 'Inventory' : 'Shop the catalog'}</h1>
        <p>{manage ? 'Add products, update stock, and edit listings.' : 'Explore products, check availability, and see the details.'}</p>
        {manage && <button className="light" onClick={() => show({ type: 'add' })}>＋ Add product</button>}
      </section>
      <section aria-label="Products" className="catalog">
        <div className="toolbar">
          <form className="search" onSubmit={search} role="search">
            <input type="search" aria-label="Search products" placeholder="Search products…" value={draft}
              onChange={(event) => { setDraft(event.target.value); if (!event.target.value.trim()) resetSearch(); }} />
            <button className="primary">Search</button>
          </form>
          <select aria-label="Filter by category" value={activeCategory} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        {notice && <p role="status" className="notice">{notice}</p>}
        {loading ? <p role="status" className="message">Loading products…</p>
          : error ? <div role="alert" className="message"><p>{error}</p><button className="secondary" onClick={() => setRevision((value) => value + 1)}>Retry</button></div>
          : <>
            <p className="result-count" role="status">{visible.length} {visible.length === 1 ? 'product' : 'products'}{query && ` for “${query}”`}</p>
            {!visible.length && <div className="message"><p>{query ? 'No products match your search.' : 'The catalog is empty.'}</p>
              {query && <button className="secondary" onClick={resetSearch}>Clear search</button>}</div>}
            <div className="grid">
              {visible.map((product) => {
                const inStock = product.available && product.quantity > 0;
                return <article className="card" key={productId(product)}>
                  <button className="image-button" aria-label={`View ${product.prodName}`} onClick={() => details(product)}>
                    <ProductImage key={revision} product={product} revision={revision} />
                  </button>
                  <div className="card-body">
                    <p className="meta">{[product.category, product.brand].filter(Boolean).join(' · ')}</p>
                    <h2><button className="text-button" onClick={() => details(product)}>{product.prodName}</button></h2>
                    <div className="card-bottom"><strong>{money.format(product.price)}</strong>
                      <span className={inStock ? 'stock available' : 'stock'}>{inStock ? 'In stock' : 'Unavailable'}</span></div>
                    {manage && <div className="actions">
                      <button className="secondary" onClick={() => show({ type: 'edit', product })}>Edit</button>
                      <button className="danger" onClick={() => show({ type: 'delete', product })}>Delete</button>
                    </div>}
                  </div>
                </article>;
              })}
            </div>
          </>}
      </section>
    </main>
    {dialog && <Modal title={dialog.type === 'add' ? 'Add product' : dialog.type === 'edit' ? 'Edit product' : dialog.type === 'delete' ? 'Delete product' : dialog.product.prodName} onClose={() => { if (!busy) show(null); }}>
      {actionError && <p role="alert" className="error">{actionError}</p>}
      {dialog.type === 'detail' && <div className="details">
        <ProductImage key={productId(dialog.product)} product={dialog.product} revision={revision} />
        <p className="meta">{[dialog.product.category, dialog.product.brand].filter(Boolean).join(' · ')}</p>
        <p>{dialog.product.desc}</p>
        <p><strong>{money.format(dialog.product.price)}</strong> · {dialog.product.available && dialog.product.quantity > 0 ? `${dialog.product.quantity} in stock` : 'Unavailable'}</p>
      </div>}
      {(dialog.type === 'add' || dialog.type === 'edit') && <ProductForm original={dialog.product} busy={busy}
        onSave={(value, file) => mutate(() => saveProduct(value, file, dialog.product), dialog.product ? 'Product updated.' : 'Product added.')} />}
      {dialog.type === 'delete' && <><p>Remove {dialog.product.prodName} from the catalog?</p><div className="actions">
        <button className="secondary" disabled={busy} onClick={() => show(null)}>Cancel</button>
        <button className="danger" disabled={busy} onClick={() => mutate(() => deleteProduct(productId(dialog.product)), 'Product deleted.')}>{busy ? 'Deleting…' : 'Delete product'}</button>
      </div></>}
    </Modal>}
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
