# Centsible

A personal expense tracker built with React, TypeScript and Tailwind CSS. Track spending and income, set monthly budgets per category, and see where your money goes with clean SVG charts. All data stays in your browser via localStorage, so there is no backend and no account needed.

## Features

- **Dashboard** with monthly totals, budget alerts and recent activity
- **Transactions** with search, category and type filters, sorting, and a month picker
- **Add and edit** transactions with client-side validation, plus delete with confirmation
- **Budgets** with per-category monthly limits, progress bars and over-budget warnings
- **Reports** with a category breakdown donut, a six month spending bar chart, and a savings rate summary
- **Settings** for currency display, JSON export and import, and clearing all data
- Seeded with realistic sample data on first run so every page has something to show

## Tech stack

| Area | Choice |
|------|--------|
| Framework | React 19 with TypeScript |
| Build tool | Vite |
| Routing | React Router |
| Styling | Tailwind CSS v4 |
| State | React Context and useReducer |
| Persistence | localStorage with a typed storage layer |
| Charts | Hand-rolled SVG (no chart library) |

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/   Reusable UI: layout, charts, form, dialogs, badges
  context/      App state: context, reducer, useApp hook
  lib/          Pure helpers: storage, money, dates, stats, seed data
  pages/        One component per route
  types/        Domain types and the category model
```

## Notes on design decisions

- State lives in a single reducer so every mutation is explicit and easy to trace.
- The chart palette was validated for colorblind safety and contrast; legends and gaps between segments carry identity alongside color.
- Charts are plain SVG components to keep the bundle small and show how they work under the hood.
- Amounts are stored as plain numbers and formatted with Intl.NumberFormat at display time.
