# Frontend Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refine the existing laptop recommendation page into a clear, polished, responsive frontend without changing recommendation logic or user-facing meaning.

**Architecture:** Keep the existing server-rendered single-page flow and URL-driven form state. Improve the markup and Tailwind classes in `app/page.tsx`, centralize only the visual tokens and small reusable visual rules in `app/globals.css`, and leave all SAW/data modules untouched.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, existing Geist fonts.

**Spec:** `docs/superpowers/specs/2026-12-12-frontend-refinement-design.md`

## Global Constraints

- Keep the interface and user-facing text in Indonesian.
- Do not change ranking, budget validation, URL parameters, SAW calculations, data retrieval, or price conversion.
- Do not add dependencies.
- Preserve keyboard accessibility, semantic HTML, visible focus states, and responsive behavior.
- Run `pnpm lint` and `pnpm uji` after application changes.

## Review Focus

- Direct visit with no query parameters must still show the initial form and no result list; pin this with manual browser verification.
- Invalid, zero, negative, and over-limit budgets must preserve the existing validation message; pin this with manual browser verification.
- Each profile selection and preset budget must preserve the current query-string behavior; pin this with manual browser verification.
- Zero matching laptops must still show the cheapest-data empty state; pin this with a review of the unchanged `TabelHasil` branch and manual verification if available.
- Expanded SAW details must remain readable on narrow screens without changing values; pin this with responsive browser verification.

---

### Task 1: Refine page shell and recommendation form

**Files:**
- Modify: `app/page.tsx:40-149`
- Modify: `app/globals.css:3-29`

**Interfaces:**
- Consumes: Existing `Home`, `Rekomendasi`, `PROFIL`, `PRESET`, validation constants, and query-string behavior.
- Produces: A visually structured page shell and form using the existing fields, links, submit action, and Indonesian copy.

- [ ] **Step 1: Preserve the current form contract before styling**

  Keep `action="/"`, the `anggaran` and `profil` field names, `defaultValue`, `defaultChecked`, preset `href` values, validation conditions, and submit behavior unchanged. Only adjust structure/classes and add presentation-only text or grouping.

- [ ] **Step 2: Improve the page shell hierarchy**

  Update the `main` and header markup/classes to establish a readable content width, generous but restrained spacing, a small accent eyebrow, a stronger headline, and a supporting paragraph. Use semantic grouping and avoid adding a second route or client-side state.

- [ ] **Step 3: Improve the form layout and controls**

  Group budget input, preset links, profile choices, and submit action into clear sections. Preserve the native number input. Style profile labels as selectable cards with a visible `peer-checked` state, `peer-focus-visible` state, and sufficient contrast. Make the primary action prominent without changing its behavior.

- [ ] **Step 4: Add presentation tokens only where needed**

  In `app/globals.css`, replace the overly bare visual defaults with a restrained warm-neutral background, dark readable foreground, teal accent, border color, and focus-friendly styles. Keep the existing font variables and dark-mode support unless a token change is required for contrast.

- [ ] **Step 5: Run static verification**

  Run: `pnpm lint`

  Expected: ESLint completes with no errors.

- [ ] **Step 6: Commit the form refinement**

  ```bash
  git add app/page.tsx app/globals.css
  git commit -m "feat: refine recommendation form UI"
  ```

### Task 2: Refine result summary, cards, and empty state

**Files:**
- Modify: `app/page.tsx:157-274`
- Modify: `app/globals.css` only if Task 1 tokens need result-specific rules

**Interfaces:**
- Consumes: Existing `TabelHasil`, `hitungSaw` output, `PROFIL`, `KRITERIA`, `LABEL_KRITERIA`, and formatting functions.
- Produces: Scannable result summary and ranked recommendation cards with unchanged values and expandable calculation details.

- [ ] **Step 1: Preserve result data and calculation markup contract**

  Keep `ambilLaptop`, `hitungSaw`, the ten-result limit, empty-state branch, all displayed values, `details` behavior, and SAW table calculations unchanged. This task changes presentation, not data or logic.

- [ ] **Step 2: Add a result summary hierarchy**

  Present the result heading, selected profile, budget, and matching count as a compact summary block. Keep the existing Indonesian meaning and avoid inventing unsupported statistics.

- [ ] **Step 3: Improve the ranked recommendation cards**

  Strengthen rank emphasis, laptop name, price, score bar, and key specifications. Use consistent card spacing, subtle borders/surface contrast, tabular numbers for numeric values, and responsive grids. Keep the score bar accessible through its existing `role="img"` and `aria-label`.

- [ ] **Step 4: Improve SAW detail readability**

  Keep the existing expandable section and table, but add responsive overflow treatment, clearer table headings, alignment for numeric columns, and an explicit visible focus state for the summary. Do not remove calculation details.

- [ ] **Step 5: Improve empty and supporting states**

  Style the no-match message and exchange-rate note as intentional informational states rather than unformatted paragraphs. Preserve their current text and values.

- [ ] **Step 6: Run static and calculation verification**

  Run: `pnpm lint && pnpm uji`

  Expected: ESLint completes successfully and the SAW assertions pass.

- [ ] **Step 7: Commit the result refinement**

  ```bash
  git add app/page.tsx app/globals.css
  git commit -m "feat: refine recommendation result cards"
  ```

### Task 3: Responsive and accessibility verification

**Files:**
- Modify: `app/page.tsx` or `app/globals.css` only for verified issues found during review.

**Interfaces:**
- Consumes: Completed form and result UI from Tasks 1-2.
- Produces: Verified behavior at narrow and wide viewport sizes with no logic changes.

- [ ] **Step 1: Start the existing app**

  Run: `pnpm dev`

  Expected: The Next.js development server starts successfully.

- [ ] **Step 2: Verify the initial state**

  Open `/` and confirm the form is readable, the budget field is labeled, profile cards are keyboard reachable, the submit button is reachable, and no recommendations appear before a valid budget is submitted.

- [ ] **Step 3: Verify valid recommendation state**

  Open `/?anggaran=10000000&profil=umum` and confirm the result summary, ranked cards, score bars, specifications, SAW details, and conversion note render without horizontal page overflow.

- [ ] **Step 4: Verify responsive layouts**

  Check a narrow mobile viewport and a desktop viewport. Confirm profile cards, form controls, recommendation cards, and SAW tables remain usable; only the table may scroll horizontally inside its own container.

- [ ] **Step 5: Verify invalid and empty states**

  Check invalid budget values and a budget below the cheapest laptop. Confirm validation and empty-state copy remain visible and understandable.

- [ ] **Step 6: Run final verification**

  Run: `pnpm lint && pnpm uji && pnpm build`

  Expected: all commands complete successfully.

- [ ] **Step 7: Commit only verified fixes**

  If responsive review found issues, commit only the necessary fixes:

  ```bash
  git add app/page.tsx app/globals.css
  git commit -m "fix: polish responsive recommendation layout"
  ```
