// Checks that every photo rule has a credited local image. Run: node database/photos.cjs
const { existsSync, readdirSync, readFileSync } = require("node:fs");
const path = require("node:path");
const { createContext, runInContext } = require("node:vm");

const root = path.join(__dirname, "..");
const context = createContext({ window: {} });
for (const file of ["database/catalog.js", "data/car-photo-credits.js", "data/car-photos.js"]) {
  runInContext(readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}
const { afterburnVehicleRosters: rosters, afterburnCarPhotoCredits: credits, afterburnCarPhotos: photos } = context.window;

const errors = [];
const used = new Set();
const missing = new Set();
const unmatched = new Set();
let total = 0;
let pictured = 0;
for (const { cars } of Object.values(rosters)) {
  for (const car of cars) {
    total++;
    const match = photos.match(car);
    if (!match) unmatched.add(`${car.make} ${car.model}`);
    else if (!photos.resolve(car)) missing.add(match.id);
    else {
      used.add(match.id);
      pictured++;
    }
  }
}
for (const [id, credit] of Object.entries(credits)) {
  if (!existsSync(path.join(root, "assets/cars", `${id}.webp`))) errors.push(`${id}: missing image`);
  if (!used.has(id)) errors.push(`${id}: unused credit`);
  for (const field of ["title", "author", "license", "source"]) if (!credit[field]) errors.push(`${id}: missing ${field}`);
}
for (const file of readdirSync(path.join(root, "assets/cars"))) {
  if (file.endsWith(".webp") && !credits[path.basename(file, ".webp")]) errors.push(`${file}: missing credit`);
}
console.log(JSON.stringify({ entries: total, pictured, photos: used.size, awaitingPhoto: [...missing], withoutRule: process.argv.includes("--all") ? [...unmatched] : unmatched.size }, null, 2));
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
