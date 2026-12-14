// Change to "INR" (or any ISO code) to show prices in another currency.
export const CURRENCY = "USD";

export const money = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: CURRENCY }).format(n);

export const formatDate = (d) =>
  d && !Number.isNaN(d.getTime())
    ? d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
    : "";

// Same category always gets the same hue, so tiles stay consistent between reloads.
export function categoryHue(category = "") {
  let h = 0;
  for (const ch of category) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
}

export const initials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
