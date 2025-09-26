# EasyWealth AI

EasyWealth AI is a production-ready prototype for an Indian investment guidance platform. It blends AI-assisted onboarding, smart calculators and live market data to build personalised recommendations that evolve with every insight.

## Features

- **Landing dashboard** with live market rail, SIP/SWP/FIRE calculators, insights and notification centre.
- **AI onboarding wizard** powered by Google Gemini (1.5 Pro + Flash) to analyse client intent, risk comfort and cashflow.
- **Results workspace** that explains recommended asset allocation, rationale and saved scenarios.
- **Markets deep dive** pages for indices, currencies, commodities and crypto instruments.
- **Financial calculators** for SIP, SWP, FIRE and goal planning with parity-tested maths vs. spreadsheet models.
- **Settings hub** for profile tweaks, CSV data controls and privacy actions.
- **Prisma ORM** with SQLite (local) / PostgreSQL-ready schema, seeded demo data and caching for market fetches.
- **Quality gates** via ESLint, Prettier, Vitest unit tests and Playwright scaffolding. GitHub Actions workflow provided for CI.

## Getting started

```bash
cp .env.example .env
npm install
npm run prisma:dev # sets up the SQLite dev database
npm run dev
```

The app runs at `http://localhost:3000`.

### Database

The project defaults to SQLite for local development. To use PostgreSQL, set `DATABASE_URL` to your connection string and update `prisma/schema.prisma` provider accordingly. Run `npm run prisma:migrate` to apply migrations.

### AI configuration

Set `GEMINI_API_KEY` in `.env` to enable Gemini powered insights. Without a key the API falls back to deterministic copy so the app still works for demos.

## Testing

```bash
npm run typecheck
npm run lint
npm test
```

Playwright tests can be added under `e2e/` and executed with `npm run e2e` after starting the dev server.

## Project structure

```
app/                # Next.js App Router routes
components/         # Reusable UI, dashboard and onboarding building blocks
lib/                # Calculators, Prisma, AI helpers, market adapters
prisma/             # Prisma schema and seed data
store/              # Zustand stores for client state
tests/              # Vitest unit tests
```

## Deployment

- Build with `npm run build`.
- Run migrations via `npm run prisma:migrate`.
- Start the server with `npm start`.

Ensure environment variables are provided at runtime, especially `DATABASE_URL` and `GEMINI_API_KEY`.
