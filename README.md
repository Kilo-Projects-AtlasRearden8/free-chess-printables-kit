# Free Chess Printables Kit

A fan-made, ad-free, offline-first kit of printable chess references for beginners: opening references, tactic sheets, a game log, and a rating tracker. Print the HTML sheets and keep them beside a real board — no account, no screen, no internet, no ads, and no personal data collected.

Credit Asdale Dynamics, LLC.

## What is inside

| File | What it is |
|------|------------|
| `print/openings.html` | Opening references: Italian Game, Ruy Lopez, Queen's Gambit, London System, and common Black defenses |
| `print/tactics.html` | Tactic sheets: fork, pin, skewer, discovered attack, deflection, decoy, back-rank mates |
| `print/gamelog.html` | Printable game log: one row per game with date, opening, result, rating, and notes |
| `print/rating.html` | Rating tracker: simple rating system you can keep on paper |
| `docs/openings-guide.md` | Beginner guide to the openings (3000+ words) |
| `docs/tactics-guide.md` | Beginner guide to the tactics (3000+ words) |
| `docs/rating-tracker-guide.md` | Beginner guide to logging and rating (3000+ words) |
| `test/kit.test.js` | Automated tests that run with `node --test` |
| `LICENSE` | MIT License |
| `idea.md` | The idea record with VERDICT: BUILD |

## Usage

Open any sheet in your browser and print it. No build step is required.

```bash
# Open the opening references sheet in your default browser
open print/openings.html

# On Linux
xdg-open print/openings.html

# On Windows
start print/openings.html

# Then use your browser's File > Print to print the sheet (portrait works best)

# Run the automated test suite
npm test

# Or directly with Node
node --test
```

Each sheet is self-contained HTML with embedded print CSS (`@media print`), so it prints cleanly offline. The Markdown guides in `docs/` are the companions to read before your first game.

## Who this is for

Beginner and intermediate chess learners — kids, adults, parents teaching kids, and club players — who want paper references beside a physical board instead of another app. Today they print random ad-cluttered web pages or rely on memory. This kit gives them one consistent, ad-free, offline-first set of pages.

## Style

Clear, warm, polished, tested, local-first. No secrets, no API keys, no personal data. Fan-made, contains no commercial chess assets.

## License

MIT License.

Copyright (c) 2026 Asdale Dynamics, LLC.

Credit Asdale Dynamics, LLC.
