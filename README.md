# TaxiBy

TaxiBy is a production-oriented coordination platform that augments South African minibus taxi operations. The repository currently contains the Phase 1 development foundation and the TaxiBy v2 passenger app (light mode) built against sample data.

## Repository layout

```text
src/            TaxiBy passenger app (React + Vite, light mode)
apps/api/       Minimal TypeScript REST API foundation
infrastructure/ Reserved for deployment assets
.github/        CI workflow
```

## Passenger app (light mode)

The app in `src/` implements the TaxiBy v2 passenger experience for the Lephalale pilot:

- Phone + SMS code sign in (demo code `482913`)
- **RankAssist** – rank board, next to leave, choose a taxi, seat request, marshal confirmation, ticket
- **LongHaul** – scheduled departures, seat booking with arrive-by hold, QR ticket
- **TownRide** – fixed-fare ride request, live driver map, masked call / message / share / safety sheets
- **FlexRide** (family trip) and **PartyBuddy** (night out) group requests
- My trips, profile, privacy controls and the TownRide driver application

Sample data is seeded in `src/data/seed.ts` and app state lives in `src/store/TaxiByContext.tsx`. Maps use OpenStreetMap tiles via Leaflet.

The initial API is deliberately dependency-light. It exposes only `GET /health` and uses Node.js HTTP primitives while the domain boundaries are reviewed.

## Requirements

- Node.js 22+
- pnpm 12+
- Docker and Docker Compose

## Setup

```bash
npm install
cp .env.example .env
```

Start local PostgreSQL/PostGIS and Redis:

```bash
docker compose up -d
```

Run the React web app in development mode:

```bash
npm run dev
```

Open `http://localhost:5173` to view the app.

Run the API in a separate terminal:

```bash
npm run dev:api
```

Health check: `http://localhost:3001/health`

## Quality commands

```bash
npm test
npm run lint
npm run format:check
npm run build
```

## Phase 2 decisions to review

- Confirm whether the API should remain a package in this monorepo or move to a dedicated service workspace.
- Select the database migration/query layer after the domain model is approved.
- Confirm authentication ownership and role boundaries before adding users or sessions.
- Confirm the first pilot geography, rank model, and operational assumptions before implementing geospatial behavior.

No external integrations, booking logic, payments, GPS tracking, WebSockets, or seat inventory behavior are included in this phase.
