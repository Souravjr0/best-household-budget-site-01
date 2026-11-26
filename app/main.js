// The router and the wiring. The site is one page with hash routes —
//   #/               the overview      #/bills         what is still to pay
//   #/budgets        the plans         #/goals         savings goals
//   #/transactions   the ledger        #/insights      six months, read
// Every render rebuilds the main element from state.js and then wires the
// controls that page carries, so a button always acts on the figures the
// visitor is looking at. window.__shotReady is false while a page renders
// and true once it is on screen, so a screenshot script knows when to shoot.

import {
  addContribution, addTransaction, currentMonth, deleteTransaction, monthCount,
  monthIndex, setBudget, setMonthIndex, toggleBillPaid,
} from './state.js';
import { monthTitle } from './format.js';
import {
  billsView, budgetsView, dashboardView, goalsView, insightsView, notFoundView, transactionsView,
} from './views.js';

const app = document.getElementById('app');
const monthLabel = document.getElementById('month-label');
const monthPrev = document.getElementById('month-prev');
const monthNext = document.getElementById('month-next');

// What the transactions page is filtered to; kept here so re-renders after
// an add or a delete do not throw the visitor's search away.
const ui = { txCat: 'all', txQuery: '' };

const routes = {
  dashboard: { title: 'Overview', view: (month) => dashboardView(month) },
  budgets: { title: 'Budgets', view: (month) => budgetsView(month) },
  transactions: { title: 'Transactions', view: (month) => transactionsView(month, ui) },
  bills: { title: 'Bills', view: () => billsView() },
  goals: { title: 'Savings goals', view: (month) => goalsView(month) },
  insights: { title: 'Insights', view: (month) => insightsView(month) },
};

function routeName() {
  const match = location.hash.match(/^#\/([a-z]+)/);
  if (!match) return 'dashboard';
  return Object.hasOwn(routes, match[1]) ? match[1] : 'missing';
}

function wire(month, name) {
  if (name === 'budgets') {
    app.querySelectorAll('[data-budget-input]').forEach((input) => {
      input.addEventListener('change', () => {
        const amount = Number(input.value);
        if (Number.isFinite(amount) && amount >= 0) setBudget(month, input.dataset.budgetInput, amount);
        render();
      });
    });
  }
  if (name === 'transactions') {
    const form = document.getElementById('tx-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const amount = Number(document.getElementById('tx-amount').value);
      const desc = document.getElementById('tx-desc').value.trim();
      if (!desc || !Number.isFinite(amount) || amount <= 0) return;
      addTransaction(month, {
        date: document.getElementById('tx-date').value,
        desc,
        note: document.getElementById('tx-note').value.trim(),
        cat: document.getElementById('tx-cat').value,
        amount,
      });
      render();
    });
    const search = document.getElementById('tx-search');
    search.addEventListener('input', () => {
      ui.txQuery = search.value;
      render();
      const again = document.getElementById('tx-search');
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });
    document.getElementById('tx-filter').addEventListener('change', (event) => {
      ui.txCat = event.target.value;
      render();
    });
    app.querySelectorAll('[data-delete-tx]').forEach((button) => {
      button.addEventListener('click', () => {
        deleteTransaction(month, button.dataset.deleteTx);
        render();
      });
    });
  }
  if (name === 'bills') {
    app.querySelectorAll('[data-bill-toggle]').forEach((button) => {
      button.addEventListener('click', () => {
        toggleBillPaid(button.dataset.billToggle);
        render();
      });
    });
  }
  if (name === 'goals') {
    app.querySelectorAll('[data-goal-add]').forEach((button) => {
      button.addEventListener('click', () => {
        addContribution(month, button.dataset.goalAdd, Number(button.dataset.amount), `${month.key}-26`);
        render();
      });
    });
  }
}

function render() {
  window.__shotReady = false;
  const month = currentMonth();
  const name = routeName();
  monthLabel.textContent = monthTitle(month.key);
  monthPrev.disabled = monthIndex() === 0;
  monthNext.disabled = monthIndex() === monthCount() - 1;
  document.querySelectorAll('#sidenav a').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === name);
  });
  if (name === 'missing') {
    document.title = 'Not in the ledger | Hearth & Ledger';
    app.innerHTML = notFoundView();
  } else {
    document.title = `${routes[name].title} | Hearth & Ledger`;
    app.innerHTML = routes[name].view(month);
    wire(month, name);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

monthPrev.addEventListener('click', () => { setMonthIndex(monthIndex() - 1); render(); });
monthNext.addEventListener('click', () => { setMonthIndex(monthIndex() + 1); render(); });
window.addEventListener('hashchange', render);
render();
