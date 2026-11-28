// Search, filter and sort for the deal finder. Pure functions over the
// deal list, so the list view and the counts always agree with each other.

import { percentOff, saved } from "./format.js";

export const CATEGORIES = [
  "All categories",
  "Audio",
  "Gaming",
  "Home",
  "Kitchen",
  "Laptops",
  "Phones",
  "Smart home",
  "Tech",
  "Toys",
  "TVs",
  "Wearables",
];

export const STORES = ["All stores", "Amazon", "Best Buy", "Target", "Walmart"];

export const DISCOUNTS = [
  { label: "Any discount", min: 0 },
  { label: "20% off or more", min: 20 },
  { label: "30% off or more", min: 30 },
  { label: "50% off or more", min: 50 },
];

export const SORTS = [
  { id: "discount", label: "Biggest discount first" },
  { id: "saved", label: "Most dollars saved" },
  { id: "price-asc", label: "Lowest price first" },
  { id: "price-desc", label: "Highest price first" },
];

export function defaultState() {
  return { q: "", category: "All categories", store: "All stores", minOff: 0, sort: "discount" };
}

// Read the current filter state from the page's controls.
export function readState(doc) {
  const pick = (id) => doc.getElementById(id);
  return {
    q: pick("q").value,
    category: pick("category").value,
    store: pick("store").value,
    minOff: Number(pick("minoff").value),
    sort: pick("sort").value,
  };
}

export function applyFilters(all, state) {
  const q = state.q.trim().toLowerCase();
  let out = all.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== "All categories" && d.category !== state.category) return false;
    if (state.store !== "All stores" && d.store !== state.store) return false;
    if (percentOff(d) < state.minOff) return false;
    return true;
  });
  const by = {
    discount: (a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a),
    saved: (a, b) => saved(b) - saved(a) || percentOff(b) - percentOff(a),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
  };
  return out.slice().sort(by[state.sort] || by.discount);
}

// The three deepest cuts on the board, for the "best of the board" strip.
export function topPicks(all, n = 3) {
  return all
    .slice()
    .sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a))
    .slice(0, n);
}
