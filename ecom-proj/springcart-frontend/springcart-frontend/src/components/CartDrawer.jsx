import { useEffect } from "react";
import ProductTile from "./ProductTile.jsx";
import { money } from "../utils.js";

export default function CartDrawer({ open, items, onClose, onQty, onRemove, onClear }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.qty * i.product.price, 0);

  return (
    <div className="scrim" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-label="Your cart" onClick={(e) => e.stopPropagation()}>
        <header className="drawer__head">
          <h2>Your cart {count > 0 && <span className="muted">({count})</span>}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </header>

        {items.length === 0 ? (
          <div className="empty">
            <p>Your cart is empty.</p>
            <button className="btn" onClick={onClose}>
              Browse products
            </button>
          </div>
        ) : (
          <>
            <ul className="lines">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="line">
                  <ProductTile product={product} />
                  <div className="line__info">
                    <p className="line__name">{product.name}</p>
                    <p className="muted">{money(product.price)} each</p>
                    <div className="qty">
                      <button onClick={() => onQty(product.id, qty - 1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span aria-live="polite">{qty}</span>
                      <button
                        onClick={() => onQty(product.id, qty + 1)}
                        disabled={qty >= product.quantity}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="line__side">
                    <span className="price">{money(qty * product.price)}</span>
                    <button className="link" onClick={() => onRemove(product.id)}>
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="drawer__foot">
              <div className="total">
                <span>Total</span>
                <span className="price price--big">{money(total)}</span>
              </div>
              <button className="btn btn--primary btn--wide" disabled title="Checkout needs an orders endpoint on the backend">
                Checkout is not available yet
              </button>
              <button className="link" onClick={onClear}>
                Empty cart
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
