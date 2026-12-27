# CloudWise

## Project overview

CloudWise is a server-backed cloud service and cost advisor.

## System parameters

System parameters are centralized in:

- `src/lib/config.ts` — workload traffic templates.
- `src/lib/calculations/costCalculator.ts` — 720-hour month and ABES Cloud rates.
- `src/lib/calculations/scalingSimulator.ts` — 70% utilization, minimum one instance and one-hour scale-up delay.

## Architecture

```mermaid
flowchart LR
    U[Browser / Mobile] --> UI[Next.js App Router]
    UI --> API[Next.js Route Handlers]
    API --> RE[Recommendation Engine]
    API --> CC[Cost Calculator]
    API --> SS[Scaling Simulator]
    API --> DB[(Neon PostgreSQL)]
    DB --> API
    API --> UI
```

The frontend uses React, TypeScript, Tailwind CSS, Lucide icons and Recharts. Server-side calculations are implemented in reusable TypeScript modules. Prisma stores scenario JSON and traffic data in Neon PostgreSQL.

## Service and deployment models

- Service models: IaaS, PaaS and SaaS.
- Deployment models: Public, Private, Hybrid and Community.
- Recommendations are deterministic: OS control selects IaaS, campus restrictions select Private or Hybrid, shared organizational workloads may select Community, and managed application workloads may select PaaS or SaaS.

## Calculations

All costs use a 30-day, 720-hour month:

| Option | Compute rule |
|---|---|
| IaaS Small | 2 vCPU, 4 GB RAM, 100 req/s, ₹4/hour |
| IaaS Medium | 4 vCPU, 8 GB RAM, 200 req/s, ₹8/hour |
| IaaS Large | 8 vCPU, 16 GB RAM, 400 req/s, ₹16/hour |
| Reserved IaaS | 40% discount on equivalent on-demand compute |
| PaaS | ₹6/hour, 150 req/s per instance |
| SaaS | ₹150 per user/month |
| On-premise | ₹240,000 over 36 months plus ₹3,000 monthly upkeep |

Additional charges are ₹2 per storage GB and ₹5 per transferred GB.

The elasticity formula is `CEILING(traffic / (instance capacity × 0.70))`, with a minimum of one instance. Requested scale-ups become available in the next hour. SLA breaches occur when available instances are below desired instances. Elastic cost is available instance-hours × hourly rate; fixed cost is peak instances × 24 hours × hourly rate.

## Handling 800 simultaneous users

The workload configuration accepts 800 or more users. For cost sizing, peak requests/second—not the user count alone—drives IaaS instances. For a College ERP using PaaS, instances are sized by the 150 req/s capacity rule. The simulator supports delayed scale-up and explicitly reports breach hours. Production deployment should add CDN caching, load balancing and database connection pooling when traffic exceeds the free-tier limits.

## Setup

```powershell
cd C:\Users\Aryan\Desktop\CloudHackathon
npm.cmd install
copy .env.example .env
npm.cmd run db:generate
npm.cmd run db:push
npm.cmd run dev
```

Open `http://localhost:3000`.

Run checks:

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run build
```

## Environment variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string with `sslmode=require` |

No API keys or secrets are stored in source control.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/estimate` | Validate a workload and return recommendation, costs and scaling |
| GET | `/api/scenarios` | List saved scenarios |
| POST | `/api/scenarios` | Save a workload and calculated results |
| GET | `/api/scenarios/[id]` | Retrieve a saved scenario |
| DELETE | `/api/scenarios/[id]` | Delete a saved scenario |
| GET | `/api/health` | Return `roll_no`, `problem`, deployed Git commit, and verified database connection status |

Estimate and scenario POST bodies must contain valid JSON and pass workload validation.

## Database deployment

1. Create a card-free Neon PostgreSQL database.
2. Copy the pooled or direct connection string into `.env` as `DATABASE_URL`.
3. Run `npm.cmd run db:generate`.
4. Run `npm.cmd run db:push` for development or `npm.cmd run db:migrate` for a deployed migration.
5. Set `DATABASE_URL` in Vercel project environment variables.

The schema is in `prisma/schema.prisma`, and a migration is in `prisma/migrations/20261227100000_init/migration.sql`.

## Frontend and backend deployment

- Frontend and serverless route handlers: Vercel free tier.
- PostgreSQL: Neon free-tier database.
- Source control: GitHub.
- Deploy with `git push` through the Vercel GitHub integration, or run `npx vercel`.

## Proof of zero-cost architecture

- Vercel free tier supplies hosting and serverless route handlers; do not add paid database, edge or usage products.
- Neon free tier supplies PostgreSQL; keep usage below the provider's free-plan limits.
- GitHub free tier supplies source control.
- No paid SDK or API key is required.
- CloudWise uses the fictional ABES Cloud rate card and a free, local Next.js development stack.

Paid services or additional limits may apply if project usage exceeds the providers' free-tier conditions.

## Bonus features

Break-even logic is available in `src/lib/calculations/breakEvenCalculator.ts`. PDF export and optional external AI parsing are not enabled by default.

## Architecture diagram file

The Mermaid diagram above can be pasted into Mermaid Live Editor and exported to PNG or PDF. A standalone copy is also provided in `docs/cloudwise-architecture.md`.

## Important links

- Next.js: https://nextjs.org/docs
- Vercel: https://vercel.com
- Neon: https://neon.com
- Prisma: https://www.prisma.io/docs
- Recharts: https://recharts.org

## AI tools

This implementation used GitHub Copilot for code generation and incremental verification. AI was used for scaffolding, implementation and documentation; no AI API is required at runtime.
