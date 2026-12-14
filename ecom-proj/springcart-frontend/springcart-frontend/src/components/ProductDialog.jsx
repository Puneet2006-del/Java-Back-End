import { useEffect, useRef } from "react";
import ProductTile from "./ProductTile.jsx";
import { money, formatDate } from "../utils.js";

export default function ProductDialog({ product, inCart, onClose, onAdd }) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (product && !dlg.open) dlg.showModal();
    if (!product && dlg.open) dlg.close();
  }, [product]);

  const soldOut = product && (!product.available || product.quantity <= 0);
  const maxed = product && inCart >= product.quantity;

  return (
    <dialog
      ref={ref}
      className="dialog"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {product && (
        <div className="dialog__inner">
          <ProductTile product={product} large />
          <div className="dialog__content">
            <button className="icon-btn dialog__close" onClick={onClose} aria-label="Close">
              ×
            </button>
            <p className="card__meta">
              {product.brand} {product.brand && "in"} {product.category}
            </p>
            <h2>{product.name}</h2>
            <p className="dialog__desc">{product.description || "No description yet."}</p>

            <dl className="facts">
              <div>
                <dt>Product ID</dt>
                <dd>{product.id}</dd>
              </div>
              {product.releaseDate && (
                <div>
                  <dt>Released</dt>
                  <dd>{formatDate(product.releaseDate)}</dd>
                </div>
              )}
              <div>
                <dt>Stock</dt>
                <dd>{soldOut ? "Sold out" : `${product.quantity} units`}</dd>
              </div>
            </dl>

            <div className="dialog__buy">
              <span className="price price--big">{money(product.price)}</span>
              <button className="btn btn--primary" disabled={soldOut || maxed} onClick={() => onAdd(product)}>
                {soldOut ? "Unavailable" : maxed ? "All in cart" : "Add to cart"}
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
