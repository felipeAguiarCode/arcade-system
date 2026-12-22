# Afterburn

Afterburn is an English-language arcade racing archive. Its home page helps readers discover a game through a driving style, a series, a platform or a playlist.

## Interface

The archive opens directly on the featured game carousel. Cover previews sit behind the active game on a warm gray field. Gameplay fills the image panel from edge to edge. Graphite holds captions, alternate controls, white platform marks and car cards. The top navigation uses an orange underline for the current destination.

Browsing has a distinct layout for each task. Categories use image tiles, platforms use wide game stills, and playlists use compact catalog rows. Each series page pairs a gameplay hero with a release timeline. The library combines search, platform, publisher and hashtag filters, with the release year in gray next to each title. The car index uses expandable rows for cross-game appearances.

The game page groups the gallery and release data above its section links. Game information and screenshots lead the description. Two rectangular resource panels sit at the end, one for saves and one for patches and tools. The Car List uses a graphite showroom with a photo of the selected car, its credit and details and a searchable roster in cards or rows.

The startup screen is a white gauge on black: a tapered needle sweeps clockwise and the ring glows behind it, after the loading dial in Gran Turismo 4. It appears once per session and respects reduced motion.

## Motion

One gesture carries the entrances: a diagonal wipe that leans with the brand emblem. It uncovers headings, image tiles and showcase rows once, and it turns the featured slides and the series picture. Tiles that arrive together are staggered by 55 ms, up to six steps. Library cards and detail panels use a short rise.

On the first visit the startup gauge hands over to the carousel: the featured game wipes in and the side covers slide out from behind it. Filters, searches and toggles redraw without an entrance. Reduced motion shows everything in place.

## Front-end practices

- **State in the address.** Library filters, car database filters, its page number and the playlist group live in the URL. Change it with `replaceUrl()`, which keeps the scroll entry in `history.state`.
- **Back returns to the same place.** Each history entry stores its scroll position. Call `placeScroll()` when a route shows a page.
- **Moving content has a pause button.** The carousel and the series rotation both do. They start paused under reduced motion.
- **Links and controls** are at least 24 px tall, have a visible focus ring and an accessible name. External links announce the new tab.
- **Text contrast** is at least 4.5:1. Dark panels use `--accent-soft` for links, and the paper background uses `--accent-deep`.
- **Images** sit in boxes sized by CSS, so loading never moves the page. Use WebP for pictures and WOFF2 for fonts.
- Review interface changes with `.agents/skills/web-design-guidelines`.

## Asset references

- `assets/afterburn-studio-car.webp` is original ImageGen artwork for the featured game panel.
- Game covers and screenshots carry their individual credits in `media.js` and `data/expansion-media.js`.
- Course cards cite the source for each published route outline. Reference roads and unverified layouts have their own labels.
- The Olympic City course diagrams reference [Cadence’s interactive map](https://cadence.moe/video-games/need-for-speed-underground#map).
- The Autopolis outline uses OpenStreetMap contributor geometry under ODbL 1.0 as published by [Racetrack Wiki](https://www.racetrackwiki.com/tracks/autopolis-international-racing-course/layout-sheet).
- Car photos come from Wikimedia Commons. Their credits are in `data/car-photo-credits.js` and the matching rules are described in `assets/cars/README.md`. Fictional vehicles keep the generic illustration.
- Platform marks and interface icons are single-color SVG symbols. Car logos and flags are documented in `assets/vehicles/README.md`.
- Archivo Black uses its [bundled OFL](assets/type/archivo-black-OFL.txt). Barlow uses the [design system's bundled OFL](.design-system/licenses/Barlow-OFL.txt).
