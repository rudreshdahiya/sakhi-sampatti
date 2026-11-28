# Sakhi Sampatti: design guide

The rules every screen follows. If something new doesn't fit one of these, change the guide on purpose, not the screen by accident. Tokens live in `app/tokens.css`. Layout and components live in `app/page.css`.

## 1. How the page works

| State | Phone (< 60rem) | Desktop (≥ 60rem) |
|---|---|---|
| **Home** (no path chosen) | Headline → chat (compact) → "Where are you with your money?" → 4 path cards, stacked | Two columns: headline + 4 path cards (2×2) on the left, chat on the right. Everything above the fold. |
| **Focus** (path chosen) | Home folds away. A slim path bar ("You: … · Change") sits on top, and her section fills the screen. | Same, but the path bar shows "All paths" plus all four paths as tabs. |
| **Moving around** | Tab bar: **Story · My path · Ask · Share** | Nav: **Ask · Share · Language**, and the path bar tabs. |

- Choosing a path calls `saveSection(s, "top")`, and `saveSection(null)` returns home. Both cross-fade using the View Transitions API where the browser supports it.
- Each section's own next step (Start my KYC, See my funds, Book a call, Request a private call) lives **inside the section**. The tab bar is only for moving around.
- Without JavaScript, all four sections show in order. Nothing is hidden behind script.

## 2. Grid and container

- **Container:** max 1280px. Side gutter is 64px on desktop, 24px on tablet and 16px on phones (`.container`).
- **Desktop columns:** 12 columns with a 32px gap. Splits are 7/5 (home, private) or 8/4 (check plus its steps).
- **S1** uses a fixed 22rem reel column next to a fluid column.
- **Phones:** one column; nothing sits side by side except the facts row (3 up) and the tab bar (4 up).
- Left-aligned everywhere. Only the chat's day labels and the tab-bar labels are centred.

## 3. Spacing

Use the scale only: 2 · 4 · 8 · 12 · 16 · 24 · 40 · 64 · 96 (`--space-3xs` to `--space-3xl`).

| Where | Desktop | Phone |
|---|---|---|
| Section top / bottom | 64 / 96 | 24 / 40 |
| Between blocks in a section | 40 | 24 |
| Inside a card | 24–40 | 16–24 |
| Between cards in a list | 12 | 8 |
| Label to its content | 8 | 8 |

## 4. Type

- **Display:** Martel 800, for headlines only.
- **Body:** Mukta.
- **H1** (home): `--text-display-s`, about 34px on phones.
- **H2** (section): clamp 28 to 44px, up to 30 characters wide.
- **H3** (card title): `--text-title`.
- **Body:** 17px; secondary text 14px; small labels 13px (no all-caps labels).
- **Devanagari:** line-height goes up to 1.4 on headlines and 1.7 on body text (`.deva`).

## 5. Buttons and controls: one set

| Control | Use | Spec |
|---|---|---|
| **Primary** `.btn` | The one next step in a block | Ink fill, 48px tall, pill |
| **Secondary** `.btn.btn--quiet` | The alternative next to a primary (Remind me, Change) | Ink outline, transparent, 48px (44 with `--small`) |
| **Send with undo** `SendWithUndo` | Any request that reaches a person (call requests) | Primary look; shows Undo for 5 seconds, then sends |
| **Chip** `.chip` | Choosing one of a few short options (time slots, starter questions) | 44px, hairline outline, ink fill when chosen |
| **Segment** `Segment` | Switching views inside one panel (Chat / Call me, Light / Dark / Auto) | Sliding thumb, full width |
| **Tick** `Tick` | Consent and preferences | 22px box with a small spring |
| **Path card** `.story` | The four paths | Icon (44) · her words · what she gets · chevron |
| **Tab** `.tabbar__tab` | Phone navigation only | Icon over label; active icon sits in a marigold pill |

- At most one primary button per block.
- Every control is at least 44px tall to tap.
- Every control has a `:active` state, because phones have no hover.
- Hover effects only apply under `@media (hover: hover)`.

## 6. Colour

Paper, ink and marigold, in light and dark (`tokens.css`).

- Marigold (`--color-field`) is for the home band, the path icons and the reels.
- Ink is for primary actions and her own messages.
- Nothing else carries colour, apart from error red and success green.

## 7. Motion

- One orchestrated moment: the hero chat plays in once (GSAP, about 3 seconds).
- Everything else moves only in answer to a tap: path change, sheet, segment, tick, undo countdown, OTP cells.
- Reduced motion turns all of it off and shows the end state.

## 8. Copy

- Her words on the path cards, plain verbs on buttons, sentence case.
- Every visible string lives in `lib/copy.ts` in four languages (English, Hinglish, Hindi, Marathi). A native speaker reviews Hinglish, Hindi and Marathi before launch.
