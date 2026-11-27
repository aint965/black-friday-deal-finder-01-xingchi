// Deal verdict logic: every number on a card is computed from the two
// prices, so the discount can never drift out of step with them.

export function discountPct(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savings(deal) {
  return Math.max(0, deal.was - deal.price);
}

export function formatPrice(value) {
  return "$" + value.toFixed(2).replace(/\.00$/, "");
}

export const VERDICTS = {
  "new-low": {
    label: "New low",
    hint: "Cheapest price tracked for this product",
    css: "verdict-new-low",
  },
  strong: {
    label: "Strong price",
    hint: "A real cut, well below the usual price",
    css: "verdict-strong",
  },
  routine: {
    label: "Routine sale",
    hint: "A small cut; fine if you need it now",
    css: "verdict-routine",
  },
  inflated: {
    label: "Inflated sale",
    hint: "The 'usual' price looks raised; check elsewhere",
    css: "verdict-inflated",
  },
};

export function verdictInfo(deal) {
  return VERDICTS[deal.verdict] || VERDICTS.routine;
}
