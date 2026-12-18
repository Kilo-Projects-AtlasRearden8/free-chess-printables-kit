# Free Chess Printables Kit

A friendly, ad-free, printable kit of chess references for beginners: opening references, tactic sheets, a game log, and a rating tracker. Print the sheets and keep them beside a real board — no account, no screen, no internet, no ads, and no personal data collected.

Made by Asdale Dynamics, LLC. Fan-made, no commercial chess assets.

## What is inside

| File | What it is |
|------|------------|
| `print/openings.html` | Opening references: Italian Game, Ruy Lopez, Queen's Gambit, London System, and common Black defenses |
| `print/tactics.html` | Tactic sheets: fork, pin, skewer, discovered attack, deflection, decoy, back-rank mates — with small board diagrams |
| `print/gamelog.html` | Printable game log: one row per game with date, opening, result, rating, and notes |
| `print/rating.html` | Rating tracker: a simple rating system you can keep on paper |
| `docs/openings-guide.md` | Beginner guide to the openings (3000+ words) |
| `docs/tactics-guide.md` | Beginner guide to the tactics (3000+ words) |
| `docs/rating-tracker-guide.md` | Beginner guide to logging and rating (3000+ words) |
| `test/kit.test.js` | Automated tests that run with `node --test` |
| `LICENSE` | MIT License |
| `idea.md` | The idea record with VERDICT: BUILD |

## Usage

No build step is required. Just open a sheet in your browser and print it.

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

Each sheet is self-contained HTML with embedded print CSS, so it prints cleanly offline. The four sheets link to one another, so you can move between openings, tactics, the game log, and the rating tracker. The Markdown guides in `docs/` are the companions to read before your first game.

## Who this is for

This kit is for beginner and intermediate chess learners — kids, adults, parents teaching kids, and club players — who want paper references beside a physical board instead of another app.

Today, many learners print random ad-cluttered web pages or rely on memory. That is frustrating mid-game: a cluttered printout wastes ink and distracts, and memory fails under pressure. This kit gives you one consistent, ad-free, offline-first set of pages. Print them once, keep them by your board, and use them for as many games as you like.

## How to use the kit

1. **Print the opening references sheet** and pick one opening as White and one as Black. Play them for twenty games each before switching.
2. **Print the tactic sheets** and keep them nearby. Before each move, ask what checks, forks, pins, and skewers are on the board.
3. **Print the game log** and fill in one row right after each serious game while the result is fresh.
4. **Print the rating tracker** and update your rating after each game. Review at month's end to see your trend.

## Style

Clear, warm, polished, tested, local-first. No secrets, no API keys, no personal data. Fan-made, contains no commercial chess assets.

## License

MIT License.

Copyright (c) 2026 Asdale Dynamics, LLC.

Credit Asdale Dynamics, LLC.
