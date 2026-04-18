# NutriSnap

A dark-first, Indian-food-aware calorie and macro tracker. Frame a meal,
tap the shutter, pick the dish, log it. Onboarding computes personalised
calorie and macro targets from the Mifflin–St Jeor equation.

Design language draws from Levels (metabolic health) and CRED: off-white
on near-black, muted green accent, tabular numerals, no gradients, no
shadows, no emojis. Hierarchy through contrast and spacing.

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production bundle in dist/
npm run preview   # serve the built bundle
```

Camera capture requires `localhost` or HTTPS — browsers won't grant
`getUserMedia` on plain HTTP over a LAN.

## Stack

- **Vite 5 + React 18 + TypeScript** — single-page web app
- **IndexedDB** for persisted state, with a localStorage mirror as a
  fallback (private-mode Safari, quota errors)
- **getUserMedia + Canvas** for real camera capture; the captured frame
  is cropped to a centered square and stored as a JPEG data-URL alongside
  the log entry
- **Zero runtime dependencies** beyond React itself

## What's honest about this build

- The camera is real. Permission prompt, live video, captured frame.
- Persistence is real. Reload the page and your entries, water intake,
  and profile are still there. Schema is versioned in `src/lib/storage.ts`
  so future migrations don't lose data.
- BMR / TDEE / macro targets are real. Mifflin–St Jeor, five activity
  multipliers, three goal offsets, 35 ml/kg water target. See
  `src/lib/bmr.ts`.
- Local dates are local. `src/lib/date.ts` avoids the common
  `toISOString().slice(0,10)` UTC bug so late-night logs land on the
  right day.
- The scan flow does **not** pretend to recognise food. You tap the
  shutter, get a photo, and pick the dish from a searchable list. The
  photo is attached to the entry as a visual record. When a real vision
  model lands, it will pre-rank the search list — not fake a confidence
  number.

## What's not yet real

- **Food recognition.** Placeholder is a plain search. A Cloud Vision /
  LogMeal / custom ONNX classifier can be wired into `ScanScreen.doCapture`
  to pre-filter the picker; the captured `photo` data-URL is already the
  input you'd send.
- **Cloud sync.** Data is device-local. Multi-device support needs a
  backend (Supabase / Firebase / a bespoke API).
- **Food database.** The bundled DB is a seed list of common Indian
  dishes, not a full IFCT / USDA dataset.
- **Exercise, water reminders, streaks, notifications.** Out of scope
  for the current milestone.

## Project layout

```
src/
  App.tsx                orchestrator: routing, screens, state
  main.tsx               React root + error boundary
  index.css              design tokens + component classes
  lib/
    bmr.ts               Mifflin–St Jeor, TDEE, macro targets
    camera.ts            getUserMedia + frame capture
    date.ts              local-date helpers
    storage.ts           IndexedDB + localStorage mirror
    ErrorBoundary.tsx    top-level render crash recovery
```
