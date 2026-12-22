# Afterburn game database

Each `<platform>/<game>/cars.json` contains the documented vehicle roster and its source links. A car row holds the manufacturer, model, optional drivetrain and optional name displayed in the game.

The `complete` flag describes the edition named in `scope`. Keep it false when the referenced roster is a selection. Games introduced in the expansion also have `game.json` files for discovery and game-page details.

Run `node database/build.cjs` after changing these records. The generated `catalog.js` lets the archive open directly from disk as well as over HTTP.

Use `tracks.json` in a game folder for a reviewed course inventory. Each record carries a name and course type, with an optional layout key or a sourced SVG path. The page lists names awaiting geometry below courses with diagrams.

The [track research skill](../.agents/skills/arcade-track-research/SKILL.md) and [car research skill](../.agents/skills/arcade-car-research/SKILL.md) document how to use primary and independent references. Run `node database/audit.cjs tracks` or `node database/audit.cjs cars` after regenerating the catalog. Add a game ID to inspect a single title and its references.

The Car Database indexes the same rosters as the individual game pages. Its known model families group the same chassis across games while the game appearances show their documented in-game labels and variants.

Car photos are matched to roster names in `data/car-photos.js`. Run `node database/photos.cjs` after changing a roster or a photo to check the images and credits.

The Main Story estimates in `data/game-details.js` are recorded from a [public snapshot of HowLongToBeat](https://github.com/KasumiL5x/hltb-scraper/blob/master/all-games-processed.csv). The site links each estimate to its matching game page. A missing Main Story result stays unspecified.
