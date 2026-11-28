// Inline SVG icons, drawn by the site itself — no image files, no libraries,
// nothing fetched. Every icon is a 24x24 stroke drawing in the current text
// colour, so a category keeps the same face on the Overview, the Budgets
// table, the Transactions ledger and the Insights page.

const PATHS = {
  house: '<path d="M3.5 11.3 12 4l8.5 7.3"/><path d="M5.6 9.8V20h12.8V9.8"/><path d="M10 20v-5.2h4V20"/>',
  cart: '<path d="M3 4h2.2l2.3 11.1a1.9 1.9 0 0 0 1.9 1.5h8.2a1.9 1.9 0 0 0 1.9-1.5L21 8H6"/><circle cx="9.6" cy="20.4" r="1.3"/><circle cx="17.4" cy="20.4" r="1.3"/>',
  bolt: '<path d="M13 2.8 4.8 13.4h6L9.7 21.2 19.2 10.4h-6.4L13 2.8z"/>',
  car: '<path d="M4 16.2v2.9h2.1v-1.4h11.8v1.4H20v-2.9l-1.5-4.7a2 2 0 0 0-1.9-1.4H7.4a2 2 0 0 0-1.9 1.4L4 16.2z"/><path d="M4 16.2h16"/><circle cx="7.6" cy="13.4" r="0.4"/><circle cx="16.4" cy="13.4" r="0.4"/>',
  cloche: '<path d="M3.5 18.5h17"/><path d="M12 8.2a7.2 7.2 0 0 1 7.2 7.2H4.8A7.2 7.2 0 0 1 12 8.2z"/><path d="M12 8.2V6.4"/><path d="M10.2 5h3.6"/>',
  health: '<path d="M12 20.2S3.8 15.7 3.8 9.9A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 8.2 3.3c0 5.8-8.2 10.3-8.2 10.3z"/><path d="M6.4 12h2.7l1.4-2.6 2.1 4.2 1.5-1.6h3.5"/>',
  book: '<path d="M5.5 4.6A1.6 1.6 0 0 1 7.1 3H19v14.8H7.1a1.6 1.6 0 0 0-1.6 1.6V4.6z"/><path d="M5.5 19.4A1.6 1.6 0 0 1 7.1 17.8H19"/>',
  sprout: '<path d="M12 21v-8.5"/><path d="M12 12.5C12 8.7 9.2 6 4.8 6c0 4.4 2.8 6.9 7.2 6.5z"/><path d="M12 12.5c0-3.8 2.8-6.5 7.2-6.5 0 4.4-2.8 6.9-7.2 6.5z"/>',
  play: '<circle cx="12" cy="12" r="8.6"/><path d="M10.2 8.9v6.2L15.6 12z"/>',
  shirt: '<path d="M8.6 4 4 7.1l1.8 3L8 9.3v10.2h8V9.3l2.2.8 1.8-3L15.4 4a3.4 3.4 0 0 1-6.8 0z"/>',
  droplet: '<path d="M12 3.4c3.4 4.2 5.9 7.7 5.9 10.9a5.9 5.9 0 0 1-11.8 0C6.1 11.1 8.6 7.6 12 3.4z"/>',
  gift: '<path d="M4 10h16v3.8H4z"/><path d="M5.8 13.8V20h12.4v-6.2"/><path d="M12 10v10"/><path d="M12 10c-3.9 0-4.9-1.2-4.9-2.7 0-1.7 1.5-2.6 2.9-2 1.2.4 2 2 2 4.7z"/><path d="M12 10c3.9 0 4.9-1.2 4.9-2.7 0-1.7-1.5-2.6-2.9-2-1.2.4-2 2-2 4.7z"/>',
  shield: '<path d="M12 3l7 2.4v5.4c0 4.7-2.9 8-7 10.2C7.9 18.8 5 15.5 5 10.8V5.4L12 3z"/><path d="M9 11.4l2.2 2.2 4-4.2"/>',
  plane: '<path d="M21 3.8 11.6 13.2"/><path d="M21 3.8 14.4 20.2l-2.8-6.9L4.7 10.5 21 3.8z"/>',
  star: '<path d="M12 3.6l2.5 5.3 5.8.7-4.2 4 1 5.7L12 16.7l-5.1 2.6 1-5.7-4.2-4 5.8-.7L12 3.6z"/>',
  wallet: '<path d="M3.5 7.6A2.6 2.6 0 0 1 6.1 5h11.4A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19H6.1a2.6 2.6 0 0 1-2.6-2.6V7.6z"/><circle cx="16.6" cy="13.4" r="1.2"/>',
  list: '<path d="M8.5 6.2H20"/><path d="M8.5 12H20"/><path d="M8.5 17.8H20"/><path d="M4 6.2h.4"/><path d="M4 12h.4"/><path d="M4 17.8h.4"/>',
  receipt: '<path d="M6 3.2h12V21l-2-1.3L14 21l-2-1.3L10 21l-2-1.3L6 21V3.2z"/><path d="M9.2 8h5.6"/><path d="M9.2 12h5.6"/>',
  target: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="4.9"/><circle cx="12" cy="12" r="1.3"/>',
  chart: '<path d="M4 4v15.5h16"/><path d="M8.4 15.8v-4.6"/><path d="M12.4 15.8V8.2"/><path d="M16.4 15.8v-2.9"/>',
  grid: '<path d="M4 4h7v7H4z"/><path d="M13 4h7v7h-7z"/><path d="M4 13h7v7H4z"/><path d="M13 13h7v7h-7z"/>',
  calendar: '<path d="M3.8 6.2A1.7 1.7 0 0 1 5.5 4.5h13a1.7 1.7 0 0 1 1.7 1.7v12a1.7 1.7 0 0 1-1.7 1.7h-13a1.7 1.7 0 0 1-1.7-1.7v-12z"/><path d="M3.8 9.8h16.4"/><path d="M8 2.8v3.4"/><path d="M16 2.8v3.4"/>',
  trendUp: '<path d="M5.5 18.5 18.5 5.5"/><path d="M9.5 5.5h9v9"/>',
  trendDown: '<path d="M5.5 5.5l13 13"/><path d="M18.5 9.5v9h-9"/>',
};

export function icon(name, size = 20) {
  const body = PATHS[name] ?? PATHS.grid;
  return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

// The face each budget category wears everywhere it appears.
const CATEGORY_ICONS = {
  housing: 'house',
  groceries: 'cart',
  utilities: 'bolt',
  transport: 'car',
  dining: 'cloche',
  health: 'health',
  kids: 'book',
  home: 'sprout',
  fun: 'play',
  clothing: 'shirt',
  personal: 'droplet',
  gifts: 'gift',
};

export function catIcon(catId, size = 20) {
  return icon(CATEGORY_ICONS[catId] ?? 'grid', size);
}

// Savings goals get their own faces: a shield for the rainy-day fund, a
// paper plane for the trip, the car for the car, a star for Christmas.
const GOAL_ICONS = {
  emergency: 'shield',
  vacation: 'plane',
  car: 'car',
  christmas: 'star',
};

export function goalIcon(goalId, size = 22) {
  return icon(GOAL_ICONS[goalId] ?? 'target', size);
}
