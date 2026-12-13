# Frontend Refinement Design

## Intent

Improve the laptop recommendation page so it feels clear, polished, responsive, and trustworthy without changing recommendation behavior.

## Goals

- Improve visual hierarchy for the page, form, and results.
- Make budget and profile selection easy to scan and use.
- Make ranked laptop cards easier to compare.
- Preserve accessible keyboard focus, semantic structure, and responsive behavior.
- Keep Indonesian user-facing copy and existing dependencies.

## Non-goals

- No changes to SAW calculations, scoring, weights, price conversion, database access, URL parameters, or ranking output.
- No new routes, filtering system, pagination, authentication, or UI dependency.
- No broad component refactor unless needed to keep the existing page readable.

## Constraints

The current server-rendered single-page flow remains in place. Existing form names (`anggaran`, `profil`), query-string behavior, validation, result limit, expandable SAW details, and Indonesian labels remain unchanged.

## Approaches

1. Incremental refinement of `app/page.tsx` and `app/globals.css` — selected because it is the smallest and safest change.
2. Dashboard redesign — rejected because it changes the current information flow more than needed.
3. Component refactor — rejected because it adds abstraction without being necessary for this visual scope.

## Design

Use a restrained warm-neutral surface, dark readable text, and teal accent. Establish a stronger header, a clearly grouped preference form, selectable profile cards, a prominent action, a compact result summary, and consistent recommendation cards. Keep calculation details expandable and contained within responsive overflow areas. Empty and validation states should look intentional rather than like plain paragraphs.

Success means the page remains behaviorally identical while being easier to understand at mobile and desktop widths. Verification includes lint, SAW assertions, build, and manual responsive/accessibility checks.
