# Afterburn

Afterburn is an English-language arcade racing archive. Its home page helps readers discover a game through a driving style, a series, a platform or a playlist.

## Interface

The archive opens directly on the featured game carousel. Cover previews sit behind the active game on a warm gray field. Gameplay fills the image panel from edge to edge. Graphite holds captions, alternate controls, white platform marks and car cards. The top navigation uses an orange underline for the current destination.

Browsing has a distinct layout for each task. Categories use image tiles, platforms use wide game stills, and playlists use compact catalog rows. Each series page pairs a gameplay hero with a release timeline. The library combines search, platform, publisher and hashtag filters, with the release year in gray next to each title. The car index uses expandable rows for cross-game appearances.

The game page groups the gallery and release data above its section links. Game information and screenshots lead the description. Two rectangular resource panels sit at the end, one for saves and one for patches and tools. The Car List uses a graphite showroom with a photo of the selected car, its credit and details and a searchable roster in cards or rows.

The startup screen is a white gauge on black: a tapered needle sweeps clockwise and the ring glows behind it, after the loading dial in Gran Turismo 4. It appears once per session and respects reduced motion. Featured slides overlap during their directional transition, and the home discovery panels reveal as they enter the viewport.

## Asset references

- `assets/afterburn-studio-car.webp` is original ImageGen artwork for the featured game panel.
- Game covers and screenshots carry their individual credits in `media.js` and `data/expansion-media.js`.
- Course cards cite the source for each published route outline. Reference roads and unverified layouts have their own labels.
- The Olympic City course diagrams reference [Cadence’s interactive map](https://cadence.moe/video-games/need-for-speed-underground#map).
- The Autopolis outline uses OpenStreetMap contributor geometry under ODbL 1.0 as published by [Racetrack Wiki](https://www.racetrackwiki.com/tracks/autopolis-international-racing-course/layout-sheet).
- Car photos come from Wikimedia Commons. Their credits are in `data/car-photo-credits.js` and the matching rules are described in `assets/cars/README.md`. Fictional vehicles keep the generic illustration.
- Platform marks and interface icons are single-color SVG symbols. Car logos and flags are documented in `assets/vehicles/README.md`.
- Archivo Black uses its [bundled OFL](assets/type/archivo-black-OFL.txt). Barlow uses the [design system's bundled OFL](.design-system/licenses/Barlow-OFL.txt).
