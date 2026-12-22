---
name: arcade-track-research
description: Verify the track inventory for an Afterburn racing game against multiple sources and draw evidence-based course outlines for its Tracks tab.
---

# Arcade track research

Use the project's `database/<platform>/<game>/tracks.json` for revised course inventories, source links and title-specific geometry. An existing title can inherit its list from `games.js`, but a track review should also verify the platform and regional revision.

1. Get the game ID and open gaps with `node database/audit.cjs tracks <game-id>`. Start from the existing inventory and search by the original game title, platform, course names and alternate regional names. For Japanese games, also try `コース紹介`, `コースマップ` and `攻略`.
2. Cross-check the inventory and variants with independently produced references. Use publisher course guides or manuals for names and start points, a platform-specific reference such as StrategyWiki or a game-specific wiki for variants, and in-game course-select footage or complete runs for actual geometry. An independent recording counts when it directly shows the course layout. Record only sources used in `trackSources`.
3. Keep named routes, race variants, hub areas and driving directions distinguishable. Label a driveable open city as an area. A world map does not establish the path of an individual race.
4. Trace a visible minimap or authenticated course plan as a simplified SVG centerline. Preserve the shape, handedness and relative scale. Fit the path inside `viewBox="0 0 280 152"` with roughly 13 units of padding. Close the path with `Z` only for a circuit. Include `start: [x, y]` only when the reference locates the start. Save the path as `track.diagram` with `kind` and its direct `source`. Use `Game layout` for that edition's geometry, `Circuit outline` for a verified real circuit and `Reference road` for a related layout. Reuse a `layout` key from `data/track-layouts.js` only when it represents the right route, labelling approximation through its existing kind.
5. Leave missing geometry empty and preserve the source-backed inventory. Regenerate with `node database/build.cjs`, rerun the audit, and open `#game/<game-id>/tracks` to check the layout, legend and sources.

`tracks.json` has a `tracks` array of objects with `name`, `type`, and optional `layout` or `diagram`, and a `trackSources` array of `[label, url]` pairs.
