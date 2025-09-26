# EasyWealth AI

EasyWealth AI is an AI-assisted financial coach tailored for Indian investors. It combines onboarding intelligence, risk analytics, real-time market data, and goal-based calculators inside a Next.js 14 application.

## Features

- **AI Onboarding Wizard** – Multi-step conversational flow powered by Google Gemini (Pro + Flash) to understand investor preferences.
- **Dynamic Risk Recommendations** – Generates target asset allocations and rationale with adjustable what-if simulators.
- **Comprehensive Calculators** – SIP, SWP, FIRE, and goal planning utilities ported from spreadsheet logic with unit tests.
- **Live Market Tickers** – Modular market data adapters (NSE mock, CoinGecko, commodities) with 60s caching and deep-dive pages.
- **Persistent Data Layer** – Prisma ORM with SQLite (dev) / PostgreSQL (prod) storing users, profiles, scenarios, insights, and watchlists.
- **Quality Tooling** – Tailwind, shadcn/ui components, Zustand state, ESLint/Prettier, Vitest, Playwright, and GitHub Actions CI.

## Getting Started

```bash
npm install
npx prisma db push
npx prisma db seed
npm run dev
```

Visit `http://localhost:3000` to explore the dashboard. The seeded demo user is displayed by default via the local Zustand store.

### Environment Variables

Copy `.env.example` to `.env` and provide your secrets:

- `DATABASE_URL` – SQLite or PostgreSQL connection string.
- `GEMINI_API_KEY` – Google Generative AI key for insights and Q&A.
- `MARKET_ALPHA_VANTAGE_KEY` / `MARKET_TWELVEDATA_KEY` – Optional keys for future adapters.

Environment validation is enforced at runtime through `lib/env.ts` using Zod.

### Testing & Quality

```bash
npm run lint
npm run test
npm run test:e2e  # requires Playwright browsers (npx playwright install)
```

Vitest asserts calculator parity with the provided spreadsheet tolerances (≤0.1% deviation). Playwright smoke test ensures the dashboard renders.

### Project Structure

- `app/` – App Router routes, API handlers, and UI pages.
- `components/` – Shared UI primitives and providers.
- `hooks/` – Client-side Zustand state stores.
- `lib/` – Calculators, market adapters, Prisma, env loader, AI helpers.
- `prisma/` – Database schema and seeding script.
- `tests/` – Unit and E2E tests.

## Deployment

1. Provision PostgreSQL and set `DATABASE_URL` accordingly.
2. Run `npm run build` and `npm run start` on the target platform.
3. Schedule the `/api/markets/ticker` endpoint for periodic revalidation or wire into a background worker for enriched data.

This prototype is production-hardened with typing, linting, testing, and modular architecture to accelerate future desktop and mobile clients.
