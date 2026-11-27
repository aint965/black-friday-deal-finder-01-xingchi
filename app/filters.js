// Search, filter and sort logic for the deal board. Pure functions over
// the deal list, so the board can be re-rendered from any state.

import { discountPct, savings } from "./verdict.js";

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}

export function applyFilters(deals, state) {
  const query = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (state.store !== "all" && deal.store !== state.store) return false;
    if (state.discount !== "all") {
      const pct = discountPct(deal);
      if (state.discount === "50" && pct < 50) return false;
      if (state.discount === "30" && pct < 30) return false;
      if (state.discount === "newlow" && deal.verdict !== "new-low") return false;
    }
    if (query) {
      const haystack = (deal.title + " " + deal.store + " " + deal.category).toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "discount") return list.sort((a, b) => discountPct(b) - discountPct(a));
  if (sort === "saving") return list.sort((a, b) => savings(b) - savings(a));
  if (sort === "price") return list.sort((a, b) => a.price - b.price);
  if (sort === "name") return list.sort((a, b) => a.title.localeCompare(b.title));
  return list;
}
