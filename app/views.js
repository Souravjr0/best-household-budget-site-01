// The six pages of the site, each a function that returns the HTML for the
// main element. Every figure comes from state.js at render time, so a change
// made on one page — a new expense, a paid bill, a topped-up goal — is
// already true on all the others when they are visited next.

import { categoryBars, donutColor, shareDonut, trendChart } from './charts.js';
import { dayLabel, dueWords, esc, money, moneyWhole, monthTitle, percent, shortDate } from './format.js';
import {
  allBills, allGoals, billsPaidInNovember, budgetRows, categories, categoryName,
  goalById, incomeTotal, leftToSpend, savedTotal, spentTotal, trend, unpaidBillsTotal,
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
  return `<div class="budget-row">
    <div class="budget-top">
      <span class="budget-name">${esc(row.name)} ${standingChip(row.standing)}</span>
      <span class="budget-figs"><strong>${money(row.spent)}</strong> of ${money(row.budget)} · ${left}</span>
    </div>
    ${barHtml(row)}
  </div>`;
}

function statCard(label, value, note) {
  return `<div class="card stat">
    <div class="stat-label">${esc(label)}</div>
    <div class="stat-value">${esc(value)}</div>
    <div class="stat-note">${note}</div>
  </div>`;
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
  const topRows = [...rows].sort((a, b) => b.spent - a.spent).slice(0, 8);
  const nextBills = allBills().filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
  const recent = [...month.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const rate = percent(saved, income);

  return `${pageHead(`${monthTitle(month.key)} at a glance`, 'The Carter household, 14 Maple Row. Every figure below is added up from the same ledger, so the pages of this site never disagree.')}
  <div class="stat-grid">
    ${statCard('Money in', money(income), `${month.income.length} payments received`)}
    ${statCard('Money out', money(spent), `${month.transactions.length} entries in the ledger`)}
    ${statCard('Moved to savings', money(saved), `<strong>${rate}%</strong> of the money in`)}
    ${statCard('Left to spend', money(left), `after spending and saving`)}
  </div>
  <div class="two-col">
    <div class="stack">
      <section class="card">
        <h2>Where the money went</h2>
        <p class="card-sub">The eight biggest categories this month, from the ledger itself.</p>
        ${categoryBars(topRows)}
      </section>
      <section class="card">
        <h2>Category budgets</h2>
        <p class="card-sub">What was planned against what the ledger says. <a href="#/budgets">Adjust a plan</a></p>
        ${rows.map(budgetRowHtml).join('')}
      </section>
    </div>
    <div class="stack">
      <section class="card">
        <h2>Coming out of the account next</h2>
        <p class="card-sub">The next bills to fall due. <a href="#/bills">See all bills</a></p>
        <ul class="mini-list">
          ${nextBills.map((b) => `<li><span>${esc(b.name)}<br><small>${esc(dueWords(b.due))} · ${esc(shortDate(b.due))}</small></span><span class="amt">${money(b.amount)}</span></li>`).join('')}
        </ul>
        <p class="card-sub" style="margin:12px 0 0">Still to pay in all: <strong>${money(unpaidBillsTotal())}</strong></p>
      </section>
      <section class="card">
        <h2>Savings goals</h2>
        <p class="card-sub">What the spare money is for. <a href="#/goals">See the goals</a></p>
        ${allGoals().map((g) => `<div class="budget-row">
          <div class="budget-top"><span class="budget-name">${esc(g.name)}</span><span class="budget-figs"><strong>${moneyWhole(g.saved)}</strong> of ${moneyWhole(g.target)}</span></div>
          <div class="bar"><span style="width:${Math.min(100, percent(g.saved, g.target))}%"></span></div>
        </div>`).join('')}
      </section>
      <section class="card">
        <h2>Latest entries</h2>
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
    ${statCard('Planned in all', money(planned), 'across 12 categories')}
    ${statCard('Spent so far', money(spent), 'added up from the ledger')}
    ${statCard('Plan left', money(planned - spent), 'before the month ends')}
    ${statCard('Categories over', String(rows.filter((r) => r.standing === 'over').length), 'past their planned amount')}
  </div>
  <section class="card">
    <h2>The plan, category by category</h2>
    <p class="card-sub">Type a new planned amount and press Enter or click away — it takes effect at once.</p>
    <table>
      <thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Spent</th><th class="num hide-phone">Left</th><th style="width:26%">Standing</th></tr></thead>
      <tbody>
      ${rows.map((row) => `<tr>
        <td><strong>${esc(row.name)}</strong></td>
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
      <td class="hide-phone">${esc(categoryName(tx.cat))}</td>
      <td class="num tx-amount">−${money(tx.amount)}</td>
      <td class="num"><button type="button" class="icon-btn" data-delete-tx="${tx.id}" aria-label="Delete ${esc(tx.desc)}" title="Delete this entry">&times;</button></td>
    </tr>`;
  }).join('');

  return `${pageHead(`${monthTitle(month.key)} transactions`, 'Every expense in the ledger, newest first. Add one and the Overview, the budgets and the charts are redrawn from it.')}
  <section class="card" style="margin-bottom:16px">
    <h2>Add an expense</h2>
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
  return `${pageHead('Bills & what is still to pay', 'The regular payments that keep the house running, from today — Thursday 26 November 2026 — into December. Mark one paid and the amount still to pay falls at once.')}
  <div class="stat-grid">
    ${statCard('Still to pay', money(unpaidBillsTotal()), `${unpaid.length} bills between now and 9 Dec`)}
    ${statCard('Next out', next ? money(next.amount) : '$0', next ? `${esc(next.name)}, ${esc(dueWords(next.due))}` : 'Nothing due')}
    ${statCard('Settled in November', money(paidTotal), 'five regular bills already paid')}
    ${statCard('Biggest single bill', money(1795), 'Rent, due the 1st of the month')}
  </div>
  <div class="two-col">
    <section class="card">
      <h2>Falling due</h2>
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
        <h2>Settled in November</h2>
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
    ${statCard('Saved in all', money(totalSaved), `of ${money(totalTarget)} planned`)}
    ${statCard('Moved this month', money(savedTotal(month)), `in ${esc(monthTitle(month.key))}`)}
    ${statCard('Goals on the board', String(goals.length), 'one per thing that matters')}
    ${statCard('Nearest the line', nearest ? nearest.name : 'All funded', nearest ? `${money(nearest.target - nearest.saved)} still to go` : 'every goal is full')}
  </div>
  <div class="goal-grid" style="margin-bottom:16px">
    ${goals.map((g) => {
      const pct = percent(g.saved, g.target);
      return `<section class="card">
      <h2>${esc(g.name)}</h2>
      <p class="card-sub">${esc(g.note)}</p>
      <div class="goal-amount">${money(g.saved)} <small>of ${money(g.target)}</small></div>
      <div class="bar" style="margin:10px 0 8px"><span style="width:${Math.min(100, pct)}%"></span></div>
      <p class="card-sub">${pct}% there · ${money(g.target - g.saved)} to go</p>
      <div class="form-actions" style="margin-top:6px">
        <button type="button" class="btn small" data-goal-add="${g.id}" data-amount="25">Add $25</button>
        <button type="button" class="btn ghost small" data-goal-add="${g.id}" data-amount="100">Add $100</button>
      </div>
    </section>`;
    }).join('')}
  </div>
  <section class="card">
    <h2>Moved in ${esc(monthTitle(month.key))}</h2>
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

  return `${pageHead('Insights', 'What the last six months of the ledger say, and what this household is doing about it. The charts are drawn from the same figures as every other page.')}
  <section class="card" style="margin-bottom:16px">
    <h2>Six months in, out and saved</h2>
    <p class="card-sub"><span style="color:#1e6b4f;font-weight:700">&#9632;</span> Money in &nbsp; <span style="color:#dd9426;font-weight:700">&#9632;</span> Money out &nbsp;·&nbsp; the amount kept is written under each month. November is the month in progress.</p>
    ${trendChart(trend)}
  </section>
  <div class="two-col">
    <section class="card">
      <h2>${esc(monthTitle(month.key))} spending, split</h2>
      <p class="card-sub">Every dollar out, by category.</p>
      ${shareDonut(segments, 'Spent', moneyWhole(spent))}
      <ul class="mini-list" style="margin-top:12px">
        ${segments.map((s, i) => `<li><span><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${donutColor(i)};margin-right:8px"></span>${esc(s.label)}</span><span class="amt">${money(s.value)} · ${percent(s.value, spent)}%</span></li>`).join('')}
      </ul>
    </section>
    <div class="stack">
      <section class="card">
        <h2>What stands out</h2>
        <div class="insight">
          <h3>Dining out is ${esc(monthTitle(month.key).split(' ')[0])}&rsquo;s leak</h3>
          <p>${money(dining.spent)} against a plan of ${money(dining.budget)} — the only category over its line. Two weekend meals did most of it. December's fix is already agreed: dining is capped at $150 until the 20th, then the cap lifts for the holidays.</p>
        </div>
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
        <h2>The household rules</h2>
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
