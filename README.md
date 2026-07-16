# Centsible

A personal expense tracker built with React, TypeScript and Tailwind CSS. Track spending and income, set monthly budgets per category, and see where your money goes with clean SVG charts. Accounts, transactions, budgets and settings are stored in a Laravel API backed by Postgres, so your data follows you across devices.

## Features

- **Accounts** with email/password registration and login (Sanctum token auth)
- **Dashboard** with monthly totals, budget alerts and recent activity
- **Transactions** with search, category and type filters, sorting, and a month picker
- **Add and edit** transactions with client-side and server-side validation, plus delete with confirmation
- **Budgets** with per-category monthly limits, progress bars and over-budget warnings
- **Reports** with a category breakdown donut, a six month spending bar chart, and a savings rate summary
- **Settings** for currency display, JSON export and import, and clearing all data

## Tech stack

| Area | Choice |
|------|--------|
| Framework | React 19 with TypeScript |
| Build tool | Vite |
| Routing | React Router, with a `ProtectedRoute` guard for authenticated pages |
| Styling | Tailwind CSS v4 |
| Data fetching | axios + TanStack Query, talking to the sibling `centsible-laravel-api` backend |
| Auth state | React Context (`AuthContext`), token persisted in localStorage |
| Charts | Hand-rolled SVG (no chart library) |

## Getting started

This app needs the `centsible-laravel-api` backend running somewhere reachable. For local development:

```bash
# in centsible-laravel-api
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate --seed
php artisan serve
```

Then, in this repo:

```bash
cp .env.example .env.local
npm install
npm run dev
```

`.env.example` points `VITE_API_URL` at `http://localhost:8000/api`, matching `php artisan serve`'s default port. Open the printed local URL, register an account, and start tracking.

To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/   Reusable UI: layout, charts, form, dialogs, badges, loading/error states
  context/      Auth state: context, provider, useAuth hook
  hooks/        TanStack Query hooks per resource (categories, transactions, budgets, settings, reports, data)
  lib/api/      Typed axios functions per API resource, plus the shared client and error helpers
  lib/          Other pure helpers: money, dates, category lookup
  pages/        One component per route, including Login/Register
  types/        Domain types shared across the app and the API client
```

## Notes on design decisions

- Server state lives in TanStack Query (cached, invalidated per mutation); Context is reserved for auth only, not domain data.
- The chart palette was validated for colorblind safety and contrast; legends and gaps between segments carry identity alongside color.
- Charts are plain SVG components to keep the bundle small and show how they work under the hood.
- Amounts are stored as plain numbers and formatted with Intl.NumberFormat at display time.
- The API returns bare JSON (no `{ data: ... }` envelope) and Sanctum bearer tokens rather than cookies, so the axios client attaches `Authorization: Bearer <token>` per request instead of using `withCredentials`.

## Deployment

Target topology: **Vercel** (this app) <-> **Render** (API) <-> **Supabase** (Postgres).

1. Deploy `centsible-laravel-api` to Render first (see its README) and note its URL, e.g. `https://centsible-api.onrender.com`.
2. Deploy this repo to Vercel. Set the environment variable `VITE_API_URL` to `https://centsible-api.onrender.com/api`.
3. Set the Render service's `FRONTEND_URL` to your Vercel production URL so CORS allows it. If you want Vercel preview deployments (per-PR subdomains) to work too, set `FRONTEND_URL_PATTERN` on Render to a regex matching your preview URLs.
4. `vercel.json` in this repo rewrites all paths to `index.html`, so React Router's client-side routes resolve correctly on refresh and deep links.
