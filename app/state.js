// The working state of the ledger. The figures in data.js are copied here
// once, and every change a visitor makes — adding or deleting a transaction,
// marking a bill paid, topping up a goal, adjusting a budget — happens to
// this copy, so all pages stay in step. Nothing is sent anywhere and nothing
// is stored: reload the page and the household is back to its starting shape.

import { bills, billsPaidInNovember, categories, goals, months, trend } from './data.js';

const store = {
  months: structuredClone(months),
  bills: structuredClone(bills),
  goals: structuredClone(goals),
  monthIndex: months.length - 1,
  nextTxId: 1,
};

export { billsPaidInNovember, categories, trend };

export function currentMonth() {
  return store.months[store.monthIndex];
}

export function monthIndex() {
  return store.monthIndex;
}

export function monthCount() {
  return store.months.length;
}

export function setMonthIndex(index) {
  store.monthIndex = Math.max(0, Math.min(store.months.length - 1, index));
}

export function categoryName(catId) {
  const found = categories.find((c) => c.id === catId);
  return found ? found.name : catId;
}

export function incomeTotal(month) {
  return month.income.reduce((sum, item) => sum + item.amount, 0);
}

export function spentTotal(month) {
  return month.transactions.reduce((sum, tx) => sum + tx.amount, 0);
}

export function savedTotal(month) {
  return month.contributions.reduce((sum, item) => sum + item.amount, 0);
}

// What is left of the month's income once spending and saving are out.
export function leftToSpend(month) {
  return incomeTotal(month) - spentTotal(month) - savedTotal(month);
}

export function categorySpent(month, catId) {
  return month.transactions
    .filter((tx) => tx.cat === catId)
    .reduce((sum, tx) => sum + tx.amount, 0);
}

// One row per category: what was planned, what the ledger says was spent,
// and the standing of the two. Standing is judged on the share used:
// under 85% is on track, up to the line is close, past it is over.
export function budgetRows(month) {
  return categories.map((cat) => {
    const budget = month.budgets[cat.id] ?? 0;
    const spent = categorySpent(month, cat.id);
    const share = budget > 0 ? spent / budget : 0;
    const standing = share > 1 ? 'over' : share >= 0.85 ? 'watch' : 'ok';
    return { id: cat.id, name: cat.name, budget, spent, left: budget - spent, share, standing };
  });
}

export function addTransaction(month, { date, desc, note, cat, amount }) {
  const tx = { id: `u${store.nextTxId++}`, date, desc, note: note || '', cat, amount };
  month.transactions.push(tx);
  return tx;
}

export function deleteTransaction(month, txId) {
  month.transactions = month.transactions.filter((tx) => tx.id !== txId);
}

export function setBudget(month, catId, amount) {
  month.budgets[catId] = amount;
}

export function allBills() {
  return store.bills;
}

export function toggleBillPaid(billId) {
  const bill = store.bills.find((b) => b.id === billId);
  if (bill) bill.paid = !bill.paid;
}

export function unpaidBillsTotal() {
  return store.bills.filter((b) => !b.paid).reduce((sum, b) => sum + b.amount, 0);
}

export function allGoals() {
  return store.goals;
}

export function goalById(goalId) {
  return store.goals.find((g) => g.id === goalId);
}

// A contribution counts twice, on purpose: the goal's balance grows, and the
// current month records the move, so the Overview's "moved to savings" and
// the Goals page never disagree.
export function addContribution(month, goalId, amount, dateIso) {
  const goal = goalById(goalId);
  if (!goal) return;
  goal.saved += amount;
  month.contributions.push({ goalId, amount, date: dateIso });
}
