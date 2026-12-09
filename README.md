# train360

A small real-time **train visibility dashboard** built with React, TypeScript,
and Vite. It lists active trains, shows a summary of key metrics, and links
through to a detail page per train.

> **Sample data only.** Every train, city, and commodity in this project is
> invented for demonstration. There is no connection to any real railroad or
> operational system.

## Features

- Dashboard with summary KPIs (active trains, on time, delayed, total cars)
- Sortable-by-eye table of active trains with status badges
- Status filter
- Per-train detail page (origin, destination, departure, commodity, cars, speed)
- Hash-based routing, so it hosts on any static file server
- Unit tests with Vitest + Testing Library

## Getting started

```sh
npm install
npm run dev      # http://localhost:5173
```

## Scripts

| Command             | Description                        |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start the dev server               |
| `npm run build`     | Type-check and build to `dist/`    |
| `npm run preview`   | Preview the production build       |
| `npm run lint`      | Lint with ESLint                   |
| `npm run typecheck` | Type-check only                    |
| `npm test`          | Run the test suite                 |

## Project layout

```
src/
  components/   Reusable UI (table, status badge)
  data/         Synthetic dataset
  lib/          Formatting helpers
  pages/        Route-level pages (Dashboard, TrainDetails)
  types.ts      Shared domain types
```

## Tech stack

React 19 · TypeScript · Vite · React Router · Vitest · Testing Library

## License

MIT
