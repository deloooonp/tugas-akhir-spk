# Codebase Recap

This document explains the current state of the **Sistem Pendukung Keputusan Pemilihan Laptop** project. It is written from the current working tree, not from an assumed clean branch.

## 1. Project purpose

This is a web-based decision support system for recommending laptops. A user provides:

1. A maximum budget in Indonesian rupiah (IDR).
2. A main usage profile:
   - **Umum** — kuliah, kantor, internet.
   - **Desain** — grafis, foto, video.
   - **Gaming** — gim dan beban grafis.

The application filters laptops by budget and ranks the remaining laptops using **Simple Additive Weighting (SAW)**.

For each recommendation, the interface can show:

- The laptop name and price.
- RAM, storage, processor, GPU, and resolution.
- The final SAW value `V`.
- The individual criteria values.
- The normalized values.
- The profile weights.
- The weighted contributions used to calculate `V`.

The project appears to be part of the thesis/research topic:

> Sistem Pendukung Keputusan Pemilihan Laptop Berdasarkan Kebutuhan dan Anggaran Pengguna Menggunakan Metode SAW Berbasis Web.

## 2. Technology stack

- **Language:** TypeScript.
- **Runtime:** Node.js.
- **Package manager:** pnpm 12.
- **Framework:** Next.js 16.4.5.
- **UI library:** React 19.3.0.
- **Styling:** Tailwind CSS 4 and `tw-animate-css`.
- **UI primitives:** Base UI React and locally generated UI components.
- **Database ORM:** Drizzle ORM.
- **Database:** PostgreSQL accessed through Neon HTTP.
- **CSV import:** `csv-parse`.
- **Script runner:** `tsx`.
- **Linting:** ESLint 9 with Next.js Core Web Vitals and TypeScript rules.
- **Path alias:** `@/*` maps to the repository root.

The package manager is declared in `package.json`:

```text
pnpm@12.18.0
```

## 3. High-level architecture

```text
Browser
  |
  v
app/page.tsx
  |
  +--> components/domain/recommendation-form.tsx
  |      Collects budget and profile through a GET form.
  |
  +--> components/domain/recommendation-results.tsx
         Loads laptop data, selects profile weights, and calls hitungSaw().
             |
             +--> data/data.ts       Current data helper imported by the UI
             +--> lib/bobot.ts       Criteria, profiles, and weights
             +--> lib/saw.ts         Filtering, normalization, and ranking
             +--> lib/skor.ts        Processor/GPU classification
             +--> lib/kurs.ts        INR-to-IDR conversion rules
             |
             v
         components/domain/laptop-card.tsx
             |
             +--> components/domain/saw-calculation.tsx
                    Displays the SAW calculation details.

Database path
  db/index.ts       Creates Neon + Drizzle client
       |
  db/schema.ts     Describes the laptop table
       |
  scripts/seed.ts  Imports data/laptop_bersih.csv into PostgreSQL
```

There are two similar data helpers in the repository. This is important and is described in the known issues section below:

- `data/data.ts` returns raw database rows.
- `lib/data.ts` returns database rows with `hargaRp` derived from `hargaInr`.

The current recommendation UI imports `data/data.ts`, while the SAW model expects `hargaRp`.

## 4. Directory structure

```text
.
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── domain/
│   │   ├── constants.ts
│   │   ├── laptop-card.tsx
│   │   ├── recommendation-form.tsx
│   │   ├── recommendation-results.tsx
│   │   └── saw-calculation.tsx
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── label.tsx
├── data/
│   ├── data.ts
│   └── laptop_bersih.csv
├── db/
│   ├── index.ts
│   └── schema.ts
├── lib/
│   ├── bobot.ts
│   ├── data.ts
│   ├── kurs.ts
│   ├── saw.ts
│   ├── skor.ts
│   └── utils.ts
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── scripts/
│   ├── seed.ts
│   └── uji-saw.ts
├── .env.local                 Local database connection; must not be committed
├── AGENTS.md                  Project instructions for AI/code agents
├── CLAUDE.md                  Imports AGENTS.md for Claude Code
├── components.json            Local UI generator configuration
├── drizzle.config.ts          Drizzle Kit configuration
├── eslint.config.mjs          ESLint configuration
├── next.config.ts             Next.js configuration
├── package.json               Commands and dependencies
├── pnpm-lock.yaml             Locked dependency graph
├── pnpm-workspace.yaml        pnpm build-script permissions
├── README.md                  Short project introduction
├── RECAP.md                   This document
└── tsconfig.json              TypeScript configuration
```

### Why `constants.ts` is currently misplaced

`components/domain/constants.ts` does not render a component. It contains shared application values and formatters:

- Profiles and profile labels.
- Criteria labels.
- Maximum budget.
- Quick budget presets.
- Indonesian number and currency formatters.
- A helper that formats a value as millions of rupiah.

Its current location works technically, but `components/` should normally contain UI components. A more appropriate location is `lib/constants.ts`, alongside `lib/bobot.ts`, `lib/kurs.ts`, `lib/saw.ts`, and `lib/skor.ts`. That move has **not** been performed in the current working tree. All imports must be updated together if it is done.

## 5. Application entry points

### `app/layout.tsx`

Defines the root HTML layout:

- Sets `lang="id"` for Indonesian content.
- Loads the Geist Sans and Geist Mono fonts through `next/font/google`.
- Imports `app/globals.css`.
- Defines metadata:
  - Title: `Rekomendasi Laptop`.
  - Description: `Sistem pendukung keputusan pemilihan laptop dengan metode SAW`.
- Renders the page inside a full-height flex column.

### `app/page.tsx`

This is the main route and is a server component.

Responsibilities:

1. Reads `searchParams` from the URL.
2. Converts the `profil` query value into a safe `Profil` value.
3. Reads the `anggaran` query value.
4. Validates that the budget is:
   - Numeric.
   - Greater than zero.
   - No greater than `ANGGARAN_MAKS`, currently Rp1,000,000,000.
5. Shows the temporary-weight warning while `BOBOT_SEMENTARA` is true.
6. Renders `RecommendationForm`.
7. Shows a validation error for an invalid non-empty budget.
8. Renders `RecommendationResults` only for a valid budget.

The form uses a normal GET request to `/`, so the selected values become query parameters. A typical URL is:

```text
/?anggaran=10000000&profil=umum
```

`bacaProfil()` only accepts `desain` and `gaming` explicitly. Every other value falls back to `umum`.

The page exports `PROFIL` again at the bottom, although the page itself imports it from `components/domain/constants.ts`.

## 6. UI components

### `components/domain/recommendation-form.tsx`

Renders the recommendation input form.

Features:

- Numeric budget input named `anggaran`.
- Minimum budget of `1`.
- Maximum budget from `ANGGARAN_MAKS`.
- Quick links for Rp5 million, Rp10 million, Rp15 million, Rp20 million, and Rp30 million.
- Radio buttons for the three usage profiles.
- Submit button labelled `Cari rekomendasi`.
- Uses a React `key` based on profile and budget so the server-provided form values refresh when the URL changes.

The component uses the local UI primitives:

- `Button` for submit and preset links.
- `Card`, `CardContent`, `CardHeader`, and `CardTitle` for layout.
- `Input` for the budget field.
- `Label` for accessible labels and profile choices.

### `components/domain/recommendation-results.tsx`

Loads and presents recommendations.

Flow:

1. Calls `ambilLaptop()`.
2. Retrieves the selected profile weights from `BOBOT[profil]`.
3. Calls `hitungSaw(semua, bobot, anggaran)`.
4. If no result exists, shows the cheapest laptop price in the data.
5. Otherwise, displays the top ten results.
6. Displays the selected profile's criteria weights in a collapsible section.
7. Renders one `LaptopCard` per result.
8. Shows the INR-to-IDR conversion note at the bottom.

The displayed result count is split into:

- The number shown: at most 10.
- The total number that passed ranking: `hasil.length`.

### `components/domain/laptop-card.tsx`

Displays one ranked laptop.

It shows:

- Rank number.
- Brand and laptop name.
- Converted IDR price.
- Final SAW value `V`.
- A visual score bar.
- RAM.
- Storage.
- Processor.
- GPU.
- Resolution.
- Expandable SAW calculation details.

The score bar uses `Math.min(v, 1) * 100`. This assumes a normalized weighted score is normally between zero and one. The numeric `V` value is still shown separately.

### `components/domain/saw-calculation.tsx`

Displays the calculation table for one laptop:

| Column | Meaning |
|---|---|
| Kriteria | The criteria name. |
| Nilai (x) | The raw criterion value for the laptop. |
| Normalisasi (r) | The normalized criterion value. |
| Bobot (w) | The profile weight. |
| `w × r` | The weighted contribution. |

The final row shows:

```text
V = jumlah (w × r)
```

Formatting rules:

- Price is formatted as IDR.
- RAM and storage receive a `GB` suffix.
- Other numeric values use the Indonesian number formatter.
- Normalized values, weights, and contributions use four decimal places.

## 7. Shared constants and labels

### `components/domain/constants.ts`

Current exports:

```text
PROFIL
LABEL_KRITERIA
ANGGARAN_MAKS
PRESET
angka
rupiah
juta
```

Definitions:

- `PROFIL`: maps `umum`, `desain`, and `gaming` to Indonesian labels and descriptions.
- `LABEL_KRITERIA`: maps internal criterion names to display labels.
- `ANGGARAN_MAKS`: maximum accepted budget, currently `1_000_000_000`.
- `PRESET`: quick budget values from Rp5 million through Rp30 million.
- `angka`: `Intl.NumberFormat("id-ID")`.
- `rupiah`: IDR currency formatter with no decimal fractions.
- `juta`: turns a number into text such as `10 juta`.

This file is shared by `app/page.tsx` and multiple domain components, so moving it requires updating all imports.

## 8. Criteria, profiles, and weights

### `lib/bobot.ts`

Defines the criteria used by SAW:

```text
harga
ram
penyimpanan
prosesor
gpu
resolusi
```

The `Kriteria` type is derived from the `KRITERIA` tuple. This keeps the criteria list and its TypeScript type connected.

Other types:

- `Bobot`: a numeric weight for every criterion.
- `Profil`: one of `umum`, `desain`, or `gaming`.

Current state:

- `BOBOT_SEMENTARA = true`.
- All three profiles use the same `SAMA_RATA` weights.
- Every criterion currently has a weight of `1 / 6`.

Therefore, the selected profile currently does not affect the ranking. The UI warns the user about this explicitly. The intended future change is to replace the equal weights with expert-assessment results and set `BOBOT_SEMENTARA` to `false`.

## 9. SAW calculation

### `lib/saw.ts`

This is the core ranking module.

#### Input type

`Laptop` contains:

```text
id: number
nama: string
hargaRp: number
ramGb: number
penyimpananGb: number
resolusiPiksel: number
prosesor: string | null
gpu: string | null
```

`Nilai` maps every criterion to a numeric value.

`Hasil<T>` contains:

- The original laptop.
- `nilai`: raw numeric values (`x_ij`).
- `normal`: normalized values (`r_ij`).
- `v`: final weighted score (`V_i`).

#### Processing steps

`hitungSaw(daftar, bobot, anggaranRp)` does the following:

1. Filters out laptops whose `hargaRp` is greater than the budget.
2. Converts processor text into a score using `skorProsesor`.
3. Converts GPU text into a score using `skorGpu`.
4. Excludes a laptop when either score is `null`.
5. Returns an empty array if no valid laptops remain.
6. Builds a reference value for each criterion:
   - Minimum value for the cost criterion `harga`.
   - Maximum value for all benefit criteria.
7. Normalizes every laptop:
   - Price: `minimum harga / harga laptop`.
   - Benefit: `nilai laptop / maximum nilai`.
8. Calculates the final score:

```text
V_i = Σ (bobot_kriteria × nilai_normalisasi_kriteria)
```

9. Sorts the result by:
   1. Highest rounded score first.
   2. Cheapest price first when scores tie.
   3. Smallest laptop ID first when both score and price tie.

Scores are rounded to ten decimal places for tie comparison. This reduces accidental ordering changes caused by tiny floating-point differences.

#### Cost and benefit behavior

`harga` is the only cost criterion. A lower price is better.

These are benefit criteria. A higher value is better:

- RAM.
- Storage.
- Processor score.
- GPU score.
- Resolution.

## 10. Processor and GPU scoring

### `lib/skor.ts`

This module maps free-text processor and GPU descriptions to scores from 1 to 5.

The rules are ordered regular expressions. The first matching rule wins.

If no rule matches, the function returns `null`, and `lib/saw.ts` excludes that laptop from the ranking.

### Text normalization

`rapikan()`:

1. Removes a special invisible character.
2. Collapses repeated whitespace.
3. Trims the text.
4. Converts it to lowercase.

### Processor rules

The current broad categories are:

- Score 1: Celeron, Pentium, Atom, Athlon, MediaTek, and N4500.
- Score 5: Apple M1/M2 Max, Apple M2 Pro, Intel i9, and Ryzen 9.
- Score 4: Apple M1 Pro, Apple M2, Intel i7, Ryzen 7, and Intel 7 13700HX.
- Score 3: Apple M1, Intel i5, and Ryzen 5.
- Score 2: Intel i3 and Ryzen 3.

The file documents a limitation: processor generation is not fully distinguished. For example, processors in the same broad family can receive the same score even when their actual performance differs.

### GPU rules

The current broad categories are:

- Score 5: selected RTX 3070/3080/4060/4070/4080/4090 models and Apple GPUs described as 30/32-core.
- Score 4: selected RTX 3050/3060/4050, A2000, GTX 3050, and RX 5600/6650M models.
- Score 3: selected RTX/GTX 1050/1650/2050, RTX A500/A1000, T600, A350M, RX/Pro 5500/6500/6550M, and Apple 14/16/19-core descriptions.
- Score 2: Iris, Radeon 680M/780M, Apple M1, Apple 8/10-core descriptions, and MX-series GPUs.
- Score 1: UHD, Intel HD, Intel Graphics, Intel Integrated, Radeon integrated/graphics, and Mali.

The matching rules are deliberately heuristic. They are not a hardware benchmark.

## 11. Currency conversion

### `lib/kurs.ts`

The CSV source prices are stored in Indian rupees (INR). The application converts them into Indonesian rupiah (IDR) before ranking.

Current fixed conversion:

```text
1 INR = 198.1 IDR
```

The snapshot date in the source file is:

```text
4 Desember 2026
```

The conversion is intentionally fixed rather than fetched live. This makes the ranking reproducible for the thesis and for the calculation tests.

Prices are rounded to the nearest Rp1,000:

```text
Math.round((hargaInr × kurs) / 1000) × 1000
```

The source comments reference Wise and currency.wiki as the exchange-rate sources. The thesis should record the same date and source information when describing the method.

## 12. Database layer

### `db/schema.ts`

Defines the PostgreSQL `laptop` table with Drizzle:

| Column | Type | Notes |
|---|---|---|
| `id` | integer | Primary key. |
| `nama` | text | Required laptop name. |
| `merek` | text | Nullable brand. |
| `harga_inr` | integer | Required source price in INR. |
| `ram_gb` | integer | Required RAM in GB. |
| `penyimpanan_gb` | integer | Required storage in GB. |
| `resolusi_piksel` | integer | Required resolution pixel count. |
| `prosesor` | text | Nullable processor description. |
| `gpu` | text | Nullable GPU description. |
| `ukuran_layar` | real | Optional screen size. |
| `os` | text | Optional operating system. |

The schema deliberately stores `harga_inr`, not a derived IDR price. IDR is calculated in the application through `lib/kurs.ts`.

### `db/index.ts`

Creates the database client:

1. Reads `DATABASE_URL` from the environment.
2. Creates a Neon HTTP client.
3. Passes that client into Drizzle.
4. Exports the shared `db` instance.

The connection string must be provided through `.env.local`. Credentials must never be committed.

### `drizzle.config.ts`

Configures Drizzle Kit to:

- Read the schema from `./db/schema.ts`.
- Write generated output to `./drizzle`.
- Use the PostgreSQL dialect.
- Read the database URL from `.env.local`.

## 13. Data access helpers

### `data/data.ts`

Current implementation:

- Uses Next.js cache directives.
- Applies the `hours` cache life.
- Selects all rows from the `laptop` table.
- Returns raw database rows.

### `lib/data.ts`

Current implementation:

- Uses the same cache behavior.
- Selects all rows from the `laptop` table.
- Adds `hargaRp` to every row through `inrKeRupiah()`.
- Preserves the database's `hargaInr` field.

`lib/data.ts` appears to be the intended helper for the SAW flow because `hitungSaw()` requires `hargaRp`. It should be treated as the canonical application data helper unless the architecture is deliberately changed.

## 14. CSV data and seeding

### `data/laptop_bersih.csv`

This is the source dataset. The README describes it as containing 893 laptop records. The source fields include:

- ID.
- Name.
- Brand.
- Price in INR.
- RAM.
- Storage.
- Resolution.
- Processor.
- GPU.
- Screen size.
- Operating system.

### `scripts/seed.ts`

The seed script:

1. Loads `.env.local` with `dotenv`.
2. Reads the CSV file.
3. Parses it with `csv-parse/sync`.
4. Converts numeric fields using `Number()`.
5. Inserts rows into the `laptop` table.
6. Inserts in batches of 200.
7. Prints the number of inserted rows.

Important behavior:

- It does not clear the table first.
- Running it repeatedly may cause duplicate-key errors or duplicate data depending on the database state.
- It requires a valid `DATABASE_URL`.
- The CSV is treated as trusted project input, but numeric validation is minimal.

## 15. SAW verification script

### `scripts/uji-saw.ts`

Run it with:

```bash
pnpm uji
```

The script uses five small in-memory laptop examples. It checks:

1. Budget filtering.
2. Processor scoring assumptions:
   - i3 = 2.
   - i5 = 3.
   - i7 = 4.
3. Integrated GPU scoring.
4. The expected normalization reference values.
5. The expected weighted `V` values.
6. That the returned order is descending by score.
7. That a budget with no eligible laptops returns an empty array.

This is a focused executable assertion script rather than a full test framework.

## 16. UI primitives

The files in `components/ui/` are reusable presentational wrappers.

### `components/ui/button.tsx`

- Wraps `@base-ui/react/button`.
- Defines variants through `class-variance-authority`.
- Uses `cn` to merge classes.
- Supports default, outline, secondary, ghost, destructive, and link variants.
- Supports multiple sizes, including `sm`, `lg`, and icon sizes.

### `components/ui/card.tsx`

Provides card-related components:

- `Card`.
- `CardHeader`.
- `CardTitle`.
- `CardDescription`.
- `CardAction`.
- `CardContent`.
- `CardFooter`.

### `components/ui/input.tsx`

Wraps the Base UI input primitive and supplies the project's standard input styles and focus states.

### `components/ui/label.tsx`

A client component that renders a styled native `<label>`.

## 17. Styling

### `app/globals.css`

The stylesheet:

- Imports Tailwind CSS.
- Imports `tw-animate-css`.
- Imports the shadcn Tailwind stylesheet.
- Defines a custom dark variant.
- Defines color and spacing variables.
- Defines surface, border, muted, accent, primary, and destructive colors.
- Adds Tailwind theme aliases for the CSS variables.
- Provides automatic dark-mode adjustments through `prefers-color-scheme`.
- Provides a `.dark` class override.
- Sets the body font stack.
- Applies base background, foreground, border, and focus styles.

The UI uses a restrained green/teal-oriented surface palette for some custom tokens, while the generated shadcn variables remain mostly neutral.

## 18. Configuration files

### `package.json`

Important commands:

```bash
pnpm dev       # Start the development server
pnpm build     # Create a production build
pnpm start     # Start the production server
pnpm lint      # Run ESLint
pnpm db:push   # Push the Drizzle schema to the database
pnpm db:seed   # Insert CSV data into the database
pnpm uji       # Run the SAW assertions
```

### `next.config.ts`

Current settings enable:

- Next.js agent feedback.
- Cache components.
- Partial prefetching.
- Tailwind Turbopack CSS handling.

The project uses Next.js 16 behavior and should follow the installed Next.js documentation when changing framework code.

### `tsconfig.json`

Important settings:

- Strict TypeScript mode.
- No emitted JavaScript.
- Bundler module resolution.
- React JSX transform.
- Incremental compilation.
- `@/*` path alias to the repository root.
- Includes TypeScript files, TSX files, and generated Next.js type files.

### `components.json`

Configures the local component generator:

- `base-nova` style.
- React Server Components support.
- TypeScript/TSX output.
- Tailwind stylesheet at `app/globals.css`.
- `@/components`, `@/lib`, `@/components/ui`, and `@/lib/utils` aliases.
- Lucide icon library setting.

### `lib/utils.ts`

Re-exports `cn` from the installed `cn` package for the project alias. Current UI files import `cn` directly from `cn`, so this alias is available but not currently the main import path in those files.

### `pnpm-workspace.yaml`

Controls pnpm build-script permissions. The current file explicitly sets:

```yaml
allowBuilds:
  esbuild: false
  sharp: false
  unrs-resolver: false
```

### `.gitignore`

Intended to ignore:

- Dependencies.
- Next.js build output.
- Production build output.
- Environment files.
- Debug logs.
- TypeScript build metadata.
- Local caches.

The current file contains unresolved Git conflict markers around the environment-file and cache sections. This should be cleaned up before treating the repository as fully healthy.

## 19. Environment and database setup

Create `.env.local` with a Neon/PostgreSQL connection string:

```text
DATABASE_URL=...
```

The recommended setup sequence is:

```bash
pnpm install
pnpm db:push
pnpm db:seed
pnpm dev
```

The exact database URL is intentionally not recorded in this document.

## 20. Current user request and planned structural cleanup

The original structural concern is that `constants.ts` lives below `components/domain/` even though it is not a UI component.

Recommended cleanup:

```text
components/domain/constants.ts  ->  lib/constants.ts
```

Imports to update include:

- `app/page.tsx`.
- `components/domain/recommendation-form.tsx`.
- `components/domain/recommendation-results.tsx`.
- `components/domain/saw-calculation.tsx`.
- `components/domain/laptop-card.tsx`.

This recap documents the recommendation only. It does not move the file.

## 21. Known issues and inconsistencies

These are observations from the current codebase and should be checked before the next feature change.

### 21.1 The UI imports the wrong data helper for the SAW type

`components/domain/recommendation-results.tsx` imports:

```text
@/data/data
```

That helper returns raw database rows containing `hargaInr`, not the derived `hargaRp` field required by `lib/saw.ts`.

`lib/data.ts` performs the required INR-to-IDR conversion and appears to be the intended import. This inconsistency should be resolved before relying on the application build or live ranking flow.

### 21.2 `data/data.ts` and `lib/data.ts` duplicate responsibility

Both files expose an `ambilLaptop()` function with the same name and similar caching behavior. Keeping both creates ambiguity about which layer owns currency conversion.

A single canonical data helper would be easier to understand.

### 21.3 `.gitignore` contains conflict markers

The current `.gitignore` includes `<<<<<<<`, `=======`, and `>>>>>>>` lines. This indicates an unresolved merge conflict in a tracked configuration file.

It should be repaired so that environment files and local caches are ignored without leaving invalid conflict text in the repository.

### 21.4 Profile weights are not yet differentiated

All profiles currently use equal weights. The selected profile therefore changes the label and selected form state, but not the numerical ranking.

This is intentional for testing, according to comments in `lib/bobot.ts`, but it is not the final research behavior.

### 21.5 Scoring is heuristic and broad

Processor and GPU names are classified by regular expressions. Unrecognized hardware is excluded completely, and processor generation is not fully modeled.

The rule order must be preserved when editing `lib/skor.ts`: more specific patterns need to appear before broader patterns.

### 21.6 Seed is not idempotent

The seed script inserts rows without clearing or upserting. Running it more than once against the same table can fail on duplicate IDs or create undesired duplicates if the schema/data behavior permits them.

### 21.7 The source dataset is not Indonesian market pricing

The source price is in INR and converted with a fixed exchange rate. The resulting IDR amount is a reproducible calculation value, not necessarily the current Indonesian retail price.

## 22. Recommended reading order

For a new developer, read the project in this order:

1. `README.md` — short project purpose and setup.
2. `app/page.tsx` — route-level user flow.
3. `components/domain/recommendation-form.tsx` — input behavior.
4. `components/domain/recommendation-results.tsx` — result loading and presentation.
5. `lib/saw.ts` — ranking algorithm.
6. `lib/skor.ts` — processor and GPU classification.
7. `lib/bobot.ts` — criteria and profile weights.
8. `lib/kurs.ts` — price conversion.
9. `db/schema.ts` — database fields.
10. `scripts/seed.ts` — data import.
11. `scripts/uji-saw.ts` — executable SAW check.
12. `app/globals.css` and `components/ui/` — visual system.

## 23. Suggested next steps

In the smallest sensible order:

1. Resolve the data-helper mismatch so the recommendation flow receives `hargaRp`.
2. Choose one canonical `ambilLaptop()` helper and remove or rename the duplicate.
3. Move `components/domain/constants.ts` to `lib/constants.ts` and update imports.
4. Remove the unresolved conflict markers from `.gitignore`.
5. Run:

   ```bash
   pnpm lint
   pnpm uji
   pnpm build
   ```

6. Replace the temporary equal weights with documented expert-assessment weights when the research input is ready.
7. Re-run the SAW verification after any calculation or scoring change.

## 24. Working-tree context

At the time this document was written, the repository already contained uncommitted changes from earlier work, including UI files, dependency metadata, the SAW script formatting/content, and several untracked files/directories. This recap does not attempt to separate or rewrite those changes.

The documentation-only addition in this task is:

```text
RECAP.md
```

No credentials, database URLs, or generated build output are included in this document.
