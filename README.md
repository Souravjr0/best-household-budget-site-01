# Hearth & Ledger — Household Budget

[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Souravjr0/best-household-budget-site-01/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Souravjr0/best-household-budget-site-01/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

An entry for make.fun's [best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457) bounty.

Hearth & Ledger is a complete household budget for one home — the Carter household at 14 Maple Row — kept as a single ledger that every page reads from, so the figures never disagree:

- **Overview** — the month at a glance under a hero band: what is left to spend, the month's money split between out, saved and left as a flow bar, and a savings-rate ring; then money in, money out, moved to savings and bills still to pay, each compared with last month; a chart of where the money went; every category budget with its standing and its own icon; the next bills due; the savings goals; the latest entries. A month switcher in the header steps through September, October and November 2026, each with its own ledger.
- **Budgets** — one plan per category across 12 categories, with planned amounts you can edit in place; totals everywhere move with an edit.
- **Transactions** — the full ledger for the month, grouped by day, with search, a category filter, an add-an-expense form and a delete button on every entry. Adding or deleting redraws the Overview, the budgets and the charts.
- **Bills** — every regular payment falling due from 26 November into December on a fortnight timeline and in the order it leaves the account, with a "mark paid" button that lowers the still-to-pay total at once, plus the bills already settled in November.
- **Savings goals** — four goals (emergency fund, a Lisbon trip, the next car, Christmas) with balances, progress rings, a "funded by" projection from each goal's monthly pace, and top-up buttons that record the move in both the goal and the month.
- **Insights** — six months of money in against money out as a chart drawn by the site itself, the month in weekly slices, the month's spending split as a donut, a table of what moved most since last month, and written notes on what stands out: the dining leak, the grocery pattern, the savings habit, December's squeeze.

All figures are realistic sample data baked into the site (three months of income, budgets and 96 ledger entries, eleven upcoming bills, four goals), and all of it is internally consistent: category spending is always added up from the transactions, never stored separately.

## Running it

The site is plain static files under `app/` — no build step, no network requests, nothing loaded from anywhere else. Serve the folder with any static server, or use the small one included:

```
node serve.ts            # serves app/ at http://localhost:8080
node serve.ts --port N   # on another port
```

Then open the address in a desktop browser or a phone. The layout adapts down to a 390px phone screen.

## Handing it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` into the output directory and writes `dossier.json` there with the vendored make.fun library in `vendor/makefun-frontend.ts`, which is the kit's copy, unchanged:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`screenshots/` holds four real renders of the site running — the overview, the budgets page and the transactions page on a desktop, and the overview on a phone — described in `shots.json`.

## Layout

- `main.ts` — the hand-in program
- `serve.ts` — a tiny local server for `app/`
- `app/index.html` — the page shell: header, month switcher, section navigation
- `app/style.css` — all styling, including the phone layout
- `app/data.js` — the household's ledger as first set up: months, bills, goals, trend
- `app/state.js` — the working copy of the ledger and every change a visitor can make to it
- `app/format.js` — money, date and percentage formatting, shared by all pages
- `app/charts.js` — the charts, drawn as inline SVG by the site's own code
- `app/views.js` — the six pages, one function each
- `app/main.js` — the hash router and the wiring for every control

Licensed under the MIT License (see `LICENSE`).
