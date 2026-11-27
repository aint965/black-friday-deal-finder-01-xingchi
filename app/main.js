// Wiring: reads the controls, keeps the board state, and re-renders the
// grid whenever the shopper searches, filters or re-sorts.

import { deals, COMPARE, CHECKED_LABEL } from "./data.js";
import { applyFilters, sortDeals, uniqueValues } from "./filters.js";
import { renderDeals, renderCount, renderCompare } from "./render.js";

const state = { query: "", category: "all", store: "all", discount: "all", sort: "discount" };

const grid = document.getElementById("deal-grid");
const countEl = document.getElementById("deal-count");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("discount");
const sortSelect = document.getElementById("sort");
const resetButton = document.getElementById("reset");

function fillSelect(select, values, label) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value === "all" ? label : value;
    select.append(option);
  }
}

fillSelect(categorySelect, ["all", ...uniqueValues(deals, "category")], "All categories");
fillSelect(storeSelect, ["all", ...uniqueValues(deals, "store")], "All stores");

function refresh() {
  const filtered = applyFilters(deals, state);
  const sorted = sortDeals(filtered, state.sort);
  renderDeals(grid, sorted);
  renderCount(countEl, sorted.length, deals.length);
  window.__shotReady = true;
}

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  refresh();
});
categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  refresh();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  refresh();
});
discountSelect.addEventListener("change", () => {
  state.discount = discountSelect.value;
  refresh();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  refresh();
});
resetButton.addEventListener("click", () => {
  state.query = "";
  state.category = "all";
  state.store = "all";
  state.discount = "all";
  state.sort = "discount";
  searchInput.value = "";
  categorySelect.value = "all";
  storeSelect.value = "all";
  discountSelect.value = "all";
  sortSelect.value = "discount";
  refresh();
});

document.getElementById("checked-label").textContent = CHECKED_LABEL;
document.getElementById("total-deals").textContent = String(deals.length);
renderCompare(document.getElementById("compare"), COMPARE);
refresh();
