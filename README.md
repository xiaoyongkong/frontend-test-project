# Tidal Conservatory – React + Bun

Feature-rich React 19 + TypeScript dashboard simulating a reef rescue command center. Built with Bun, Vite, Redux Toolkit, React Query, i18next, and a fully responsive layout that includes theming, localization, and reusable UI modules.

## Highlights

- **Dynamic theming & i18n** via a reducer-driven `GlobalProvider`, localStorage persistence, and i18next (English, Portuguese, Spanish, Chinese).
- **Mission control with Redux Toolkit** (dispatchable status updates, real-time notes) and tastefully styled cards with analytics.
- **Data fetching & charts** powered by React Query + Recharts to mock telemetry and partner signals.
- **Responsive layout** featuring a collapsible sidebar, topbar search, configurable filters, and multiple pages (Dashboard, Missions, Collections, Labs).
- **Custom dropdown components** so filter menus and language picker respect dark/light themes.
- **Testing & linting** with Vitest + Testing Library and ESLint 9.
- **Auth gate** with a lightweight local datastore (`admin` / `admin`) guarding the dashboard routes.

## Getting Started (Bun)

```bash
# dependencies
bun install

# development
bun run dev

# lint
bun run lint

# tests
bun run test

# production build
bun run build

# default credentials
# user: admin
# pass: admin
```

## Docker

```bash
docker build -t tidal-conservatory .
docker run -p 4173:4173 tidal-conservatory
```
Visit `http://localhost:4173`.

## Project Structure

- `src/components` – sidebar, topbar, dropdowns, and shared cards.
- `src/pages` – Dashboard, Missions, Collections, Labs.
- `src/state` – Redux slices (missions) + global context for theme/language/sidebar.
- `src/services` – mock APIs for telemetry and partners.
- `src/data` – curated specimen collections.
- `src/pages/auth` – login view protecting the dashboard.
- `src/i18n.ts` – multilingual resources (EN/PT/ES/ZH).

## Tests

Run `bun run test`. Coverage includes:

- `state/globalContext.test.ts` – verifies theme/language reducer behavior.
- `state/missionsSlice.test.ts` – mission status updates and note insertion.
- `pages/Missions.test.tsx` – ensures filters and status buttons work end-to-end.

## Makefile Shortcuts

- `make install`, `make dev`, `make build`, `make test`, `make lint`
- `make docker-build`, `make docker-run`

Feel free to extend the mock data, connect real APIs, or add new pages—the codebase is structured for quick iteration while showcasing modern React practices.***
