# Moon Cycle Intentions — Requirements Document

**Status:** Draft v2
**Date:** 2026-08-06
**Owner:** Teresa Hubscher-Younger

## 1. Overview

A web app that helps a user set intentions at the start of each new moon, track progress on those intentions throughout the ~29.5-day lunar cycle, and see contextual information about the current moon phase, including the traditional name associated with that cycle's moon. Alongside the lunar cycle, the app tracks a second, independent rhythm — the Wiccan Wheel of the Year — letting the user set and journal a separate intention at each of the eight sabbats (roughly every 6-7 weeks) as the seasons turn.

## 2. Goals

- Make it easy to set one or more intentions when a new moon begins.
- Make it easy to set one or more intentions at each Wheel of the Year sabbat (season turning).
- Let the user check in on and journal about those intentions as each cycle progresses, moon and season alike.
- Surface the current moon phase and the traditional name of the cycle, with accurate sourcing.
- Surface the current Wheel of the Year sabbat and its traditional name/meaning.
- Keep the experience lightweight, private, and free of account friction.

## 3. Non-Goals (v1)

- No user accounts, login, or cloud sync — all data stays local to the browser.
- No push notifications or reminders.
- No mobile app (native iOS/Android) — web only, though the layout should be mobile-responsive.
- No social features (sharing, community, comparing intentions with others).

## 4. Primary User & Use Case

A single user visits the app periodically (roughly every few days to weekly) over the course of a lunar month to:
1. See what phase the moon is currently in and how many days until the next new/full moon.
2. Review the intentions they set at the start of the current cycle.
3. Add a journal entry or check in on progress.
4. At each new moon, review the prior cycle and set new intentions.

Independently, and at a slower cadence, the same user also:
5. Sees which Wheel of the Year sabbat is current and how many days until the next one.
6. Reviews the season intention(s) they set at the start of the current sabbat.
7. Adds a journal entry or check-in against a season intention.
8. At each sabbat, reviews the prior season and sets a new season intention.

## 5. Functional Requirements

### 5.1 Moon Phase & Cycle Engine
- FR-1: Calculate and display the current moon phase (New, Waxing Crescent, First Quarter, Waxing Gibbous, Full, Waning Gibbous, Last Quarter, Waning Crescent) based on the current date, computed client-side (no external API dependency required, though one may be used).
- FR-2: Display the date of the most recent new moon and the upcoming new/full moon.
- FR-3: Display the number of days remaining in the current cycle.
- FR-4: Display the traditional name associated with the current cycle's moon (see Section 7).
- FR-5: Show a brief description/origin note for that moon name.

### 5.2 Intention Setting
- FR-6: At or after a new moon, prompt the user to set one or more intentions for the upcoming cycle. A cycle is always strictly bounded new-moon-to-new-moon (per FR-1–FR-3) regardless of when the user actually engages with it — if the user doesn't visit the app until several days into a cycle, intentions set at that point still belong to the current (already-in-progress) cycle, not a new one starting from that visit date. There is no "late" cycle; only a late start to engaging with an already-running one.
- FR-7: Each intention has: text/title, optional longer description, creation date, and associated cycle (identified by its new moon date).
- FR-8: User can edit or delete an intention within its active cycle.
- FR-9: User can view intentions from past cycles (read-only archive).

### 5.3 Progress Tracking / Journaling
- FR-10: User can add dated journal/check-in entries against a specific intention or against the cycle as a whole.
- FR-11: Each entry has: date, free-text content, and optional simple status (e.g., on track / needs attention / completed).
- FR-12: User can view a chronological list of entries for the current cycle.
- FR-13: At the end of a cycle, the app presents a simple summary view (intentions set, entries logged, completion status) before the user moves into the new cycle.
- FR-30: The app surfaces a short reflective theme and prompt tied to the current moon phase (e.g. New Moon → setting intentions, Last Quarter → releasing what isn't serving the intention), shown above the Journal section for all 8 phases and, at New Moon specifically, also above the Intentions section (since new-moon is the traditional point for setting them).

### 5.4 Navigation / History
- FR-14: User can browse past cycles and see the intentions and journal entries associated with each.
- FR-15: Home view defaults to the current cycle.

### 5.5 Wheel of the Year — Season Intention Setting & Journaling
- FR-19: Calculate and display the current Wheel of the Year sabbat based on the current date, computed client-side (see Section 7.2 for the naming/date decision).
- FR-20: Display the date of the most recent sabbat and the upcoming sabbat.
- FR-21: Display the number of days remaining in the current season.
- FR-22: Display the traditional name and a brief description for the current season's sabbat (see Section 7.2).
- FR-23: At or after a sabbat, prompt the user to set one or more intentions for the upcoming season. Mirrors FR-6: a season cycle is always strictly bounded sabbat-to-sabbat regardless of when the user actually engages with it — late engagement doesn't shift the season boundary.
- FR-24: Each season intention has the same fields as a moon-cycle intention (FR-7): text/title, optional longer description, creation date, and associated season cycle (identified by its sabbat date).
- FR-25: User can edit or delete a season intention within its active season, and view intentions from past seasons read-only (mirrors FR-8/FR-9).
- FR-26: User can add dated journal/check-in entries against a season intention or the season as a whole, view them chronologically, and see an end-of-season summary before moving into the new season (mirrors FR-10–FR-13).
- FR-27: The Home view shows the current moon cycle and current season cycle simultaneously, each with its own intentions and journal sections; the Archive view includes both moon and season cycles, browsable together and visually distinguishable by type (mirrors FR-14/FR-15).
- FR-31: The app surfaces a short reflective theme and prompt tied to the current sabbat's traditional meaning (e.g. Lammas → first harvest, Samhain → release and remembrance), shown above the Season journal section (mirrors FR-30 for the moon side).

## 6. Non-Functional Requirements

- NFR-1: All data persists locally (e.g., browser `localStorage` or `IndexedDB`); no data leaves the device.
- NFR-2: Since there's no account, the app should clearly communicate that data is device/browser-specific and offer a manual export/import (e.g., JSON download) so users can back up or transfer data.
- NFR-3: Responsive layout — usable on both desktop and mobile browser widths.
- NFR-4: Moon phase calculations should be accurate to within one day.
- NFR-5: App should load and be usable offline after first visit (stretch: basic PWA support).
- NFR-6: Accessible UI (readable contrast, keyboard navigable, semantic HTML).

## 7. Cycle Naming

### 7.1 Moon Cycle Naming — "Old Farmer's Almanac" Names

**Decision:** the app will use the moon names as published by the *Old Farmer's Almanac* — Wolf Moon (Jan), Snow Moon (Feb), Worm Moon (Mar), Pink Moon (Apr), Flower Moon (May), Strawberry Moon (Jun), Buck Moon (Jul), Sturgeon Moon (Aug), Corn Moon/Harvest Moon (Sep), Hunter's Moon (Oct), Beaver Moon (Nov), Cold Moon (Dec).

This list is widely (and often loosely) attributed to Algonquian-speaking peoples of the northeastern U.S., but was compiled, standardized, and popularized by the *Old Farmer's Almanac* rather than being a single tribal source. Labeling it as "Old Farmer's Almanac names" is more accurate than a generic "Native American" label, and sidesteps implying it represents all — or any one specific — Native nation's own lunar calendar.

Requirements:
- FR-16: The app should label this naming list explicitly as "Old Farmer's Almanac" names in the UI, with a short attribution note (not presented as a generic or universal "Native American" tradition).
- FR-17 (stretch, future phase): Optionally support additional, separately-sourced naming traditions later, each clearly labeled by its own source/nation — not in v1.
- FR-18: These names are traditionally tied to **full moons** and **calendar months**, not new moons or 29.5-day cycles. Since intentions are set at the *new* moon, the app needs an explicit rule for which name applies to a given cycle — recommended: use the name of the calendar month in which the cycle's *following full moon* falls, since that's the traditional anchor point.

### 7.2 Wheel of the Year — Sabbat Names

**Decision:** the app will use the eight sabbats of the modern Wiccan Wheel of the Year, at fixed calendar dates: Samhain (Nov 1), Yule (Dec 21), Imbolc (Feb 1), Ostara (Mar 21), Beltane (May 1), Litha (Jun 21), Lammas/Lughnasadh (Aug 1), Mabon (Sep 21).

The four "cross-quarter" days (Samhain, Imbolc, Beltane, Lammas) are fixed calendar dates in the tradition itself. The four solar sabbats (Yule, Ostara, Litha, Mabon) technically align with the solstices and equinoxes, which shift by up to a day or two year to year; rather than computing the precise astronomical instant, the app uses a fixed calendar-date approximation for all eight. This is the same tradeoff already made for the moon engine (Section 5.1's mean-synodic-month model, accurate to within a day per NFR-4) — a fixed date keeps the season engine dependency-free and deterministic, and the day-or-two drift is well within what the practice itself tolerates.

Requirements:
- FR-28: The app should compute sabbat dates from the fixed calendar-date table above (no astronomical solstice/equinox calculation, no external dependency).
- FR-29: The app should label this as the Wheel of the Year / Wiccan sabbat tradition in the UI, with a short description of each sabbat's meaning.

## 8. Visual Design Direction

The app's visual theme draws on Goddess-based/lunar pagan aesthetics, with a moon phase illustration as the central visual anchor rather than a plain data-first interface.

- DR-1: Feature a moon phase illustration (e.g., a waxing/waning arc or circular "moon wheel") as the primary visual element on the home/current-cycle view, updating to reflect the current phase. Alongside it, feature a Wheel of the Year illustration (an 8-spoke wheel with the current sabbat highlighted) as the equivalent visual anchor for the season panel.
- DR-2: Color palette should evoke night sky and lunar imagery — deep blues, purples, silvers, soft golds — rather than a bright, utilitarian app palette.
- DR-3: Iconography may draw on lunar/Goddess motifs (e.g., crescents, the triple goddess maiden-mother-crone symbol, starfield/celestial accents) as decorative and thematic accents throughout the UI.
- DR-4: Typography and layout should feel calm and reflective, suited to a journaling/reflection tool, rather than dense or dashboard-like.
- DR-5 (stretch): The illustration could visually update across all 8 moon phases (New, Waxing Crescent, First Quarter, Waxing Gibbous, Full, Waning Gibbous, Last Quarter, Waning Crescent) rather than using a single static image.

## 9. Data Model (draft)

A `Cycle` is one of two kinds, discriminated by `type` — a `MoonCycle` (new-moon-to-new-moon)
or a `SeasonCycle` (sabbat-to-sabbat). `Intention` and `JournalEntry` are agnostic to which
kind of cycle they belong to; `cycleId` may point to either.

```
Cycle = MoonCycle | SeasonCycle

MoonCycle
  - id
  - type: 'moon'
  - newMoonDate
  - fullMoonDate
  - moonName (derived)
  - moonNameDescription (derived)

SeasonCycle
  - id
  - type: 'season'
  - sabbatDate
  - nextSabbatDate
  - sabbatName (derived)
  - sabbatDescription (derived)

Intention
  - id
  - cycleId
  - title
  - description (optional)
  - createdAt
  - status (active / completed / abandoned)

JournalEntry
  - id
  - cycleId
  - intentionId (optional — null if it's a general cycle reflection)
  - date
  - content
  - status (optional: on-track / needs-attention / completed)
```

## 10. Future Phases (out of scope for v1)

- Cloud accounts + sync across devices
- Reminders/notifications at new moon, full moon, or custom intervals
- Native mobile app
- Multiple/alternate moon-naming traditions (see FR-17)
- Data visualization of intention completion trends across cycles
