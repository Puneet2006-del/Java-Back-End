import { categoryHue, initials } from "../utils.js";

// The backend has no images yet, so each product gets a tile tinted by its category
// with a large monogram. When you add an image URL to the entity, swap this for <img>.
export default function ProductTile({ product, large = false }) {
  const hue = categoryHue(product.category);
  return (
    <div
      className={`tile ${large ? "tile--large" : ""}`}
      style={{
        "--tile-bg": `hsl(${hue} 42% 88%)`,
        "--tile-ink": `hsl(${hue} 45% 24%)`,
      }}
      aria-hidden="true"
    >
      <span className="tile__mark">{initials(product.name)}</span>
    </div>
  );
}
