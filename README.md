# Potato BD — আলু

Offline bilingual (English / বাংলা) guide to potato (*alu*, *Solanum tuberosum*) in Bangladesh: BBS vs DAE production totals kept apart, the Rangpur–Rajshahi belt and Munshiganj, BARI Alu varieties, cold-storage and kitchen planners, a pantry log, and a quiz. No build step, no tracking, zero network requests — open `index.html` and it works.

**Live:** https://fahad3235.github.io/potato-bd/

MUSE Project Factory Ω run #719 (2026-12-23, 10:00 slot, Asia/Dhaka).

## Problem

Potato is Bangladesh's biggest winter vegetable by volume — BBS put 2024-25 at 115.73 lakh tonnes — yet the numbers are contested (DAE area figures run higher, the Cold Storage Association has disputed totals), demand is only about 90 lakh tonnes plus 7.5 lakh for seed, and cold-storage capacity (about 350 stores, 3–4 million tonnes in 2025 reporting) is far below the harvest. In the record season farm-gate prices fell to Tk 8–12/kg against Tk 14–17/kg production costs. This app keeps dated, sourced figures apart, labels estimates and scenario assumptions, and turns them into kitchen, field, storage-loss and cold-storage-cost planners.

## Features

- **Guide** — 8 sourced fact cards (winter planting window, BBS vs DAE totals, demand/surplus price crash, the northern belt and Munshiganj, cold-storage bottleneck, late blight and fog, BARI Alu trial yields, USDA nutrition), each with its source named.
- **Varieties & forms** — 8 searchable/filterable cards: BARI Alu-7 Diamant, Alu-8 Cardinal, Alu-13 Granola, Asterix, BARI Alu-12 Dheera, local Sheel Bilatee and Lal Pakri, seed potato; favourites persisted.
- **Planner** — kitchen calculator (4 dishes, grams → potato band at an assumed 100–150 g each), field planner (decimal → hectares, variety yield band, value at your price), storage-loss scenarios (cold 5–10%, home 20–35%, poor 40–60% — labelled assumptions), cold-storage cost (60 kg sacks × monthly charge), nutrition scaler (USDA raw potato with skin).
- **Quality** — 6 checks: firm/dry skin, green patches and solanine, sprouting, wet rot, dark/cool/ventilated storage, seed size and sprouts.
- **Pantry log** — buy/harvest/store/sell entries (table or seed) with validation (no future dates), totals, JSON export/import with strict validation, typed-DELETE erase. Ships empty; data stays in your browser (localStorage).
- **Quiz** — 8 bilingual questions with explanations and a persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in বাংলা mode, responsive down to 390 px.

## Stack

Vanilla HTML/CSS/JavaScript. `js/core.js` holds data + pure calculators (also loadable in Node for tests); `js/app.js` renders the UI. No dependencies, no secrets, no network calls.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```sh
git clone https://github.com/fahad3235/potato-bd.git
cd potato-bd
# open index.html in a browser, or serve statically:
python3 -m http.server 8000
```

## Development

Edit `js/core.js` (data/calculators) or `js/app.js` (UI strings/rendering) and reload. Keep EN and বাংলা strings in step.

## Environment

None. No API keys, no `.env`, no backend.

## Testing

```sh
node tests/run-tests.js   # unit tests for calculators/validation/data shape
node tests/smoke.mjs      # headless-Chromium smoke at 1280px and 390px
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Deployment

Static site: GitHub Pages from `main` branch root. Any static host works the same way.

## Limitations

- Production, area, demand and cold-storage figures differ by source and year (BBS, DAE, Cold Storage Association); the app shows them with attribution rather than merging them into one number.
- Field yield bands and storage-loss scenarios are planning estimates/assumptions, not guarantees or sourced statistics.
- No live prices — the planner uses prices and storage charges you enter.
- Nutrition values are approximate USDA figures for raw potato with skin; cooking changes them.

## Status

PUBLISHED_AND_VERIFIED if the live link above loads; otherwise see the factory ledger for the recorded status of run #719.
