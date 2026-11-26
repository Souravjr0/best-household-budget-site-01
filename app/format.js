// Small formatting helpers shared by every page: money, dates, percentages
// and HTML escaping, so a figure reads the same way wherever it appears.

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const usdWhole = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function money(amount) {
  return usd.format(amount);
}

export function moneyWhole(amount) {
  return usdWhole.format(Math.round(amount));
}

export function percent(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function parseDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// '2026-11' -> 'November 2026'
export function monthTitle(key) {
  const [y, m] = key.split('-').map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

// '2026-11-05' -> 'Thu 5 Nov'
export function dayLabel(iso) {
  const d = parseDate(iso);
  return `${DAY_SHORT[d.getDay()]} ${d.getDate()} ${MONTH_SHORT[d.getMonth()]}`;
}

// '2026-11-27' -> '27 Nov'
export function shortDate(iso) {
  const d = parseDate(iso);
  return `${d.getDate()} ${MONTH_SHORT[d.getMonth()]}`;
}

// Whole days from today (26 Nov 2026, the household's "today") until an ISO date.
export function daysUntil(iso) {
  const today = new Date(2026, 10, 26);
  const target = parseDate(iso);
  return Math.round((target - today) / 86400000);
}

export function dueWords(iso) {
  const n = daysUntil(iso);
  if (n < 0) return `${-n} day${n === -1 ? '' : 's'} overdue`;
  if (n === 0) return 'due today';
  if (n === 1) return 'due tomorrow';
  return `due in ${n} days`;
}

export function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
