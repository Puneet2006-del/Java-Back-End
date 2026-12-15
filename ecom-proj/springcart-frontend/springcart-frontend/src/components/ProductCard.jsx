import ProductTile from "./ProductTile.jsx";
import { money } from "../utils.js";

function stockLabel(p) {
  if (!p.available || p.quantity <= 0) return { text: "Sold out", tone: "out" };
  if (p.quantity <= 10) return { text: `Only ${p.quantity} left`, tone: "low" };
  return { text: "In stock", tone: "in" };
}

export default function ProductCard({ product, inCart, onOpen, onAdd, onEdit, onDelete }) {
  const stock = stockLabel(product);
  const soldOut = stock.tone === "out";
  const maxed = inCart >= product.quantity;

  return (
    <article className="card">
      <button className="card__media" onClick={() => onOpen(product)} aria-label={`View ${product.name}`}>
        <ProductTile product={product} />
      </button>

      <div className="card__body">
        <p className="card__meta">
          {product.brand}
          {product.brand && product.category ? " in " : ""}
          {product.category}
        </p>
        <h3 className="card__name">
          <button onClick={() => onOpen(product)}>{product.name}</button>
        </h3>
        <p className={`stock stock--${stock.tone}`}>{stock.text}</p>
      </div>

      <div className="card__foot">
        <span className="price">{money(product.price)}</span>
        <button className="btn btn--primary" disabled={soldOut || maxed} onClick={() => onAdd(product)}>
          {soldOut ? "Unavailable" : maxed ? "All in cart" : inCart ? `Add another (${inCart})` : "Add to cart"}
        </button>
      </div>

      <div className="card__admin">
        <button className="link" onClick={() => onEdit(product)} aria-label={`Edit ${product.name}`}>
          Edit
        </button>
        <button className="link link--danger" onClick={() => onDelete(product)} aria-label={`Delete ${product.name}`}>
          Delete
        </button>
      </div>
    </article>
  );
}
