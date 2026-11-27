// Rendering: turns a filtered deal list into cards, and keeps the
// counts, the store comparison and the "no results" state in step.

import { discountPct, savings, formatPrice, verdictInfo } from "./verdict.js";

function checkedShort(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/New_York",
  }) + " ET";
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const info = verdictInfo(deal);
  const article = document.createElement("article");
  article.className = "card";
  article.dataset.id = deal.id;

  const badge = document.createElement("span");
  badge.className = "off-badge";
  badge.textContent = "-" + pct + "%";

  const cat = document.createElement("span");
  cat.className = "chip chip-cat";
  cat.textContent = deal.category;

  const store = document.createElement("span");
  store.className = "chip chip-store";
  store.textContent = deal.store;

  const title = document.createElement("h3");
  title.textContent = deal.title;

  const prices = document.createElement("p");
  prices.className = "prices";
  const now = document.createElement("span");
  now.className = "price-now";
  now.textContent = formatPrice(deal.price);
  const was = document.createElement("span");
  was.className = "price-was";
  was.textContent = formatPrice(deal.was);
  const save = document.createElement("span");
  save.className = "price-save";
  save.textContent = "Save " + formatPrice(savings(deal));
  prices.append(now, was, save);

  const verdict = document.createElement("p");
  verdict.className = "verdict " + info.css;
  const verdictLabel = document.createElement("strong");
  verdictLabel.textContent = info.label;
  verdict.append(verdictLabel, document.createTextNode(": " + deal.evidence));

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = "Checked " + checkedShort(deal.checked) + " · Source: " + deal.source;

  const note = document.createElement("p");
  note.className = "note";
  note.textContent = deal.note;

  const link = document.createElement("a");
  link.className = "buy";
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "See it at " + deal.store + " \u2197";

  const top = document.createElement("div");
  top.className = "card-top";
  top.append(badge, cat, store);
  article.append(top, title, prices, verdict, meta, note, link);
  return article;
}

export function renderDeals(grid, list) {
  grid.replaceChildren();
  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent =
      "No deals match that search. Try a different word, or clear a filter.";
    grid.append(empty);
    return;
  }
  for (const deal of list) grid.append(dealCard(deal));
}

export function renderCount(el, shown, total) {
  el.textContent = "Showing " + shown + " of " + total + " deals";
}

export function renderCompare(el, compare) {
  el.replaceChildren();
  const heading = document.createElement("h2");
  heading.textContent = "Same product, two stores: " + compare.title;
  const table = document.createElement("div");
  table.className = "compare-rows";
  for (const row of compare.rows) {
    const line = document.createElement("p");
    line.className = "compare-row";
    const name = document.createElement("strong");
    name.textContent = row.store + ": ";
    const price = document.createElement("span");
    price.textContent = formatPrice(row.price) + " (was " + formatPrice(row.was) + ") ";
    const link = document.createElement("a");
    link.href = row.url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Shop at " + row.store;
    line.append(name, price, link);
    table.append(line);
  }
  const saving = document.createElement("p");
  saving.className = "compare-saving";
  saving.textContent = compare.saving;
  el.append(heading, table, saving);
}
