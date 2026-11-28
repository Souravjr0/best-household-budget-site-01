// Charts drawn as inline SVG by the site's own code — no images, no libraries.
// Three shapes the household actually uses: how much went to each category,
// six months of money in against money out, and where one month's spending
// split. Each returns an SVG string for a view to drop into its page.

import { esc, moneyWhole } from './format.js';

const GREEN = '#17684c';
const AMBER = '#d98d22';
const RED = '#b3402e';
const INK = '#1d2b23';
const SOFT = '#5c6f63';
const LINE = '#e2d9c4';

const DONUT_COLORS = ['#17684c', '#d98d22', '#4a7fb5', '#b3402e', '#7a5ea8', '#3d9970', '#c96f2e', '#8a9a5b'];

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
      `<rect x="${labelW}" y="${y + 3}" width="${width - labelW - valueW}" height="13" rx="6.5" fill="#efe7d3"></rect>` +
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
  // Faint gridlines at quarter heights, so the columns read against a scale.
  for (const frac of [0.25, 0.5, 0.75, 1]) {
    const gy = base - (base - top) * frac;
    parts.push(`<line x1="0" y1="${gy.toFixed(1)}" x2="${width}" y2="${gy.toFixed(1)}" stroke="${LINE}" stroke-width="1" stroke-dasharray="3 5"></line>`);
  }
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

// A single progress ring: pct of the way round, a big figure in the middle
// and a small one under it. Colours default to the deep green on a paper
// track; the hero passes its own cream-on-green scheme.
export function progressRing(pct, big, small, { size = 132, stroke = 11, color = GREEN, track = '#efe7d3', bigFill = INK, smallFill = SOFT } = {}) {
  const r = (size - stroke) / 2;
  const c = size / 2;
  const circumference = 2 * Math.PI * r;
  const filled = (Math.max(0, Math.min(100, pct)) / 100) * circumference;
  return `<svg class="chart ring-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(big)}" style="max-width:${size}px">
    <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"></circle>
    <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${filled.toFixed(1)} ${circumference.toFixed(1)}" transform="rotate(-90 ${c} ${c})"></circle>
    <text x="${c}" y="${c + 2}" font-size="${Math.round(size * 0.21)}" font-weight="700" fill="${bigFill}" text-anchor="middle">${esc(big)}</text>
    <text x="${c}" y="${c + Math.round(size * 0.17)}" font-size="${Math.max(9.5, Math.round(size * 0.085))}" fill="${smallFill}" text-anchor="middle">${esc(small)}</text>
  </svg>`;
}

// Columns for the weeks of one month: weeks: [{ label, value }] — the
// tallest week fills the plot, values written over each column.
export function weeklyBars(weeks) {
  const width = 660;
  const height = 218;
  const base = 178;
  const top = 30;
  const max = Math.max(...weeks.map((w) => w.value), 1);
  const groupW = width / weeks.length;
  const barW = Math.min(74, groupW * 0.52);
  const scale = (v) => ((base - top) * v) / max;
  const parts = weeks.map((w, i) => {
    const cx = i * groupW + groupW / 2;
    const h = scale(w.value);
    return `<rect x="${(cx - barW / 2).toFixed(1)}" y="${(base - h).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="6" fill="${i === weeks.length - 1 ? AMBER : GREEN}"></rect>` +
      `<text x="${cx}" y="${(base - h - 8).toFixed(1)}" font-size="13" font-weight="600" fill="${INK}" text-anchor="middle">${moneyWhole(w.value)}</text>` +
      `<text x="${cx}" y="${base + 20}" font-size="12.5" fill="${SOFT}" text-anchor="middle">${esc(w.label)}</text>`;
  });
  parts.push(`<line x1="0" y1="${base}" x2="${width}" y2="${base}" stroke="${LINE}" stroke-width="2"></line>`);
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Spending by week">${parts.join('')}</svg>`;
}
