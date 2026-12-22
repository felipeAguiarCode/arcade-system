# Car photos

Photographs from [Wikimedia Commons](https://commons.wikimedia.org/) for the Car List and the Car Database. Each file is cropped to 640 × 400 and converted to WebP. The photos keep their original licenses.

- [`data/car-photo-credits.js`](../../data/car-photo-credits.js) records the title, author, license and source page of every photo. The site shows this credit next to the enlarged photo.
- [`data/car-photos.js`](../../data/car-photos.js) matches roster names to a photo by make, model and generation. Tuner cars show the stock model they are based on.
- A match marked as representative covers a roster name that leaves the generation open. The site labels it "Representative photo".
- Fictional and unidentified vehicles keep the [generic illustration](../icons/car-icon.webp).

To add a photo, save `<photo-id>.webp` here, add its credit and a matching rule, then run `node database/photos.cjs`. Add `--all` to list the vehicles that have no rule.
