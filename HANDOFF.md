# Vendorwise v1.1: notes for the next person

## What is in this folder

| File | What it is |
|---|---|
| `index.html` | The finished prototype. It is a single file and opens in any browser. |
| `original.html` | The friend's original prototype. It is never edited, because `build.py` builds on top of it. |
| `overrides.css` | All new styles, as plain CSS. Every class starts with `.vw-` and uses the app's existing tokens (`--foreground`, `--muted`, `--border` and so on). |
| `text-patches.json` | The exact code changes, as find/replace pairs on the built app. Each entry is tagged with its menu. |
| `build.py` | Rebuilds the prototype: `original.html` + `text-patches.json` + `overrides.css` → `dist/vendorwise-v1.1.html` |
| `readable/` | The three changed components, de-minified so they can be read (Overview, Risk map, Impact assessment). |

## Tech stack

The tech stack is the same as the original prototype: **Vite + React + Tailwind CSS v4 + shadcn/ui**, built into one HTML file. No new libraries were added.

**Important:** only the built file (`original.html`) was available, not the React source project. Because of that, the changes were applied directly to the built code, and the new styles were added as one CSS block.

To bring them into the source project:

1. Copy `overrides.css` into the project's global CSS (for example `index.css`).
2. Use the files in `readable/` as a reference, and re-apply the same JSX changes in the matching source components.
   - Variable names in those files are still minified, for example `n(en, th)` = bilingual text and `t(key)` = translation key.
   - The structure and class names match the CSS.

## What changed (12 Dec 2026)

Rules for this round:
- Features, data and the original card text stayed the same.
- Only the layout and ease of use changed.
- Black and white are used for the menu and the summary card.

### Overview
- New page header and summary board.
- Clearer action list with CTA labels (Decide / Read / View).
- Cleaner activity lists.

### Risk map
- Map layout in the style of Longdo Map, with light and dark mode.
- The sidebar folds to icons when you open the map.
- Selecting an item flies the map to it. Mouse-wheel zoom is supported.
- The time-range chips sit in the side panel. The legend sits above the layer pills.
- Pins show a tooltip on hover, and the detail card is anchored at the pin.
- Events less than 24 hours old get a "NEW" badge.

### Impact assessment
- **Event list:** on the left, with a sliding highlight.
- **Summary card (dark):**
  - Score ring, a one-line bottom line, and a "N days material gap" tile.
  - Status control (Active / Monitoring / Resolved). It only works for roles that are allowed to update events.
  - The stage pill opens a popover with the current ISO stage, the next step, what is needed, and a "See all 7 steps" link.
- **Section 1, What happened:** collapsible, with confirmed facts and assumptions.
- **Section 2, How it affects us:**
  - Business impact: 4 black cards in one row, in the original layout. Hovering a card lights up its cause in the diagram.
  - "How it reaches us" diagram: curved links run event → suppliers → materials → our company, and the path that causes the shortage is drawn as an animated red line.
  - Hovering a box shows the original reason text (exposure reason, material effect).
  - On mobile, the diagram stacks and the reasons show inline.
- **Section 3, Risk assessment:**
  - A level gauge (Low / Medium / High / Critical, using the original thresholds 40/60/80) with a pin at the score.
  - Three weighted bars: the track length is the weight (40/30/30) and the fill is the points earned.
  - The original formula line is kept.
- **Section 4, Risk management steps (ISO 31000):**
  - A one-row stepper: done steps show as check dots, and the current step expands with its name.
  - Below it is a checklist: done steps fold into one line, and the current step shows what it is, the next step, what is needed, who can do it, and the CTA. Upcoming steps are listed below.
  - The original ISO note is kept.

## How to rebuild after a change

```
python3 build.py
```

The build stops if a `find` text no longer matches the original, so nothing is changed by accident.
