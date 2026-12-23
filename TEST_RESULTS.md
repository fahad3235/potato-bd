# Test results — potato-bd (run #719, 2026-12-23)

- Unit tests: `node tests/run-tests.js` — **107/107 passed** (data shape EN/বাংলা for 8 facts, 8 types, 6 quality cards, 8 quiz questions; kitchen/field/loss/store/nutrition calculators incl. boundary and invalid inputs; log validation, totals, import validation).
- Headless-Chromium smoke: `node tests/smoke.mjs` — **38/38 passed** at 1280 px and 390 px (6 tabs, 8 fact cards, আলু visible, no horizontal overflow, variety search + empty state, kitchen/field calculators, validation error, 6 quality cards, empty log state, log persistence in localStorage, 32 quiz options, quiz scoring, বাংলা toggle, 0 page errors, 0 network requests).
- First smoke run was 36/38: the search check used "Diamant", which also matches the Asterix card text — a test-term issue, not an app bug. Changed the term to "Sheel Bilatee" and re-ran to 38/38.
