# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A local-storage-only web app for setting intentions each new moon and journaling
progress through the ~29.5-day lunar cycle, with moon-phase context using Old Farmer's
Almanac naming and a Goddess-based/lunar-pagan visual theme. Alongside the lunar cycle,
the app tracks a second, independent rhythm — the Wiccan Wheel of the Year — letting the
user set and journal a separate intention at each of the eight sabbats as the seasons
turn. See `requirements.md` for the full requirements doc (functional/non-functional
requirements, data model, visual design direction) — it's the source of truth for product
scope, not this file.

No backend, no accounts. All data lives in a single `localStorage` blob in the user's
browser.

## Commands

```
npm run dev         # start the Vite dev server
npm run build       # tsc -b && vite build — type-checks, then builds
npm run test        # run the full Vitest suite once
npm run test:watch  # run Vitest in watch mode
npm run lint         # oxlint
npm run preview      # preview a production build locally
```

Run a single test file: `npx vitest run src/lib/moon/moonPhase.test.ts`
Run tests matching a name: `npx vitest run -t "FR-18"`

## Architecture

### Moon-phase engine (`src/lib/moon/`)

`moonPhase.ts` implements the synodic-month math (mean-motion approximation, reference
epoch 2000-01-06, synodic month = 29.530588861 days) — hand-rolled rather than a library,
since no available package exposed "next full moon" / "days remaining in a cycle"
directly, and the target accuracy (NFR-4: within 1 day) doesn't need a higher-precision
model.

**Purity rule**: every function in `moonPhase.ts` and `cycle.ts` takes a `Date` parameter
and never calls `new Date()` internally. Only call sites (`useCurrentCycle.ts`) touch the
real clock. This is what makes the moon math deterministically unit-testable — tests pass
fixed `Date`s rather than mocking global time.

`cycle.ts` layers cycle-level logic on top: a cycle's Old Farmer's Almanac name (`FR-18`)
is keyed off the calendar month of its *following full moon*, not its new moon — a
December new moon whose full moon lands in January resolves to "Wolf Moon," not "Cold
Moon." `moonNames.ts` holds the static name table and attribution text.

Because the mean-synodic model drifts several hours from the true instant (expected,
within the 1-day accuracy target), `moonPhase.test.ts` validates real-world accuracy by
comparing calendar dates with day-level tolerance against known solar eclipse dates
(eclipses occur exactly at new moon), rather than asserting exact timestamps.

### Season engine (`src/lib/season/`)

Mirrors the moon-phase engine's structure and purity rule, but the underlying math is
different: the Wheel of the Year's eight sabbats are fixed calendar dates (`sabbatNames.ts`
— `FR-28`), not a periodic formula like the synodic month, since four of them
(Yule/Ostara/Litha/Mabon) only approximate the true solstice/equinox instant and the app
deliberately doesn't compute that precisely (see `requirements.md` §7.2 for the tradeoff,
same reasoning as the moon engine's mean-synodic-month approximation).

`seasonPhase.ts`'s `getMostRecentSabbat`/`getNextSabbat` build a 3-year window (year−1,
year, year+1) of all 8 sabbat instants and search that sorted list, rather than
special-casing the Dec 21 (Yule) → Feb 1 (Imbolc) calendar-year boundary — a date in that
gap has no valid "most recent" sabbat in its own year, so the adjacent year's list has to
be in scope. `cycle.ts` composes those into `SeasonBoundaries` the same way
`lib/moon/cycle.ts` composes `CycleBoundaries`, with id injection kept in the caller for
purity.

### Storage layer (`src/lib/storage/`)

Single `localStorage` key (`moonCycleIntentions:v1`) holds one JSON blob:
`{ version, cycles[], intentions[], journalEntries[] }`. `Cycle` is a discriminated union
(`MoonCycle | SeasonCycle`, keyed on `type`) — `Intention`/`JournalEntry` don't know or care
which kind of cycle their `cycleId` points to. `db.ts` is the only place that touches
`localStorage` directly (get/set the whole blob, corrupt-data fallback, `migrate()` for
schema bumps — currently v1→v2, backfilling `type: 'moon'` onto pre-existing cycle records
that predate the union). `repository.ts` is the only module UI code and hooks should call —
typed CRUD per entity, never `db.ts` directly. `exportImport.ts` serializes/deserializes the
whole blob for the Settings page's backup/restore flow (`NFR-2`); import validates shape
and returns a result rather than throwing, since imported JSON is user-supplied.

A `MoonCycle`'s `fullMoonDate`/`moonName` and a `SeasonCycle`'s `nextSabbatDate`/`sabbatName`
are computed once at creation and persisted on the record, not recomputed live — so
historical cycles stay stable even if the naming/date algorithm is later refined.

### Cycle lifecycle (`src/hooks/useCurrentCycle.ts`, `useCurrentSeasonCycle.ts`)

Both hooks follow the same get-or-create pattern: compute today's cycle boundaries via the
relevant engine, look up a stored record with that natural key (`newMoonDate` for moon,
`sabbatDate` for season), create one if missing. This is the entire implementation of
`FR-6`/`FR-23` ("late engagement doesn't shift the cycle boundary") — if the user doesn't
open the app until several days into a cycle, the intentions they set then still belong to
that already-running cycle. `isNewlyCreated` is true only on the render where the
get-or-create actually created a new row (i.e., the previous cycle just ended); `HomePage`
uses that flag, independently for each rhythm, to show the dismissible `CycleSummary`
banner (`FR-13`/`FR-26`) for whichever cycle just ended.

### Component structure

Hooks (`src/hooks/`) own all `repository.ts` calls and expose data + mutator callbacks;
components are presentational and receive everything as props — storage/moon-math details
never leak into JSX. Each `Component.tsx` has a colocated `Component.module.css`. Archive's
read-only cycle detail (`CycleArchiveDetail`) is reused inside the live `CycleSummary`
banner rather than duplicated — both are shared across moon and season cycles via a
`cycle.type` branch, not duplicated per cycle kind. `src/components/season/` mirrors
`src/components/moon/` (`SeasonWheelIllustration`/`SabbatSummary`/`SabbatNameCard` vs.
`MoonPhaseIllustration`/`MoonPhaseSummary`/`MoonNameCard`); `IntentionForm`/`IntentionList`/
`JournalEntryForm`/`JournalEntryList` are generic over `cycleId` and used as-is for both.
`src/lib/cycle.ts` holds the small `getCycleStartDate`/`getCycleLabel` helpers that branch
on `cycle.type`, so that logic lives in one place rather than being re-derived per
component.

`phasePrompts.ts` (moon) and `sabbatPrompts.ts` (season) are static theme+question tables
— one entry per named phase/sabbat, same shape as `moonNames.ts`/`sabbatNames.ts` — surfaced
via the shared `components/common/PromptCard.tsx` (`FR-30`/`FR-31`). New Moon is the only
phase with an `intentionPrompt` in addition to a `journalPrompt`, since intention-setting is
specifically a new-moon action; every other phase/sabbat only prompts the journal.

No router — `App.tsx` holds a `view: 'home' | 'archive' | 'settings'` state switch, since
there are only three top-level views and no requirement for deep-linking. Season/sabbat
content is integrated into the existing Home and Archive views rather than adding a fourth.

### Styling (`src/theme/tokens.css`)

Single fixed dark palette (deep blues/purples/silvers/soft golds) as CSS custom
properties — the app does not adapt to the system light/dark preference; the night-sky
theme is deliberate and always on (see `requirements.md` §8, Visual Design Direction).
Every component's CSS module references `var(--color-...)` tokens rather than hardcoded
colors. `MoonPhaseIllustration.tsx` renders the current phase as a dynamic SVG arc (not a
static image set) — the terminator-curve math there was verified programmatically
(point-in-path testing) against all 8 named phases during development; see the comment
above `buildLitPath` before changing it.
