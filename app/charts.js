// Charts drawn as inline SVG by the site's own code — no images, no libraries.
// Three shapes the household actually uses: how much went to each category,
// six months of money in against money out, and where one month's spending
// split. Each returns an SVG string for a view to drop into its page.

import { esc, moneyWhole } from './format.js';

const GREEN = '#1e6b4f';
const AMBER = '#dd9426';
const RED = '#b3402e';
const INK = '#22312a';
const SOFT = '#5a6a61';
const LINE = '#e3dac7';

const DONUT_COLORS = ['#1e6b4f', '#dd9426', '#4a7fb5', '#b3402e', '#7a5ea8', '#3d9970', '#c96f2e', '#8a9a5b'];

// Horizontal bars, one per budget row, coloured by standing.
// rows: [{ name, spent, standing }] — the widest bar fills the track.
export function categoryBars(rows) {
  const width = 660;
  const rowH = 34;
  const labelW = 128;
  const valueW = 86;
  const max = Math.max(...rows.map((r) => r.spent), 1);
  const height = rows.length * rowH + 6;
  const parts = rows.map((row, i) => {
    const y = i * rowH + 6;
    const barW = Math.max(3, ((width - labelW - valueW) * row.spent) / max);
    const fill = row.standing === 'over' ? RED : row.standing === 'watch' ? AMBER : GREEN;
    return `<text x="0" y="${y + 15}" font-size="13.5" fill="${INK}">${esc(row.name)}</text>` +
      `<rect x="${labelW}" y="${y + 3}" width="${width - labelW - valueW}" height="13" rx="6.5" fill="#f3ecdd"></rect>` +
      `<rect x="${labelW}" y="${y + 3}" width="${barW.toFixed(1)}" height="13" rx="6.5" fill="${fill}"></rect>` +
      `<text x="${width}" y="${y + 15}" font-size="13.5" font-weight="600" fill="${INK}" text-anchor="end">${moneyWhole(row.spent)}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Spending by category">${parts.join('')}</svg>`;
}

// Grouped columns for the trend: income (green) against spending (amber),
// one pair per month, with the amount saved written under each pair.
export function trendChart(trend) {
  const width = 680;
  const height = 308;
  const base = 252;
  const top = 26;
  const max = Math.max(...trend.map((t) => Math.max(t.income, t.spent))) * 1.08;
  const groupW = width / trend.length;
  const barW = 30;
  const scale = (v) => ((base - top) * v) / max;
  const parts = [];
  trend.forEach((t, i) => {
    const cx = i * groupW + groupW / 2;
    const inH = scale(t.income);
    const outH = scale(t.spent);
    parts.push(
      `<rect x="${(cx - barW - 3).toFixed(1)}" y="${(base - inH).toFixed(1)}" width="${barW}" height="${inH.toFixed(1)}" rx="4" fill="${GREEN}"></rect>`,
      `<rect x="${(cx + 3).toFixed(1)}" y="${(base - outH).toFixed(1)}" width="${barW}" height="${outH.toFixed(1)}" rx="4" fill="${AMBER}"></rect>`,
      `<text x="${cx - barW / 2 - 3}" y="${(base - inH - 6).toFixed(1)}" font-size="11.5" fill="${SOFT}" text-anchor="middle">${moneyWhole(t.income)}</text>`,
      `<text x="${cx + barW / 2 + 3}" y="${(base - outH - 6).toFixed(1)}" font-size="11.5" fill="${SOFT}" text-anchor="middle">${moneyWhole(t.spent)}</text>`,
      `<text x="${cx}" y="${base + 20}" font-size="13" font-weight="600" fill="${INK}" text-anchor="middle">${esc(t.month)}</text>`,
      `<text x="${cx}" y="${base + 38}" font-size="11.5" fill="${GREEN}" text-anchor="middle">saved ${moneyWhole(t.saved)}</text>`,
    );
  });
  parts.push(`<line x1="0" y1="${base}" x2="${width}" y2="${base}" stroke="${LINE}" stroke-width="2"></line>`);
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Income against spending, last six months">${parts.join('')}</svg>`;
}

// A donut of one month's spending split. segments: [{ label, value }] —
// small slices are the caller's problem; this just draws what it is given.
export function shareDonut(segments, totalLabel, totalValue) {
  const size = 240;
  const r = 92;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * r;
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  let offset = 0;
  const parts = segments.map((seg, i) => {
    const frac = seg.value / total;
    const dash = frac * circumference;
    const circle = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${DONUT_COLORS[i % DONUT_COLORS.length]}" stroke-width="30" stroke-dasharray="${dash.toFixed(1)} ${(circumference - dash).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"></circle>`;
    offset += dash;
    return circle;
  });
  parts.push(
    `<text x="${cx}" y="${cy - 6}" font-size="14" fill="${SOFT}" text-anchor="middle">${esc(totalLabel)}</text>`,
    `<text x="${cx}" y="${cy + 22}" font-size="25" font-weight="700" fill="${INK}" text-anchor="middle" font-family="Georgia, serif">${esc(totalValue)}</text>`,
  );
  return `<svg class="chart" viewBox="0 0 ${size} ${size}" role="img" aria-label="Share of spending by category" style="max-width:260px;margin:0 auto">${parts.join('')}</svg>`;
}

export function donutColor(index) {
  return DONUT_COLORS[index % DONUT_COLORS.length];
}
