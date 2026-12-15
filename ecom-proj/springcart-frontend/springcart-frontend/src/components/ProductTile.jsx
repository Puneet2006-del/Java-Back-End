import { useState } from "react";
import { categoryHue, initials } from "../utils.js";

// Shows the product photo when the backend has one, otherwise a category-tinted
// tile with the product's initials. If the image fails to load, it falls back too.
export default function ProductTile({ product, large = false }) {
  const [failed, setFailed] = useState(false);
  const hue = categoryHue(product.category);
  const showPhoto = product.imageUrl && !failed;

  return (
    <div
      className={`tile ${large ? "tile--large" : ""} ${showPhoto ? "tile--photo" : ""}`}
      style={{
        "--tile-bg": `hsl(${hue} 42% 88%)`,
        "--tile-ink": `hsl(${hue} 45% 24%)`,
      }}
      aria-hidden={showPhoto ? undefined : "true"}
    >
      {showPhoto ? (
        <img src={product.imageUrl} alt={product.name} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span className="tile__mark">{initials(product.name)}</span>
      )}
    </div>
  );
}
