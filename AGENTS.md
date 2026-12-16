<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Sistem Pendukung Keputusan Pemilihan Laptop

## Stack

- **Language / Runtime**: TypeScript, Node.js
- **Framework**: Next.js 16, React 19
- **Key dependencies**: Drizzle ORM, Neon PostgreSQL, Tailwind CSS 4, csv-parse
- **Package manager**: pnpm 12

## Build approach

<TBD, set by /scope>

## Commands

```bash
# Install
pnpm install

# Dev server
pnpm dev

# Build
pnpm build

# Lint
pnpm lint

# SAW calculation check
pnpm uji

# Database setup and seed
pnpm db:push
pnpm db:seed
```

## Rules

- Keep the interface and user facing text in Indonesian.
- Use strict TypeScript and the `@/*` path alias for project imports.
- Keep SAW calculation rules in `lib/saw.ts`, scoring rules in `lib/skor.ts`, and profile weights in `lib/bobot.ts`.
- Store source laptop prices as INR and convert them to IDR through `lib/kurs.ts`.
- Keep database access in `db/` and data retrieval helpers in `data/` or the documented data module.
- Run `pnpm lint` and `pnpm uji` after changes to application logic.
- Do not remove the generated Next.js agent rules above.
- Put components used by more than one route in `components/`.
- Put components used by a single route in `app/<route>/components/`; for a route group use `app/(<group>)/components/`.

## Calculation and scoring

- `lib/saw.ts` owns budget filtering, normalization, weighted scores, and deterministic tie ordering.
- `lib/skor.ts` owns ordered regular expressions for processor and GPU scores.
- `lib/bobot.ts` owns criteria, profiles, and current profile weights.
- `lib/kurs.ts` owns fixed INR to IDR conversion and price rounding.
- An unrecognized processor or GPU returns `null` and excludes that laptop from ranking.
- Price is a cost criterion. Other criteria are benefit criteria.
- Scoring rules are checked in order, so specific patterns come before broad patterns.
- Update `scripts/uji-saw.ts` when changing SAW behavior.

## Database

- `db/schema.ts` owns the Drizzle laptop table schema.
- `db/index.ts` owns the Neon HTTP client and Drizzle database instance.
- Read `DATABASE_URL` from the environment. Never commit credentials.
- Keep source prices in INR using the `harga_inr` column. `hargaRp` is derived before ranking.
- Schema changes require `pnpm db:push` before seeded data or application queries can rely on them.

## Scripts and data

- `scripts/seed.ts` parses `data/laptop_bersih.csv` and inserts rows in batches of 200.
- `scripts/uji-saw.ts` compares SAW results with manual expected values.
- The seed script requires `.env.local` and does not clear existing rows first.
- Keep executable assertions small and focused on calculation behavior.
- Do not put secrets in scripts or data files.

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite._
