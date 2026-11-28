// The six pages of the site, each a function that returns the HTML for the
// main element. Every figure comes from state.js at render time, so a change
// made on one page — a new expense, a paid bill, a topped-up goal — is
// already true on all the others when they are visited next.

import { categoryBars, donutColor, progressRing, shareDonut, trendChart, weeklyBars } from './charts.js';
import { dayLabel, daysUntil, dueWords, esc, money, moneyWhole, monthTitle, percent, shortDate } from './format.js';
import { catIcon, goalIcon, icon } from './icons.js';
import {
  allBills, allGoals, billsPaidInNovember, budgetRows, categories, categoryName,
  goalById, goalMonthlyRate, incomeTotal, leftToSpend, previousMonth, savedTotal,
  spentTotal, trend, unpaidBillsTotal, weeklySpend,
} from './state.js';

function standingChip(standing) {
  if (standing === 'over') return '<span class="chip over">Over budget</span>';
  if (standing === 'watch') return '<span class="chip watch">Close to the line</span>';
  return '<span class="chip ok">On track</span>';
}

function barHtml(row) {
  const cls = row.standing === 'over' ? 'over' : row.standing === 'watch' ? 'watch' : '';
  const width = Math.min(100, Math.round(row.share * 100));
  return `<div class="bar"><span class="${cls}" style="width:${width}%"></span></div>`;
}

function budgetRowHtml(row) {
  const left = row.left >= 0
    ? `${money(row.left)} left`
    : `${money(-row.left)} over`;
  const tint = row.standing === 'over' ? 'red' : row.standing === 'watch' ? 'amber' : '';
  return `<div class="budget-row">
    <div class="budget-top">
      <span class="budget-name"><span class="cat-ic ${tint}">${catIcon(row.id, 17)}</span>${esc(row.name)} ${standingChip(row.standing)}</span>
      <span class="budget-figs"><strong>${money(row.spent)}</strong> of ${money(row.budget)} · ${left}</span>
    </div>
    ${barHtml(row)}
  </div>`;
}

function statCard(label, value, note, ic = '', accent = '') {
  return `<div class="card stat ${accent}">
    <div class="stat-head">
      <div class="stat-label">${esc(label)}</div>
      ${ic ? `<span class="stat-ic">${icon(ic, 18)}</span>` : ''}
    </div>
    <div class="stat-value">${esc(value)}</div>
    <div class="stat-note">${note}</div>
  </div>`;
}

// A small pill comparing this month with the last: the percentage change
// and an arrow. `invert` marks the figures where going up is the bad
// direction (spending), so the colour follows the household, not the arrow.
function deltaPill(now, then, invert = false) {
  if (!then) return '';
  const change = ((now - then) / then) * 100;
  if (Math.abs(change) < 0.05) return '<span class="delta flat">same as last month</span>';
  const up = change > 0;
  const good = invert ? !up : up;
  const arrow = icon(up ? 'trendUp' : 'trendDown', 12);
  return `<span class="delta ${good ? 'good' : 'bad'}">${arrow}${Math.abs(change).toFixed(1)}% vs last month</span>`;
}

function pageHead(title, sub) {
  return `<div class="page-head"><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>`;
}

/* ---------------- Overview ---------------- */

export function dashboardView(month) {
  const rows = budgetRows(month);
  const income = incomeTotal(month);
  const spent = spentTotal(month);
  const saved = savedTotal(month);
  const left = leftToSpend(month);
  const prev = previousMonth(month);
  const topRows = [...rows].sort((a, b) => b.spent - a.spent).slice(0, 8);
  const nextBills = allBills().filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
  const recent = [...month.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const rate = percent(saved, income);
  const share = (v) => (income > 0 ? Math.max(0, (v / income) * 100) : 0);
  const isCurrent = month.key === '2026-11';
  const pace = isCurrent
    ? `Day 26 of 30 — ${percent(spent, income)}% of the money in has gone out, with the big bills still to fall due.`
    : `The month is closed: every figure below is the final shape of ${esc(monthTitle(month.key))}.`;

  return `${pageHead(`${monthTitle(month.key)} at a glance`, 'The Carter household, 14 Maple Row. Every figure below is added up from the same ledger, so the pages of this site never disagree.')}
  <section class="hero">
    <div>
      <p class="hero-label">Left to spend in ${esc(monthTitle(month.key))}</p>
      <p class="hero-value">${money(left)}</p>
      <p class="hero-sub">Of <strong>${money(income)}</strong> that came in, <strong>${money(spent)}</strong> went out across ${month.transactions.length} entries and <strong>${money(saved)}</strong> moved to savings. ${pace}</p>
      <div class="flow" role="img" aria-label="Money in split between money out, savings and what is left">
        <div class="flow-bar">
          <span class="flow-seg spent" style="width:${share(spent).toFixed(1)}%"></span>
          <span class="flow-seg saved" style="width:${share(saved).toFixed(1)}%"></span>
          <span class="flow-seg left" style="width:${share(left).toFixed(1)}%"></span>
        </div>
        <div class="flow-legend">
          <span><span class="dot" style="background:#e8a33d"></span>Out <strong>${moneyWhole(spent)}</strong></span>
          <span><span class="dot" style="background:#7fc8a9"></span>Saved <strong>${moneyWhole(saved)}</strong></span>
          <span><span class="dot" style="background:#f7f2e3"></span>Left <strong>${moneyWhole(left)}</strong></span>
        </div>
      </div>
    </div>
    <div class="hero-side">
      ${progressRing(rate, `${rate}%`, 'of income saved', { size: 138, stroke: 12, color: '#e8a33d', track: 'rgba(247,242,227,0.22)', bigFill: '#f7f2e3', smallFill: '#bcd8c8' })}
      <p class="ring-note">The household rule is 20% — ${rate >= 20 ? 'met this month.' : 'close, and December is the catch-up.'}</p>
    </div>
  </section>
  <div class="stat-grid">
    ${statCard('Money in', money(income), prev ? deltaPill(income, incomeTotal(prev)) : `${month.income.length} payments received`, 'wallet')}
    ${statCard('Money out', money(spent), prev ? deltaPill(spent, spentTotal(prev), true) : `${month.transactions.length} entries in the ledger`, 'cart', 'amber')}
    ${statCard('Moved to savings', money(saved), prev ? deltaPill(saved, savedTotal(prev)) : `<strong>${rate}%</strong> of the money in`, 'target')}
    ${statCard('Bills still to pay', money(unpaidBillsTotal()), `${allBills().filter((b) => !b.paid).length} bills fall due by 9 Dec`, 'receipt', 'amber')}
  </div>
  <div class="two-col">
    <div class="stack">
      <section class="card">
        <h2>${icon('chart', 19)} Where the money went</h2>
        <p class="card-sub">The eight biggest categories this month, from the ledger itself.</p>
        ${categoryBars(topRows)}
      </section>
      <section class="card">
        <h2>${icon('wallet', 19)} Category budgets</h2>
        <p class="card-sub">What was planned against what the ledger says. <a href="#/budgets">Adjust a plan</a></p>
        ${rows.map(budgetRowHtml).join('')}
      </section>
    </div>
    <div class="stack">
      <section class="card">
        <h2>${icon('receipt', 19)} Coming out of the account next</h2>
        <p class="card-sub">The next bills to fall due. <a href="#/bills">See all bills</a></p>
        <ul class="mini-list">
          ${nextBills.map((b) => `<li><span>${esc(b.name)}<br><small>${esc(dueWords(b.due))} · ${esc(shortDate(b.due))}</small></span><span class="amt">${money(b.amount)}</span></li>`).join('')}
        </ul>
        <p class="card-sub" style="margin:12px 0 0">Still to pay in all: <strong>${money(unpaidBillsTotal())}</strong></p>
      </section>
      <section class="card">
        <h2>${icon('target', 19)} Savings goals</h2>
        <p class="card-sub">What the spare money is for. <a href="#/goals">See the goals</a></p>
        ${allGoals().map((g) => `<div class="budget-row">
          <div class="budget-top"><span class="budget-name"><span class="cat-ic">${goalIcon(g.id, 17)}</span>${esc(g.name)}</span><span class="budget-figs"><strong>${moneyWhole(g.saved)}</strong> of ${moneyWhole(g.target)}</span></div>
          <div class="bar"><span style="width:${Math.min(100, percent(g.saved, g.target))}%"></span></div>
        </div>`).join('')}
      </section>
      <section class="card">
        <h2>${icon('list', 19)} Latest entries</h2>
        <p class="card-sub">The newest lines in the ledger. <a href="#/transactions">See all entries</a></p>
        <ul class="mini-list">
          ${recent.map((tx) => `<li><span>${esc(tx.desc)}<br><small>${esc(dayLabel(tx.date))} · ${esc(categoryName(tx.cat))}</small></span><span class="amt">−${money(tx.amount)}</span></li>`).join('')}
        </ul>
      </section>
    </div>
  </div>`;
}

/* ---------------- Budgets ---------------- */

export function budgetsView(month) {
  const rows = budgetRows(month);
  const planned = rows.reduce((sum, r) => sum + r.budget, 0);
  const spent = rows.reduce((sum, r) => sum + r.spent, 0);
  return `${pageHead(`${monthTitle(month.key)} budgets`, 'One plan per category. Change a planned amount and the totals here, on the Overview and in the Insights move with it — the ledger is one set of books.')}
  <div class="stat-grid">
    ${statCard('Planned in all', money(planned), 'across 12 categories', 'wallet')}
    ${statCard('Spent so far', money(spent), 'added up from the ledger', 'cart', 'amber')}
    ${statCard('Plan left', money(planned - spent), 'before the month ends', 'target')}
    ${statCard('Categories over', String(rows.filter((r) => r.standing === 'over').length), 'past their planned amount', 'bolt', 'amber')}
  </div>
  <section class="card">
    <h2>${icon('wallet', 19)} The plan, category by category</h2>
    <p class="card-sub">Type a new planned amount and press Enter or click away — it takes effect at once.</p>
    <table>
      <thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Spent</th><th class="num hide-phone">Left</th><th style="width:26%">Standing</th></tr></thead>
      <tbody>
      ${rows.map((row) => `<tr>
        <td><span class="cat-cell"><span class="cat-ic ${row.standing === 'over' ? 'red' : row.standing === 'watch' ? 'amber' : ''}">${catIcon(row.id, 17)}</span><strong>${esc(row.name)}</strong></span></td>
        <td class="num"><input type="number" min="0" step="10" value="${row.budget}" data-budget-input="${row.id}" aria-label="Planned amount for ${esc(row.name)}" style="width:96px;text-align:right"></td>
        <td class="num">${money(row.spent)}</td>
        <td class="num hide-phone">${row.left >= 0 ? money(row.left) : `−${money(-row.left)}`}</td>
        <td>${barHtml(row)}<div style="margin-top:5px">${standingChip(row.standing)}</div></td>
      </tr>`).join('')}
      </tbody>
      <tfoot><tr><td>All categories</td><td class="num">${money(planned)}</td><td class="num">${money(spent)}</td><td class="num hide-phone">${money(planned - spent)}</td><td></td></tr></tfoot>
    </table>
  </section>`;
}

/* ---------------- Transactions ---------------- */

export function transactionsView(month, ui) {
  const [y, mo] = month.key.split('-').map(Number);
  const lastDay = new Date(y, mo, 0).getDate();
  const filtered = month.transactions.filter((tx) => {
    if (ui.txCat !== 'all' && tx.cat !== ui.txCat) return false;
    if (ui.txQuery) {
      const hay = `${tx.desc} ${tx.note} ${categoryName(tx.cat)}`.toLowerCase();
      if (!hay.includes(ui.txQuery.toLowerCase())) return false;
    }
    return true;
  });
  const sorted = [...filtered].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const total = filtered.reduce((sum, tx) => sum + tx.amount, 0);

  let lastDaySeen = '';
  const rowsHtml = sorted.map((tx) => {
    const header = tx.date !== lastDaySeen
      ? `<tr><td class="tx-day" colspan="4">${esc(dayLabel(tx.date))}</td></tr>`
      : '';
    lastDaySeen = tx.date;
    return `${header}<tr>
      <td class="tx-desc"><strong>${esc(tx.desc)}</strong>${tx.note ? `<small>${esc(tx.note)}</small>` : ''}</td>
      <td class="hide-phone"><span class="cat-cell"><span class="cat-ic">${catIcon(tx.cat, 15)}</span>${esc(categoryName(tx.cat))}</span></td>
      <td class="num tx-amount">−${money(tx.amount)}</td>
      <td class="num"><button type="button" class="icon-btn" data-delete-tx="${tx.id}" aria-label="Delete ${esc(tx.desc)}" title="Delete this entry">&times;</button></td>
    </tr>`;
  }).join('');

  return `${pageHead(`${monthTitle(month.key)} transactions`, 'Every expense in the ledger, newest first. Add one and the Overview, the budgets and the charts are redrawn from it.')}
  <section class="card" style="margin-bottom:16px">
    <h2>${icon('cart', 19)} Add an expense</h2>
    <p class="card-sub">Wages and other money in are set up once a month; this form is for money out.</p>
    <form id="tx-form">
      <div class="form-grid">
        <div><label for="tx-date">Date</label><input id="tx-date" type="date" required min="${month.key}-01" max="${month.key}-${String(lastDay).padStart(2, '0')}" value="${month.key}-25"></div>
        <div class="wide"><label for="tx-desc">What was it?</label><input id="tx-desc" type="text" required maxlength="60" placeholder="e.g. Greenway Market"></div>
        <div><label for="tx-cat">Category</label><select id="tx-cat">${categories.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>
        <div><label for="tx-amount">Amount ($)</label><input id="tx-amount" type="number" required min="0.01" step="0.01" placeholder="0.00"></div>
        <div class="wide"><label for="tx-note">Note (optional)</label><input id="tx-note" type="text" maxlength="60" placeholder="e.g. Weekly shop"></div>
      </div>
      <div class="form-actions"><button class="btn" type="submit">Add to the ledger</button><span class="form-note">It lands in ${esc(monthTitle(month.key))} and every total moves.</span></div>
    </form>
  </section>
  <section class="card">
    <div class="toolbar">
      <div class="grow"><label for="tx-search">Search the ledger</label><input id="tx-search" type="search" placeholder="Try &lsquo;market&rsquo;, &lsquo;petrol&rsquo;, &lsquo;school&rsquo;&hellip;" value="${esc(ui.txQuery)}"></div>
      <div><label for="tx-filter">Category</label><select id="tx-filter"><option value="all">All categories</option>${categories.map((c) => `<option value="${c.id}" ${ui.txCat === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
    </div>
    <table>
      <tbody>${rowsHtml || '<tr><td class="empty-note">Nothing in the ledger matches that. Clear the search or pick another category.</td></tr>'}</tbody>
      <tfoot><tr><td colspan="2">Showing ${filtered.length} of ${month.transactions.length} entries</td><td class="num">−${money(total)}</td><td></td></tr></tfoot>
    </table>
  </section>`;
}

/* ---------------- Bills ---------------- */

export function billsView() {
  const bills = [...allBills()].sort((a, b) => a.due.localeCompare(b.due));
  const unpaid = bills.filter((b) => !b.paid);
  const next = unpaid[0];
  const paidTotal = billsPaidInNovember.reduce((sum, b) => sum + b.amount, 0);
  // The next fortnight on one line: unpaid bills grouped by the day they
  // fall due, set along a strip from today (26 Nov) to the last bill (9 Dec).
  const byDay = new Map();
  for (const b of unpaid) {
    const slot = byDay.get(b.due) ?? { due: b.due, total: 0, names: [] };
    slot.total += b.amount;
    slot.names.push(b.name);
    byDay.set(b.due, slot);
  }
  const slots = [...byDay.values()].sort((a, b) => a.due.localeCompare(b.due));
  const timeline = `<section class="card" style="margin-bottom:16px">
    <h2>${icon('calendar', 19)} The next fortnight</h2>
    <p class="card-sub">Every bill still to leave the account, on the day it leaves. Rent on 1 Dec is the tall one — everything else is small change beside it.</p>
    <div class="timeline">
      ${slots.map((s, i) => {
        const pct = Math.max(2, Math.min(98, (daysUntil(s.due) / 13) * 100));
        return `<span class="tl-dot ${daysUntil(s.due) <= 3 ? 'soon' : ''}" style="left:${pct.toFixed(1)}%" title="${esc(s.names.join(' + '))} — ${esc(money(s.total))}"></span>
        <span class="tl-label ${i === 0 ? 'first' : ''} ${i === slots.length - 1 ? 'last' : ''}" style="left:${pct.toFixed(1)}%"><strong>${esc(shortDate(s.due))}</strong>${moneyWhole(s.total)}</span>`;
      }).join('')}
    </div>
  </section>`;
  return `${pageHead('Bills & what is still to pay', 'The regular payments that keep the house running, from today — Thursday 26 November 2026 — into December. Mark one paid and the amount still to pay falls at once.')}
  <div class="stat-grid">
    ${statCard('Still to pay', money(unpaidBillsTotal()), `${unpaid.length} bills between now and 9 Dec`, 'receipt', 'amber')}
    ${statCard('Next out', next ? money(next.amount) : '$0', next ? `${esc(next.name)}, ${esc(dueWords(next.due))}` : 'Nothing due', 'calendar')}
    ${statCard('Settled in November', money(paidTotal), 'five regular bills already paid', 'shield')}
    ${statCard('Biggest single bill', money(1795), 'Rent, due the 1st of the month', 'house')}
  </div>
  ${timeline}
  <div class="two-col">
    <section class="card">
      <h2>${icon('receipt', 19)} Falling due</h2>
      <p class="card-sub">In the order they will leave the account.</p>
      ${bills.map((b) => {
        const d = new Date(...b.due.split('-').map((v, i) => (i === 1 ? Number(v) - 1 : Number(v))));
        return `<div class="bill-row">
        <div class="bill-when"><strong>${d.getDate()}</strong><span>${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]}</span></div>
        <div class="bill-main">
          <div class="bill-name">${esc(b.name)}</div>
          <div class="bill-meta">${esc(b.detail)} · ${esc(b.method)} · ${b.paid ? 'paid for this cycle' : esc(dueWords(b.due))}</div>
        </div>
        <span class="bill-amt">${money(b.amount)}</span>
        ${b.paid ? '<span class="chip paid">Paid</span>' : `<span class="chip due">${esc(dueWords(b.due))}</span>`}
        <button type="button" class="btn ghost small" data-bill-toggle="${b.id}">${b.paid ? 'Undo' : 'Mark paid'}</button>
      </div>`;
      }).join('')}
    </section>
    <div class="stack">
      <section class="card">
        <h2>${icon('shield', 19)} Settled in November</h2>
        <p class="card-sub">Already out of the account this month.</p>
        <ul class="mini-list">
          ${billsPaidInNovember.map((b) => `<li><span>${esc(b.name)}<br><small>${esc(dayLabel(b.date))}</small></span><span class="amt">${money(b.amount)} <span class="chip paid">Paid</span></span></li>`).join('')}
        </ul>
      </section>
      <section class="card">
        <h2>How the household pays</h2>
        <p class="card-sub" style="margin-bottom:8px">Rent, power, water and the phones leave by auto-pay from the joint account, so a due date is never a surprise. Two bills are paid by hand on purpose: broadband and water, because both have been billed wrong before and get a look before they get the money.</p>
        <p class="card-sub" style="margin:0">The rule taped to the fridge: a bill is only ever marked paid here once it has left the bank.</p>
      </section>
    </div>
  </div>`;
}

/* ---------------- Savings goals ---------------- */

export function goalsView(month) {
  const goals = allGoals();
  const totalSaved = goals.reduce((sum, g) => sum + g.saved, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.target, 0);
  const nearest = goals
    .filter((g) => g.target > g.saved)
    .sort((a, b) => (a.target - a.saved) - (b.target - b.saved))[0];
  return `${pageHead('Savings goals', 'What the spare money is for. Money moves into a goal on payday and mid-month, before it can be spent by accident — add a top-up here and the goal and this month both record it.')}
  <div class="stat-grid">
    ${statCard('Saved in all', money(totalSaved), `of ${money(totalTarget)} planned`, 'target')}
    ${statCard('Moved this month', money(savedTotal(month)), `in ${esc(monthTitle(month.key))}`, 'wallet')}
    ${statCard('Goals on the board', String(goals.length), 'one per thing that matters', 'grid')}
    ${statCard('Nearest the line', nearest ? nearest.name : 'All funded', nearest ? `${money(nearest.target - nearest.saved)} still to go` : 'every goal is full', 'star', 'amber')}
  </div>
  <div class="goal-grid" style="margin-bottom:16px">
    ${goals.map((g) => {
      const pct = percent(g.saved, g.target);
      const rate = goalMonthlyRate(g.id);
      const toGo = g.target - g.saved;
      let paceNote;
      if (toGo <= 0) {
        paceNote = 'Fully funded — nothing more needs to move.';
      } else if (rate > 0) {
        const monthsNeeded = Math.ceil(toGo / rate);
        const when = new Date(2026, 10 + monthsNeeded, 1);
        const whenName = `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][when.getMonth()]} ${when.getFullYear()}`;
        paceNote = `At ${moneyWhole(rate)} a month, funded around ${whenName}.`;
      } else if (g.id === 'christmas') {
        paceNote = `${moneyWhole(toGo / 28)} a day from here closes it by Christmas Eve.`;
      } else {
        paceNote = 'Funded from month-end leftovers, after the monthly moves.';
      }
      return `<section class="card">
      <div class="goal-head">
        <span class="goal-ic">${goalIcon(g.id, 24)}</span>
        <div style="flex:1 1 auto;min-width:0">
          <h2 style="margin:0">${esc(g.name)}</h2>
          <p class="card-sub" style="margin:2px 0 0">${esc(g.note)}</p>
        </div>
        ${progressRing(pct, `${pct}%`, 'there', { size: 74, stroke: 8 })}
      </div>
      <div class="goal-amount" style="margin-top:12px">${money(g.saved)} <small>of ${money(g.target)}</small></div>
      <div class="bar" style="margin:10px 0 8px"><span style="width:${Math.min(100, pct)}%"></span></div>
      <p class="card-sub">${money(toGo)} to go · ${paceNote}</p>
      <div class="form-actions" style="margin-top:6px">
        <button type="button" class="btn small" data-goal-add="${g.id}" data-amount="25">Add $25</button>
        <button type="button" class="btn ghost small" data-goal-add="${g.id}" data-amount="100">Add $100</button>
      </div>
    </section>`;
    }).join('')}
  </div>
  <section class="card">
    <h2>${icon('wallet', 19)} Moved in ${esc(monthTitle(month.key))}</h2>
    <p class="card-sub">The transfers this month's Overview counts as savings.</p>
    <ul class="mini-list">
      ${month.contributions.map((c) => `<li><span>${esc(goalById(c.goalId)?.name ?? c.goalId)}<br><small>${esc(dayLabel(c.date))}</small></span><span class="amt">${money(c.amount)}</span></li>`).join('')}
    </ul>
  </section>`;
}

/* ---------------- Insights ---------------- */

export function insightsView(month) {
  const rows = budgetRows(month);
  const bySpent = [...rows].sort((a, b) => b.spent - a.spent);
  const top = bySpent.slice(0, 7);
  const rest = bySpent.slice(7).reduce((sum, r) => sum + r.spent, 0);
  const segments = top.map((r) => ({ label: r.name, value: r.spent }));
  if (rest > 0) segments.push({ label: 'Everything else', value: rest });
  const spent = spentTotal(month);
  const dining = rows.find((r) => r.id === 'dining');
  const groceries = rows.find((r) => r.id === 'groceries');
  const groceryTrips = month.transactions.filter((tx) => tx.cat === 'groceries').length;
  const sixSaved = trend.reduce((sum, t) => sum + t.saved, 0);
  const sixIncome = trend.reduce((sum, t) => sum + t.income, 0);
  const christmas = goalById('christmas');
  const prev = previousMonth(month);
  const prevRows = prev ? budgetRows(prev) : [];
  const movers = prev
    ? rows.map((r) => {
        const before = prevRows.find((p) => p.id === r.id)?.spent ?? 0;
        return { ...r, before, change: r.spent - before };
      }).sort((a, b) => Math.abs(b.change) - Math.abs(a.change)).slice(0, 8)
    : [];
  const closest = [...rows].filter((r) => r.standing !== 'over').sort((a, b) => b.share - a.share)[0];
  const diningInsight = dining.standing === 'over'
    ? `<div class="insight">
        <h3>Dining out is ${esc(monthTitle(month.key).split(' ')[0])}&rsquo;s leak</h3>
        <p>${money(dining.spent)} against a plan of ${money(dining.budget)} — the only category over its line. Two weekend meals did most of it. December's fix is already agreed: dining is capped at $150 until the 20th, then the cap lifts for the holidays.</p>
      </div>`
    : `<div class="insight">
        <h3>Nothing went over its line</h3>
        <p>Every category finished inside its plan. The closest call was ${esc(closest.name)} at ${money(closest.spent)} of ${money(closest.budget)} — ${percent(closest.spent, closest.budget)}% used, watched but never crossed.</p>
      </div>`;

  return `${pageHead('Insights', 'What the last six months of the ledger say, and what this household is doing about it. The charts are drawn from the same figures as every other page.')}
  <section class="card" style="margin-bottom:16px">
    <h2>${icon('chart', 19)} Six months in, out and saved</h2>
    <p class="card-sub"><span style="color:#17684c;font-weight:700">&#9632;</span> Money in &nbsp; <span style="color:#d98d22;font-weight:700">&#9632;</span> Money out &nbsp;·&nbsp; the amount kept is written under each month. November is the month in progress.</p>
    ${trendChart(trend)}
  </section>
  <section class="card" style="margin-bottom:16px">
    <h2>${icon('calendar', 19)} ${esc(monthTitle(month.key))} by week</h2>
    <p class="card-sub">The same month in four slices. Rent lands in week one, which is why it towers; the shape after that is the household's real rhythm.</p>
    ${weeklyBars(weeklySpend(month))}
  </section>
  <div class="two-col">
    <div class="stack">
    <section class="card">
      <h2>${icon('chart', 19)} ${esc(monthTitle(month.key))} spending, split</h2>
      <p class="card-sub">Every dollar out, by category.</p>
      ${shareDonut(segments, 'Spent', moneyWhole(spent))}
      <ul class="mini-list" style="margin-top:12px">
        ${segments.map((s, i) => `<li><span><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${donutColor(i)};margin-right:8px"></span>${esc(s.label)}</span><span class="amt">${money(s.value)} · ${percent(s.value, spent)}%</span></li>`).join('')}
      </ul>
    </section>
    ${prev ? `<section class="card">
      <h2>${icon('trendUp', 19)} What moved since ${esc(monthTitle(prev.key).split(' ')[0])}</h2>
      <p class="card-sub">The eight categories that changed the most, month on month.</p>
      <table>
        <thead><tr><th>Category</th><th class="num">${esc(monthTitle(prev.key).split(' ')[0])}</th><th class="num">${esc(monthTitle(month.key).split(' ')[0])}</th><th class="num">Change</th></tr></thead>
        <tbody>
        ${movers.map((r) => `<tr>
          <td><span class="cat-cell"><span class="cat-ic">${catIcon(r.id, 15)}</span>${esc(r.name)}</span></td>
          <td class="num">${money(r.before)}</td>
          <td class="num"><strong>${money(r.spent)}</strong></td>
          <td class="num">${deltaPill(r.spent, r.before, true)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </section>` : ''}
    </div>
    <div class="stack">
      <section class="card">
        <h2>${icon('bolt', 19)} What stands out</h2>
        ${diningInsight}
        <div class="insight">
          <h3>Groceries: more trips, smaller baskets</h3>
          <p>${groceryTrips} shops so far totalling ${money(groceries.spent)}, an average of ${money(groceries.spent / groceryTrips)} a trip, with ${money(groceries.left)} of the plan left and one weekly shop still to come. On track, but with no room for a big festive shop inside the plan.</p>
        </div>
        <div class="insight">
          <h3>The savings habit is holding</h3>
          <p>${money(savedTotal(month))} moved to goals this month, ${percent(savedTotal(month), incomeTotal(month))}% of the money in. Across six months the household has kept ${money(sixSaved)} of ${money(sixIncome)} — about ${percent(sixSaved, sixIncome)}% — through a car repair, a hot August and back-to-school.</p>
        </div>
        <div class="insight">
          <h3>December will feel tighter than it is</h3>
          <p>${money(unpaidBillsTotal())} of bills fall due between 27 November and 9 December, and rent is most of it. The Christmas goal is ${money(christmas.target - christmas.saved)} short of its ${money(christmas.target)} with 29 days to go — $10 a day closes it, which is exactly the plan.</p>
        </div>
      </section>
      <section class="card">
        <h2>${icon('book', 19)} The household rules</h2>
        <p class="card-sub" style="margin:0 0 8px">1. Savings move on payday, not from what is left over.</p>
        <p class="card-sub" style="margin:0 0 8px">2. A category that goes over borrows from next month's fun, never from a goal.</p>
        <p class="card-sub" style="margin:0">3. The ledger is updated the day money moves, so the Overview is never a surprise.</p>
      </section>
    </div>
  </div>`;
}

/* ---------------- Not found ---------------- */

export function notFoundView() {
  return `${pageHead('That page is not in the ledger', 'The address does not match any page of this budget. Everything the household keeps is one of the sections on the left.')}
  <section class="card"><p style="margin:0">Start from the <a href="#/">Overview</a>, or jump to <a href="#/budgets">Budgets</a>, <a href="#/transactions">Transactions</a>, <a href="#/bills">Bills</a>, <a href="#/goals">Savings goals</a> or <a href="#/insights">Insights</a>.</p></section>`;
}
