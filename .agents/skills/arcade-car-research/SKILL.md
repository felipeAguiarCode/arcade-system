---
name: arcade-car-research
description: Research and reconcile an Afterburn game's vehicle roster across different sources and editions, including in-game aliases and cross-game vehicle matches.
---

# Arcade car research

Inspect the game's `database/<platform>/<game>/cars.json` and run `node database/audit.cjs cars <game-id>`. Identify the exact platform, regional name and release revision before comparing sources.

| Evidence | Where to look |
| --- | --- |
| Published names, chassis codes, update revisions | Publisher archives, licensed vehicle lists, cabinet and console manuals |
| Playable roster, unlocks, trims, rival-only exclusions | Edition-specific GameFAQs guides, full garage or selection footage, walkthroughs with unlock requirements |
| Regional names and unlicensed lookalikes | IGCD, franchise wikis, localized release guides, in-game selections. IGCD also lists traffic and scenery cars |

Compare references with independent provenance. A copied table and its original are one source. When sources disagree, check whether one includes downloadable content, a regional unlock, a different port, or an opponent. Keep evidence URLs and labels in `sources` and describe edition and inclusion criteria in `scope`. Set `complete: true` only when the sources establish the full roster in that scope.

Represent each car as `[manufacturer, model, drivetrain, inGameLabel]`, with empty or missing fields for unknown drivetrain and labels. Maintain separate trims, generations and playable tuners in the game's roster. Use the optional label for the selection-screen name when reliable evidence supports a real-world identification. Use the fictional name where that identification is uncertain. Check manufacturer metadata in `data/vehicle-manufacturers.js`.

Check cross-game matches in `data/car-database.js`. Document a shared generation or alias only with evidence such as a chassis code or an equivalent official name. Keep the release-specific variants visible in each appearance. Regenerate via `node database/build.cjs`, rerun the audit and check the Car List and Car Database searches.
