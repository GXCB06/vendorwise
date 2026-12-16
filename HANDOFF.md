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

## Changes after friend feedback (13 Dec 2026)

- **Risk map colours now agree.** Before, the event list coloured each event by its risk score, while the pins, risk zones and the detail card used the event's severity field. So "Severe flooding" was red in the list but orange on the map. Now every place on the map uses the same risk level (from the score, thresholds 40/60/80), the same one Overview and Impact assessment use. If an event has no assessment yet, it falls back to its severity. Code: patch `LV` in the map component (`gb`).
- **"How it reaches us" no longer overlaps when the sidebar is open.** The Impact layout now reacts to the space it actually has, using CSS container queries, instead of the screen width:
  - The diagram tightens when its box is 600–740 px wide and stacks into a list below 600 px.
  - The event list on the left hides (and the "Disruption" picker shows) when the page area is under 1000 px.
  - The summary card and business cards adapt the same way.
- **Phone pass** (for judges opening it from a QR code):
  - The Vendorwise mark shows in the top bar.
  - Overview cards no longer spill past the screen edge.
  - The tab row fades at the edge to show that it scrolls.
  - On the risk map, the layer pills and legend are smaller so the map stays visible.
  - Impact business cards are shown 2×2.
  - The section badge sits above the title, so Thai titles don't get squeezed.

## Phone pass 2 (14 Dec 2026): every page at 360–390 px

Checked every page and tab, plus the dialogs (plan decision, supplier profile, new message, invite member, notifications, menu), in English and Thai. All of these changes only apply at 640 px wide or less, so the desktop layout does not change.

- **Header:** the search folds into a magnifier icon. Tapping it opens the full search over the top bar, with the same results list.
- **Tabs and filter pills:** they scroll sideways instead of running off the screen (Action center, Messages, Team, Reports).
- **Card headers with a filter or sort control:** the control moves under the title (Sent messages, Risk score by supplier).
- **Risk monitoring table:** the supplier name gets its own line and the 4 scores sit underneath. Before, the names were squeezed to nothing.
- **Alerts from suppliers:** the badges drop under the text so titles can be read.
- **Action center:** plan names wrap instead of being cut, and the status and button sit on one row below.
- **Overview › Materials table and Team › Members table:** each row becomes a small card, so no column is hidden off to the side.
- **Team › role matrix:** the permission column stays fixed while the roles scroll.
- **Reports › Disruptions by category:** the category labels are slanted so they no longer overlap.
- **Supplier profile:**
  - The chart shows fewer week labels (W1, W4, W7, W10, Now, +14d, +30d).
  - The three key figures fit on one line each.
  - Delivery status badges sit under each delivery.

## Risk map on phones (14 Dec 2026)

- **No page scroll:** the screen is the map. On top is one compact block with the title and the "Events from" chips. In Thai, the chips drop under their label when they don't fit.
- **List in a pull-up sheet:** the Disruptions / Suppliers list lives in a sheet at the bottom of the screen.
  - Closed, it shows a handle, "7 disruptions · 12 suppliers" and the two tabs.
  - Tapping the handle or a tab pulls it up (about 3/4 of the screen) with its own scroll.
  - Tapping the dimmed map, the handle or Esc closes it.
  - Tapping an item closes the sheet and flies the map to that point.
- **Details sheet:** the details of the selected event or supplier open in their own bottom sheet, which sits over the list bar. On phones the map centres the selected point in the upper part of the map, so the sheet doesn't cover it (`OY` in `FLY`).
- **Code:**
  - State `LX` and the handle button (`.vw-rd-grab`) and scrim (`.vw-rd-scrim`) are added in `yb`.
  - The CSS is under "Risk map on phones v2" in `overrides.css`.
  - The handle and scrim are hidden on screens wider than 640 px, so tablet and desktop are unchanged.

## Impact assessment on phones (14 Dec 2026)

All of these only apply at 640 px wide or less.

- **Compact summary card:** "5 days material gap" becomes a small chip at the top of the dark card, and the score ring and text are slightly smaller.
- **Pinned response-plan button:** "Go to response plan" is fixed to the bottom of the screen, so it is always one tap away.
- **Jump bar:** a bar with What happened · Impact · Risk score · ISO steps sits under the summary card and sticks to the top while scrolling.
  - Tapping a chip scrolls to that section and opens it if it was folded.
  - Code: the `nav.vw-ia-jump` added in `p$`, hidden on wider screens.
- **Shorter "How it reaches us":**
  - Only the boxes on the shortage path (red) show their reason.
  - Other material boxes show the name and status; tapping one opens its reason (chevron).
  - Supplier boxes show a › and open the supplier profile, as before.

## Phone pickers (14 Dec 2026)

- **Overview, sections:** on phones the 4 tabs are replaced by one full-width button that shows the current section with its icon and count (for example "Today 6 ▾").
  - Tapping it opens a bottom sheet listing Today / Materials & impact / Plan progress / Activity. Picking one switches and closes the sheet.
  - Code: the component `window.__vwSW`, added next to the Overview tabs. The CSS is `.vw-sw*`.
- **Impact assessment, picking a disruption:** on phones one full-width card shows the current disruption, with "1 / 8", the title, the place, the time, the score and a severity bar.
  - ‹ › buttons step to the previous or next disruption.
  - Tapping the card opens a bottom sheet with all disruptions, sorted by score.
  - Code: the component `window.__vwIAS` in `p$`. The CSS is `.vw-ias*`, and the sheet reuses `.vw-sw-sheet`.
- **Shared pieces:** both sheets close with the dimmed backdrop or Esc. They use the same look as the Risk map sheet.
- **Other tabs:** the remaining tabs on phones (Action center, Team, Reports, Risk monitoring) sit two per row.
- **Tablets and desktop:** unchanged.

## Touch gestures on phones (14 Dec 2026)

- **Pinch to zoom on the risk map:**
  - Two fingers zoom around the point between them, within the same 1×–6× range as the + / − buttons.
  - Lifting one finger carries on as a one-finger pan.
  - One finger still pans. On phones that screen no longer scrolls, so one-finger panning doesn't fight the page.
  - Code: `ue` / `B` / `de` in `gb`, with the active pointers kept in `window.__vwPt`.
- **Draggable sheets:**
  - Drag the top of any bottom sheet down to close it: the risk-map list, the selected event or supplier details, and the Overview and Impact pickers.
  - Drag the list's handle up to open it. A short drag snaps back.
  - Taps still work as before.
  - Code: one listener set, installed once from the top bar (`window.__vwDrag`). It only runs at 640 px wide or less.

## Laptops with the sidebar open (14 Dec 2026)

**Why things broke:** the original layout switches by screen width (Tailwind `lg:` / `xl:` / `2xl:`). With the 256 px sidebar open, a 1280 px laptop only has about 1024 px for the page, so it was getting the wide layout in a narrow space.

**The fix:** the page wrapper (`#main > div`) is now a size container on screens 641 px and wider. A few layouts now follow the page's own width:
- **Supplier intelligence table:** below about 1180 px of page width it uses the narrower set of columns the original already had (status under the risk level, and the business-impact and last-updated columns hidden). Below 860 px the thumbnail is hidden and supplier names wrap. The "Next step" column is no longer cut off.
- **Team › Members:** the role picker and the e-mail lines wrap, so Status and Joined stay visible.
- **Invite suppliers:** the "Your invite code" and "Join requests" columns stack below 1000 px, with the code first, as on phones.
- **Overview › Needs your attention:** the badge, time and button drop under the text below 900 px instead of cutting it.

Checked at 1024, 1152, 1280 and 1366 px with the sidebar open, in English and Thai. The container is not used on phones, because older iPhone Safari would pin fixed bars to it.

## New logo (16 Dec)

The V mark from the team's logo sheet replaces the old network-arrow image everywhere the app shows the brand: the sidebar (open and collapsed), the phone header, the sign-in page and the website pages.

- It is one SVG drawn in the page, so it stays sharp at any size and follows the theme: black-to-grey on light screens, white-to-grey on dark ones, white on the black tiles.
- Browser tab icon: the app icon (black rounded square). iPhone "Add to Home Screen" uses `apple-touch-icon.png`.
- Link preview: sharing the site link in LINE, Messenger or Slack shows `og.png` (1200 × 630) with the name and tagline.
- Source files: `brand/icon.svg`, `brand/icon-512.png`. The editable logo and its variants are in Figma, Overview page, section "Logo · Vendorwise".

## How to rebuild after a change

```
python3 build.py
```

The build stops if a `find` text no longer matches the original, so nothing is changed by accident.

## Number cards line up on phones (16 Dec)

On two-column layouts a label that wrapped to two lines ("Suppliers needing attention", "Supplier response rate", "Production interruption") pushed its number, bar row and footnote below the card next to it, so the eye had nothing to read across. Fixed with CSS only; no text, feature or component changed.

- **Overview › the four Today cards, Reports › the four figures, Impact › "What this could mean for us":** each card is now a subgrid, so label, number, bar row and footnote share row tracks with the card beside it and always sit on the same line.
- Browsers without subgrid (iOS 15 and older) get the same result from a `min-height` on the label.
- **Overview and Reports** also reserve two label lines below 1100 px / 1280 px, so all four cards in the 2×2 read as one block. The four-across desktop layout is unchanged.
- Checked at 320, 360, 390, 414, 640, 768, 1024, 1280 and 1440 px, in English and Thai, light and dark. No overflow and no page errors.
