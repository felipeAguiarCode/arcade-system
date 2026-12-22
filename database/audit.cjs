const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { createContext, runInContext } = require("node:vm");

const [kind, slug] = process.argv.slice(2);
if (!["cars", "tracks"].includes(kind)) {
  console.error("Usage: node database/audit.cjs cars|tracks [game-id]");
  process.exit(1);
}

const context = createContext({ window: {} });
const root = join(__dirname, "..");
for (const file of ["database/catalog.js", "games.js", "data/track-layouts.js", "data/vehicle-manufacturers.js", "data/car-database.js"]) {
  runInContext(readFileSync(join(root, file), "utf8"), context, { filename: file });
}
const { afterburnGames: games, afterburnVehicleRosters: rosters, afterburnTrackLayouts: layouts,
  afterburnVehicleManufacturers: manufacturers, afterburnCarIndex: carIndex } = context.window;
const matches = games.filter(game => !slug || game.slug === slug);
if (!matches.length) throw new Error(`Unknown game ${slug}`);

const records = [];
const errors = [];
function validURL(url) {
  return /^https?:\/\/[^\s]+$/i.test(url);
}

for (const game of matches) {
  const names = new Set();
  const record = { game: game.slug };
  if (kind === "cars") {
    const { cars, complete, scope, sources = [] } = rosters[game.slug];
    Object.assign(record, { cars: cars.length, complete, scope, references: sources.length });
    for (const { make, model, label, drive } of cars) {
      const key = carIndex.normalize(`${make}|${model}|${label ?? ""}|${drive}`);
      if (names.has(key)) errors.push(`${game.slug}: duplicate vehicle entry ${model}`);
      names.add(key);
      if (!Object.hasOwn(manufacturers.makes, make)) errors.push(`${game.slug}: unknown manufacturer ${make}`);
    }
    if (sources.some(([, url]) => !validURL(url))) errors.push(`${game.slug}: invalid car source URL`);
    if (slug) record.sources = sources;
  } else {
    const sources = game.trackSources ?? (game.trackSource ? [["Track reference", game.trackSource]] : []);
    const missing = [];
    let referenceRoads = 0;
    for (const track of game.tracks) {
      const key = track.name.normalize("NFKC").toLowerCase().trim();
      if (names.has(key)) errors.push(`${game.slug}: duplicate track ${track.name}`);
      names.add(key);
      const layout = layouts.resolve(track, game);
      if (!layout) missing.push(track.name);
      else {
        if (layout.kind === "Reference road") referenceRoads++;
        if (!/^M-?[\d.]+[, ]-?[\d.]+/.test(layout.path) || (layout.source && !validURL(layout.source))) {
          errors.push(`${game.slug}: invalid geometry or source for ${track.name}`);
        }
      }
    }
    if (sources.some(([, url]) => !validURL(url))) errors.push(`${game.slug}: invalid track source URL`);
    Object.assign(record, { tracks: game.tracks.length, diagrams: game.tracks.length - missing.length, referenceRoads, missing, references: sources.length });
    if (slug) record.sources = sources;
  }
  records.push(record);
}

console.log(JSON.stringify({ games: records.length, records, errors }, null, 2));
process.exitCode = Number(Boolean(errors.length));
