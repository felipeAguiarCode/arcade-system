(() => {
  const catalog = window.afterburnGames;
  const gameMedia = window.afterburnMedia;
  const vehicleRosters = window.afterburnVehicleRosters;
  const vehicleManufacturers = window.afterburnVehicleManufacturers;
  const gameEditions = window.afterburnGameEditions;
  const { categories, collections, series, platforms } = window.afterburnDiscovery;
  const gameDetails = window.afterburnGameDetails;
  const courseMaps = window.afterburnTrackLayouts;
  const { games: gameResources, platforms: platformResources } = window.afterburnResources;
  const bySlug = new Map(catalog.map(game => [game.slug, game]));
  const home = document.querySelector("#archive-home");
  const gamesPage = document.querySelector("#games-page");
  const favoritesPage = document.querySelector("#favorites-page");
  const playlistsPage = document.querySelector("#playlists-page");
  const seriesPage = document.querySelector("#series-page");
  const databasePage = document.querySelector("#car-database-page");
  const playlistBrowser = document.querySelector("#playlist-browser");
  const favoriteGrid = document.querySelector("#favorite-grid");
  const detail = document.querySelector("#game-detail");
  const mediaDialog = document.querySelector("#media-dialog");
  const grid = document.querySelector("#game-grid");
  const featuredGrid = document.querySelector("#featured-grid");
  const libraryControls = document.querySelector("#library-controls");
  const libraryPlatform = document.querySelector("#library-platform");
  const libraryPublisher = document.querySelector("#library-publisher");
  const libraryTags = document.querySelector("#library-tags");
  const tagOptions = document.querySelector("#library-tag-options");
  const libraryActiveTags = document.querySelector("#library-active-tags");
  const resultCount = document.querySelector("#results-count");
  const search = document.querySelector("#game-search");
  const clearSearch = document.querySelector("#clear-search");
  const shortcut = document.querySelector("#search-shortcut");
  const homeSections = ["categories", "series", "platforms", "featured", "playlist-shelf", "selected-games", "main-content"];
  const spotlight = document.querySelector(".spotlight");
  const spotlightStack = document.querySelector("#spotlight-stack");
  const spotlightSlide = document.querySelector("#spotlight-slide");
  const spotlightDots = document.querySelector("#spotlight-dots");
  const spotlightToggle = document.querySelector("#spotlight-toggle");
  const spotlightGames = ["tokyo-xtreme-racer-3", "initial-d-special-stage", "wangan-midnight-portable",
    "racing-lagoon", "ridge-racer-2"].map(slug => bySlug.get(slug));
  const showcaseGames = ["tokyo-xtreme-racer-zero", "auto-modellista", "midnight-club-3-dub-edition-remix",
    "kaido-battle-2-chain-reaction", "need-for-speed-high-stakes", "wangan-midnight-maximum-tune-6rr",
    "ridge-racer", "d1-professional-drift-grand-prix-series"].map(slug => bySlug.get(slug));
  const seriesSection = document.querySelector("#series");
  const seriesPicker = document.querySelector("#series-picker");
  const seriesFeature = document.querySelector("#series-feature");
  const seriesToggle = document.querySelector("#series-toggle");
  const featuredSeries = series.slice(0, 7);
  const rotationDelay = 5000;
  const tabLabels = {
    description: ["Description", "book"],
    cars: ["Car List", "garage"],
    tracks: ["Tracks", "flag"],
    emulator: ["Emulator Setup", "sliders"],
    saves: ["Saves", "save"],
    patches: ["Patches", "patch"],
    tools: ["Tools", "tool"]
  };
  const driveNames = { AWD: "All-wheel drive", FF: "Front-engine, front-wheel drive", FR: "Front-engine, rear-wheel drive", MR: "Mid-engine, rear-wheel drive", RR: "Rear-engine, rear-wheel drive" };
  const platformIcons = { all: "stack", ...Object.fromEntries(Object.entries(platforms).map(([code, platform]) => [code, platform.icon])) };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const carFilters = { query: "", make: "", drive: "" };
  let selectedCar = null;
  let carView = "cards";
  try {
    if (localStorage.getItem("afterburn-car-view") === "list") carView = "list";
  } catch {}
  let activeGame = null;
  let activeTab = "description";
  let activeMediaIndex = 0;
  let cardPreview = null;
  let spotlightIndex = 0;
  let spotlightTimer;
  let spotlightHovered = false;
  let spotlightInView = true;
  let spotlightPlaying = !reducedMotion.matches;
  let shelfPlatform = "all";
  let seriesIndex = 0;
  let seriesTimer;
  let seriesInView = false;
  let seriesHovered = false;
  let seriesPlaying = !reducedMotion.matches;
  let playlistGroup = "Race style";
  const favorites = new Set(readGameList("afterburn-favorites"));
  const databaseSearch = databasePage.querySelector("#database-search");
  const databaseMake = databasePage.querySelector("#database-make");
  const databasePlatform = databasePage.querySelector("#database-platform");
  const databaseList = databasePage.querySelector("#database-cars");
  const databasePager = databasePage.querySelector(".database-pagination");
  const databasePageSize = 24;
  const carPhotos = window.afterburnCarPhotos;
  let carIndex;
  let carPage = 0;

  const emulators = {
    PS1: {
      name: "DuckStation",
      platform: "PlayStation",
      site: "https://www.duckstation.org/",
      source: "https://github.com/stenzek/duckstation/blob/master/src/core/settings.cpp",
      description: "Set the internal resolution and keep the original polygon rendering. Geometry correction and the widescreen hack are disabled in both presets.",
      steps: [
        "Right-click your game in DuckStation, open Properties, and change its internal resolution once to create a per-game settings file.",
        "Close DuckStation. Find the generated <code>&lt;SERIAL&gt;.ini</code> file in its data folder under <code>gamesettings</code>.",
        "Merge the downloaded settings into the matching <code>[GPU]</code> section, keeping other entries. Reopen the game and verify the setting in Properties."
      ],
      settings: scale => [
        "[GPU]",
        `ResolutionScale = ${scale}`,
        "PGXPEnable = false",
        "WidescreenHack = false"
      ]
    },
    PS2: {
      name: "PCSX2",
      platform: "PlayStation 2",
      site: "https://pcsx2.net/docs/",
      source: "https://github.com/PCSX2/pcsx2/blob/master/pcsx2/Pcsx2Config.cpp",
      description: "Set the internal resolution for the hardware renderer. PCSX2 continues to apply its built-in game fixes.",
      steps: [
        "Right-click your game in PCSX2, open Properties, and change Internal Resolution once to create a per-game settings file.",
        "Close PCSX2. Open its data folder and find the generated file under <code>gamesettings</code>. The current filename format is <code>&lt;SERIAL&gt;_&lt;CRC&gt;.ini</code>.",
        "Merge the downloaded value into <code>[EmuCore/GS]</code>, keeping other settings. Restart PCSX2 with a hardware renderer selected and check Internal Resolution."
      ],
      settings: scale => ["[EmuCore/GS]", `upscale_multiplier = ${scale}.000000`]
    },
    PSP: {
      name: "PPSSPP",
      platform: "PlayStation Portable",
      site: "https://www.ppsspp.org/docs/",
      source: "https://github.com/hrydgard/ppsspp/blob/master/Core/Config.cpp",
      description: "Set the rendering resolution with frame skipping disabled and buffer effects enabled.",
      steps: [
        "Open the game’s pause menu or long-press its cover in PPSSPP. Choose Create game config, then close PPSSPP.",
        "Find the newly created game settings file in <code>PSP/SYSTEM</code> within PPSSPP’s memory stick folder.",
        "Merge the downloaded values into <code>[Graphics]</code>, keeping other settings. Reopen the game and check the Rendering Resolution."
      ],
      settings: scale => [
        "[Graphics]",
        `InternalResolution = ${scale}`,
        "FrameSkip = 0",
        "AutoFrameSkip = False",
        "SkipBufferEffects = False"
      ]
    },
    ...Object.fromEntries(Object.entries(platforms).filter(([, platform]) => platform.emulator).map(([code, platform]) => [
      code, { name: platform.emulator, platform: platform.name, site: platform.site, steps: platform.steps, source: platform.site }
    ]))
  };

  // Every history entry keeps its own scroll position, so Back returns to the same card.
  const scrollPositions = new Map(readScrollPositions());
  let historyEntry;

  function readScrollPositions() {
    try { return JSON.parse(sessionStorage.getItem("afterburn-scroll")) ?? []; } catch { return []; }
  }

  // Returns the saved position when the reader comes back to an entry, or null for a new one.
  function enterHistoryEntry() {
    historyEntry = history.state?.entry;
    if (historyEntry) return scrollPositions.get(historyEntry) ?? null;
    historyEntry = `${Date.now()}-${Math.random()}`;
    replaceUrl(location.href, { entry: historyEntry });
    return null;
  }

  // Safari throws when the address changes too often, such as during fast typing.
  function replaceUrl(url, state = history.state) {
    try { history.replaceState(state, "", url); } catch {}
  }

  function icon(name, className = "") {
    return `<svg class="icon ${className}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  }

  function readGameList(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(value)) return value.filter(slug => bySlug.has(slug));
    } catch {}
    return [];
  }

  function saveGameList(key, slugs) {
    try { localStorage.setItem(key, JSON.stringify(slugs)); } catch {}
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function normalize(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, " ").trim();
  }

  function platformBadge(platform) {
    const label = platforms[platform].name;
    return `<span class="platform-label" title="${escapeHtml(label)}">${icon(platformIcons[platform])}${escapeHtml(platform === "DREAMCAST" ? "DC" : platform === "PSVITA" ? "PS Vita" : platform === "TEKNOPARROT" ? "TeknoParrot" : platform)}</span>`;
  }

  function linkOut(url, label) {
    return `<a class="source-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label} ${icon("up-right")}<span class="sr-only"> (opens in a new tab)</span></a>`;
  }

  function coverImage(game, className, alt = "") {
    const cover = gameMedia[game.slug]?.cover;
    return cover
      ? `<img class="${className}" src="assets/covers/${game.slug}.webp" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">`
      : `<span class="${className} cover-empty" aria-label="Cover unavailable">${icon("disc")}</span>`;
  }

  function favoriteButton(game) {
    const selected = favorites.has(game.slug);
    return `<button class="favorite-button" type="button" data-favorite="${game.slug}"
      aria-pressed="${selected}" aria-label="Favorite ${escapeHtml(game.title)}" title="Favorite ${escapeHtml(game.title)}">${icon("heart")}</button>`;
  }

  function screenPreview(media, file) {
    return `assets/${media.captureDetails ? "previews" : "screens"}/${file}`;
  }

  function genreTagNames(style) {
    return style.split(" & ").map(label => label.match(/[\p{L}\p{N}]+/gu)
      .map(word => word[0].toUpperCase() + word.slice(1)).join(""));
  }

  function genreTags(style) {
    return `<span class="genre-tags">${genreTagNames(style).map(tag =>
      `<span class="genre-tag">#${escapeHtml(tag)}</span>`).join("")}</span>`;
  }

  function gameYear(game) {
    return `<time class="game-year" datetime="${game.year}">${game.year}</time>`;
  }

  function gameFacts(game) {
    const { cars, complete } = vehicleRosters[game.slug];
    const count = `${cars.length} ${cars.length === 1 ? "car" : "cars"}`;
    const scope = complete ? "in the documented roster" : "cataloged";
    return `<span class="game-facts">
      <span class="game-car-count" title="${count} ${scope}">${icon("garage")} <span>${count}${complete ? "" : " listed"}</span></span>
    </span>`;
  }

  function gameCard(game, landscape = false) {
    const media = gameMedia[game.slug] ?? {};
    const screens = media.screens ?? [];
    const art = landscape && screens.length
      ? `<img class="shelf-art" src="${screenPreview(media, screens[0])}" alt="" decoding="async">`
      : coverImage(game, "game-cover");
    return `<article class="game-tile" data-reveal="rise">
      ${favoriteButton(game)}
      <a class="game-card" href="#game/${game.slug}" data-game-slug="${game.slug}">
        <div class="game-card-surface">
          <div class="game-art" aria-hidden="true">
            ${art}
            ${screens.length ? `<div class="card-preview">
              <div class="card-preview-image"></div>
              <span class="card-preview-label">${icon("photo")} Screenshots</span>
              <span class="preview-steps">${screens.map(() => "<i></i>").join("")}</span>
            </div>` : ""}
          </div>
          <div class="game-card-body">
            <div class="card-platform">${platformBadge(game.platform)}${gameFacts(game)}</div>
            <div class="game-name-row"><h3 translate="no">${escapeHtml(game.title)}</h3>${gameYear(game)}</div>
            <div class="card-bottom">
              ${genreTags(game.style)}
              ${icon("arrow", "card-link")}
            </div>
          </div>
        </div>
      </a>
    </article>`;
  }

  function renderFavorites() {
    const count = document.querySelector("#favorites-count");
    count.textContent = favorites.size;
    count.hidden = !favorites.size;
    document.querySelector("#favorite-summary").textContent = favorites.size
      ? `${favorites.size} saved ${favorites.size === 1 ? "game" : "games"}`
      : "Save games with the heart button to find them here.";
    favoriteGrid.innerHTML = [...favorites].map(slug => gameCard(bySlug.get(slug))).join("");
  }

  function spotlightPanel(game, index) {
    return `<article class="spotlight-active" aria-hidden="true" inert>
      <div class="spotlight-copy">
        <div class="spotlight-meta">${platformBadge(game.platform)} <span>${escapeHtml(game.style)} · ${game.year}</span></div>
        <h2>${escapeHtml(game.title)}</h2>
        <p>${escapeHtml(game.description)}</p>
        <div class="spotlight-actions"><a class="action action-primary" href="#game/${game.slug}">Explore game ${icon("arrow")}</a>${favoriteButton(game)}</div>
      </div>
      <div class="spotlight-visual">
        <img class="spotlight-image" src="${landscape(game)}" alt="${escapeHtml(`${game.title} gameplay`)}" decoding="async" fetchpriority="${index === 0 ? "high" : "low"}">
      </div>
    </article>`;
  }

  function renderSpotlight(index = spotlightIndex) {
    const total = spotlightGames.length;
    const next = (index + total) % total;
    const outgoing = spotlightSlide.querySelector(".spotlight-current");
    const incoming = spotlightSlide.children[next];
    if (incoming === outgoing) {
      scheduleSpotlight();
      return;
    }
    const hadFocus = outgoing?.contains(document.activeElement);
    const animate = outgoing && !reducedMotion.matches && !home.hidden && typeof incoming.animate === "function";
    for (const panel of spotlightSlide.children) {
      for (const animation of panel.getAnimations?.({ subtree: true }) ?? []) animation.cancel();
      const active = panel === incoming;
      panel.classList.toggle("spotlight-current", active);
      panel.classList.remove("spotlight-leaving");
      panel.inert = !active;
      panel.setAttribute("aria-hidden", String(!active));
    }
    if (hadFocus) incoming.querySelector(".action").focus({ preventScroll: true });
    if (animate) {
      outgoing.classList.add("spotlight-leaving");
      const easing = "cubic-bezier(.16,1,.3,1)";
      const wipe = index > spotlightIndex
        ? ["polygon(115% 0, 115% 0, 115% 100%, 100% 100%)", "polygon(0% 0, 115% 0, 115% 100%, -15% 100%)"]
        : ["polygon(-15% 0, 0% 0, -15% 100%, -15% 100%)", "polygon(-15% 0, 115% 0, 100% 100%, -15% 100%)"];
      const reveal = incoming.querySelector(".spotlight-image").animate([
        { clipPath: wipe[0], scale: 1.06 }, { clipPath: wipe[1], scale: 1 }
      ], { duration: 620, easing });
      reveal.onfinish = () => outgoing.classList.remove("spotlight-leaving");
      incoming.querySelector("h2").animate([
        { opacity: .45, translate: `${index > spotlightIndex ? "8px" : "-8px"} 0` },
        { opacity: 1, translate: "0 0" }
      ], { duration: 270, easing });
    }
    spotlightIndex = next;
    spotlightDots.querySelectorAll("button").forEach((button, position) => {
      button.setAttribute("aria-pressed", String(position === spotlightIndex));
    });
    for (const button of spotlightStack.children) {
      const preview = spotlightGames[(spotlightIndex + Number(button.dataset.spotlightStep) + total) % total];
      const oldCover = button.lastElementChild;
      if (animate && oldCover) {
        for (const child of [...button.children]) if (child !== oldCover) child.remove();
        for (const animation of oldCover.getAnimations()) animation.cancel();
        button.insertAdjacentHTML("beforeend", coverImage(preview, "spotlight-cover"));
        button.lastElementChild.animate([{ opacity: 0 }, { opacity: 1 }], 240).onfinish = () => oldCover.remove();
      } else {
        button.innerHTML = coverImage(preview, "spotlight-cover");
      }
      button.setAttribute("aria-label", `Show ${preview.title}`);
    }
    scheduleSpotlight();
  }

  function scheduleSpotlight() {
    clearTimeout(spotlightTimer);
    if (spotlightHovered || !spotlightInView || home.hidden || document.hidden || !spotlightPlaying ||
      spotlight.querySelector(":focus-visible")) return;
    spotlightTimer = setTimeout(() => renderSpotlight(spotlightIndex + 1), rotationDelay);
  }

  function stopCardPreview() {
    if (!cardPreview) return;
    clearTimeout(cardPreview.timer);
    cardPreview.card.classList.remove("is-previewing");
    cardPreview = null;
  }

  async function previewFrame(preview, index) {
    const image = preview.frames[index];
    try {
      await image.decode();
      if (cardPreview !== preview) return;
      preview.card.querySelector(".card-preview-image").replaceChildren(image);
      preview.card.classList.add("is-previewing");
      preview.steps.forEach((step, number) => step.classList.toggle("is-current", number === index));
    } catch {
      if (cardPreview !== preview) return;
    }
    if (preview.cycle && !reducedMotion.matches && preview.frames.length > 1) {
      preview.timer = setTimeout(() => previewFrame(preview, (index + 1) % preview.frames.length), 1400);
    }
  }

  function startCardPreview(card, cycle) {
    if (!card || (cardPreview?.card === card && cardPreview.cycle === cycle)) return;
    stopCardPreview();
    const media = gameMedia[card.dataset.gameSlug];
    const screens = media?.screens;
    if (!screens?.length) return;
    const preview = { card, cycle, steps: card.querySelectorAll(".preview-steps i") };
    cardPreview = preview;
    preview.timer = setTimeout(() => {
      preview.frames = screens.map(screen => {
        const image = new Image();
        image.alt = "";
        image.src = screenPreview(media, screen);
        return image;
      });
      previewFrame(preview, 0);
    }, cycle ? 170 : 0);
  }

  function bindCardPreviews(container) {
    container.addEventListener("pointerover", event => {
      if (event.pointerType === "mouse") startCardPreview(event.target.closest(".game-card"), true);
    });
    container.addEventListener("pointerout", event => {
      if (event.pointerType === "mouse" && cardPreview?.cycle && !cardPreview.card.contains(event.relatedTarget)) stopCardPreview();
    });
    container.addEventListener("focusin", event => {
      if (event.target.matches(":focus-visible")) startCardPreview(event.target.closest(".game-card"), false);
    });
    container.addEventListener("focusout", event => {
      if (cardPreview?.card === event.target && !cardPreview.cycle) stopCardPreview();
    });
    container.addEventListener("keydown", event => {
      if (event.key === "Escape") stopCardPreview();
    });
  }

  function renderLibrary() {
    stopCardPreview();
    const query = normalize(search.value);
    const terms = query ? query.split(" ") : [];
    const platform = libraryPlatform.value;
    const publisher = libraryPublisher.value;
    const tags = selectedTags();
    const matching = catalog.filter(game => {
      const gamePublisher = gameMedia[game.slug].publisher;
      const gameTags = genreTagNames(game.style);
      const searchText = `${game.searchText} ${normalize(gamePublisher)} ${gameTags.join(" ").toLowerCase()}`;
      return (!platform || game.platform === platform) && (!publisher || gamePublisher === publisher) &&
        tags.every(tag => gameTags.includes(tag)) && terms.every(term => searchText.includes(term));
    });
    clearSearch.hidden = !search.value;
    shortcut.hidden = Boolean(search.value);
    document.querySelector("#reset-library").hidden = !(platform || publisher || tags.length || search.value);
    document.querySelector("#library-tag-summary").textContent = tags.length ? `${tags.length} selected` : "All hashtags";
    libraryActiveTags.hidden = !tags.length;
    libraryActiveTags.innerHTML = tags.map(tag => `<button type="button" data-clear-tag="${escapeHtml(tag)}"
      aria-label="Remove #${escapeHtml(tag)}">#${escapeHtml(tag)} ${icon("close")}</button>`).join("");
    resultCount.textContent = matching.length
      ? `${matching.length} ${matching.length === 1 ? "game" : "games"}`
      : "0 games found";
    grid.innerHTML = matching.length
      ? matching.map(game => gameCard(game)).join("")
      : '<div class="empty-state"><p>No games match these filters.</p><button class="action action-glass reset-library" type="button">Reset filters</button></div>';
  }

  function selectedTags() {
    return [...tagOptions.querySelectorAll("input:checked")].map(input => input.value);
  }

  function readLibraryFilters(platform, query) {
    const params = new URLSearchParams(query);
    libraryPlatform.value = Object.hasOwn(platforms, platform) ? platform : "";
    libraryPublisher.value = params.get("publisher") ?? "";
    if (libraryPublisher.selectedIndex < 0) libraryPublisher.value = "";
    search.value = params.get("q") ?? "";
    const tags = params.getAll("tag");
    for (const input of tagOptions.querySelectorAll("input")) input.checked = tags.includes(input.value);
    libraryTags.open = false;
    renderLibrary();
  }

  function updateLibraryFilters() {
    const params = new URLSearchParams();
    if (search.value) params.set("q", search.value);
    if (libraryPublisher.value) params.set("publisher", libraryPublisher.value);
    for (const tag of selectedTags()) params.append("tag", tag);
    const platform = libraryPlatform.value ? `/${libraryPlatform.value.toLowerCase()}` : "";
    const query = params.size ? `?${params}` : "";
    renderLibrary();
    replaceUrl(`#games${platform}${query}`);
  }

  function resetLibrary() {
    replaceUrl("#games");
    readLibraryFilters();
    search.focus();
  }

  function initializeLibrary() {
    const publishers = [...new Set(catalog.map(game => gameMedia[game.slug].publisher))].sort((a, b) => a.localeCompare(b));
    const tags = [...new Set(catalog.flatMap(game => genreTagNames(game.style)))].sort((a, b) => a.localeCompare(b));
    const platformLabels = { PS1: "PlayStation", PS2: "PlayStation 2", PSP: "PSP", PSVITA: "PS Vita", MAME: "MAME", TEKNOPARROT: "TeknoParrot" };
    libraryPlatform.innerHTML = '<option value="">All platforms</option>' + Object.entries(platforms).map(([code, platform]) =>
      `<option value="${code}">${escapeHtml(platformLabels[code] ?? platform.name)}</option>`).join("");
    libraryPublisher.innerHTML = '<option value="">All publishers</option>' + publishers.map(publisher =>
      `<option>${escapeHtml(publisher)}</option>`).join("");
    tagOptions.insertAdjacentHTML("beforeend", tags.map(tag =>
      `<label><input type="checkbox" name="tag" value="${escapeHtml(tag)}"> #${escapeHtml(tag)}</label>`).join(""));
    libraryControls.addEventListener("submit", event => event.preventDefault());
    libraryControls.addEventListener("change", event => {
      if (event.target !== search) updateLibraryFilters();
    });
    search.addEventListener("input", updateLibraryFilters);
    clearSearch.addEventListener("click", () => {
      search.value = "";
      updateLibraryFilters();
      search.focus();
    });
    gamesPage.addEventListener("click", event => {
      if (event.target.closest(".reset-library")) resetLibrary();
      const tag = event.target.closest("[data-clear-tag]");
      if (!tag) return;
      const input = [...tagOptions.querySelectorAll("input")].find(option => option.value === tag.dataset.clearTag);
      input.checked = false;
      updateLibraryFilters();
      (libraryActiveTags.querySelector("button") ?? libraryTags.querySelector("summary")).focus();
    });
    libraryTags.addEventListener("keydown", event => {
      if (event.key !== "Escape" || !libraryTags.open) return;
      event.preventDefault();
      libraryTags.open = false;
      libraryTags.querySelector("summary").focus();
    });
    document.addEventListener("pointerdown", event => {
      if (!libraryTags.contains(event.target)) libraryTags.open = false;
    });
  }

  function profileButtons(game) {
    return `<div class="download-options">
      <button class="action action-primary" type="button" data-preset="${game.slug}" data-scale="1">
        ${icon("download")} Native .ini
      </button>
      <button class="action action-glass" type="button" data-preset="${game.slug}" data-scale="2">
        ${icon("download")} 2× Resolution .ini
      </button>
    </div>`;
  }

  function installSteps(emulator) {
    return `<h3>Installation</h3><ol class="profile-steps">${emulator.steps.map(step => `<li>${step}</li>`).join("")}</ol>
      ${linkOut(emulator.source, "Emulator settings reference")}`;
  }

  function renderHomeExtras() {
    const shelfFilters = document.querySelector("#shelf-filters");
    shelfFilters.innerHTML = Object.keys(platformIcons).map(platform =>
      `<button type="button" class="filter-button" data-shelf-platform="${platform}" aria-pressed="${platform === shelfPlatform}">
        ${icon(platformIcons[platform])} ${platform === "all" ? "All platforms" : escapeHtml(platforms[platform].name)}</button>`
    ).join("");
    shelfFilters.addEventListener("click", event => {
      const filter = event.target.closest("[data-shelf-platform]");
      if (!filter) return;
      shelfPlatform = filter.dataset.shelfPlatform;
      for (const button of shelfFilters.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(button === filter));
      }
      renderHomeShelf();
    });
    renderHomeShelf();
    renderShowcase();
  }

  function renderShowcase() {
    const showcase = document.querySelector("#showcase");
    showcase.innerHTML = `<div class="showcase-list">${showcaseGames.map((game, index) =>
      `<a class="showcase-row" href="#game/${game.slug}" data-showcase-index="${index}" data-reveal="panel">
        <img src="${showcaseScreens(game)[0]}" alt="" loading="lazy" decoding="async">
        <span class="showcase-row-copy"><strong>${escapeHtml(game.title)}</strong>${genreTags(game.style)}</span>
        <span class="showcase-row-meta">${platformBadge(game.platform)}${gameYear(game)}</span>
      </a>`).join("")}</div>
      <div class="showcase-previews">${showcaseGames.map(game => `<article class="showcase-preview">
        <h3>${escapeHtml(game.title)}</h3>
        <p>${escapeHtml(game.description)}</p>
        <div class="showcase-screens">${showcaseScreens(game).map(source =>
          `<img src="${source}" alt="" loading="lazy" decoding="async">`).join("")}</div>
        ${gameFacts(game)}
      </article>`).join("")}</div>`;
    const rows = showcase.querySelectorAll(".showcase-row");
    const previews = showcase.querySelectorAll(".showcase-preview");
    const select = index => {
      rows.forEach((row, position) => row.classList.toggle("is-selected", position === index));
      previews.forEach((preview, position) => preview.classList.toggle("is-selected", position === index));
    };
    for (const type of ["pointerover", "focusin"]) {
      showcase.addEventListener(type, event => {
        const row = event.target.closest(".showcase-row");
        if (row) select(Number(row.dataset.showcaseIndex));
      });
    }
    select(0);
  }

  function showcaseScreens(game) {
    const media = gameMedia[game.slug];
    return media.screens.slice(0, 4).map(screen => screenPreview(media, screen));
  }

  function renderHomeShelf() {
    stopCardPreview();
    const games = catalog.filter(game => shelfPlatform === "all" || game.platform === shelfPlatform);
    featuredGrid.innerHTML = games.slice(0, 4).map(game => gameCard(game, true)).join("");
  }

  function collectionGames(collection) {
    return catalog.filter(collection.test);
  }

  function landscape(game) {
    const media = gameMedia[game.slug];
    return media?.screens?.length ? `assets/screens/${media.screens[0]}` : `assets/${game.art}.webp`;
  }

  function rowLink(game) {
    return `<a class="catalog-row" href="#game/${game.slug}">
      ${coverImage(game, "catalog-cover")}
      <span class="catalog-row-title"><span class="game-name-row"><strong>${escapeHtml(game.title)}</strong>${gameYear(game)}</span>
        <span class="catalog-row-meta">${genreTags(game.style)}${gameFacts(game)}</span>
      </span>
      ${platformBadge(game.platform)}
      ${icon("arrow")}
    </a>`;
  }

  function gameCount(count) {
    return `${count} ${count === 1 ? "game" : "games"}`;
  }

  function collectionLink(collection, compact = false) {
    return `<a class="${compact ? "playlist-promo" : "category-card"}" href="#playlists/${collection.id}" data-reveal="panel">
      <img src="assets/${collection.art}.webp" alt="" loading="lazy" decoding="async">
      <span class="collection-card-body">${icon(collection.icon)}<strong>${escapeHtml(collection.title)}</strong>
        <span>${gameCount(collectionGames(collection).length)}</span>${icon("arrow", "collection-arrow")}
      </span>
    </a>`;
  }

  function renderSeries(index = seriesIndex) {
    seriesIndex = index;
    const activeSeries = featuredSeries[seriesIndex];
    for (const button of seriesPicker.children) {
      button.setAttribute("aria-pressed", String(button.dataset.series === activeSeries.id));
    }
    const matches = seriesGames(activeSeries);
    const lead = seriesLead(activeSeries, matches);
    const versions = matches.filter(game => game !== lead);
    const previousArt = seriesFeature.querySelector(".series-art img")?.getAttribute("src");
    seriesFeature.innerHTML = `
      <a class="series-art" href="#series/${activeSeries.id}"${previousArt ? ` style="background-image: url('${previousArt}')"` : ""}>
        <img src="${landscape(lead)}" alt="" decoding="sync">
        <span class="series-story"><strong>${escapeHtml(activeSeries.title)}</strong><span>${escapeHtml(activeSeries.desc)}</span><span class="series-link">Explore series ${icon("arrow")}</span></span>
      </a>
      <div class="series-entries">
        ${versions.slice(0, 3).map(rowLink).join("")}
        <a class="text-action series-all" href="#series/${activeSeries.id}">View all ${gameCount(matches.length)} ${icon("arrow")}</a>
      </div>`;
    scheduleSeries();
  }

  function scheduleSeries() {
    clearTimeout(seriesTimer);
    if (!seriesPlaying || !seriesInView || seriesHovered || home.hidden || document.hidden ||
      seriesFeature.contains(document.activeElement) || seriesSection.querySelector(":focus-visible")) return;
    const upcoming = featuredSeries[(seriesIndex + 1) % featuredSeries.length];
    new Image().src = landscape(seriesLead(upcoming, seriesGames(upcoming)));
    seriesTimer = setTimeout(() => renderSeries((seriesIndex + 1) % featuredSeries.length), rotationDelay);
  }

  function initializeDiscovery() {
    document.querySelector("#category-rail").innerHTML = categories.map(id => collectionLink(collections.find(item => item.id === id))).join("");
    seriesPicker.innerHTML = featuredSeries.map(item => `<button type="button" class="filter-button" data-series="${item.id}">${escapeHtml(item.title)}</button>`).join("");
    seriesPicker.addEventListener("click", event => {
      const control = event.target.closest("[data-series]");
      if (!control) return;
      renderSeries(featuredSeries.findIndex(item => item.id === control.dataset.series));
    });
    updateRotationButton(seriesToggle, seriesPlaying, "series rotation");
    seriesToggle.addEventListener("click", () => {
      seriesPlaying = !seriesPlaying;
      updateRotationButton(seriesToggle, seriesPlaying, "series rotation");
      scheduleSeries();
    });
    seriesFeature.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse") return;
      seriesHovered = true;
      scheduleSeries();
    });
    seriesFeature.addEventListener("pointerleave", () => {
      seriesHovered = false;
      scheduleSeries();
    });
    seriesSection.addEventListener("focusin", scheduleSeries);
    seriesSection.addEventListener("focusout", () => queueMicrotask(scheduleSeries));
    document.addEventListener("visibilitychange", scheduleSeries);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        seriesInView = entry.isIntersecting;
        scheduleSeries();
      }, { rootMargin: "-75px 0px 0px" }).observe(seriesPicker);
    } else {
      seriesInView = true;
    }
    renderSeries();

    document.querySelector("#platform-grid").innerHTML = Object.entries(platforms).map(([code, platform]) => {
      const games = catalog.filter(game => game.platform === code);
      return `<a class="platform-card" href="#games/${code.toLowerCase()}" data-reveal="panel">
        <img src="${landscape(bySlug.get(platform.showcase))}" alt="" loading="lazy" decoding="async">
        ${icon(platform.icon, "platform-mark")}
        <span class="platform-card-info"><strong>${escapeHtml(platform.name)}</strong><span>${gameCount(games.length)}</span></span>
        ${icon("arrow", "platform-arrow")}
      </a>`;
    }).join("");
    document.querySelector("#playlist-feature").innerHTML = ["1990s", "drift", "2000s"].map(id => collectionLink(collections.find(item => item.id === id), true)).join("");
  }

  function seriesGames(item) {
    return collectionGames(item).sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
  }

  function seriesLead(item, games) {
    return bySlug.get(item.showcase) ?? games.find(game => game.featured && gameMedia[game.slug].screens?.length) ?? games.at(-1);
  }

  function seriesTile(item) {
    const games = seriesGames(item);
    const lead = seriesLead(item, games);
    return `<a class="series-index-tile" href="#series/${item.id}" data-reveal="rise">
      <img src="${landscape(lead)}" alt="" loading="lazy" decoding="async">
      <span><strong>${escapeHtml(item.title)}</strong><small>${gameCount(games.length)}</small></span>${icon("arrow")}
    </a>`;
  }

  function renderSeriesPage(item) {
    if (!item) {
      seriesPage.innerHTML = `<header class="page-heading"><h1 tabindex="-1">Game series</h1></header>
        <div class="series-index">${series.map(seriesTile).join("")}</div>`;
      return;
    }
    const games = seriesGames(item);
    const lead = seriesLead(item, games);
    const era = games[0].year === games.at(-1).year ? games[0].year : `${games[0].year}–${games.at(-1).year}`;
    const groups = new Map();
    for (const game of games) {
      if (!groups.has(game.year)) groups.set(game.year, []);
      groups.get(game.year).push(game);
    }
    const featuredPlatforms = [...new Set(games.map(game => game.platform))];
    const other = series[(series.indexOf(item) + 1) % series.length];
    const media = gameMedia[lead.slug];
    seriesPage.innerHTML = `<a class="text-action series-return" href="#game-series">${icon("back")} All game series</a>
      <header class="series-hero" data-series-art="${lead.art}">
        <img class="series-hero-image" src="${landscape(lead)}" alt="" fetchpriority="high">
        <div class="series-hero-copy">
          <h1 tabindex="-1">${escapeHtml(item.title)}</h1>
          <p>${escapeHtml(item.desc)}</p>
          <div class="series-hero-actions"><a class="action action-primary" href="#game/${lead.slug}">${escapeHtml(lead.title)} ${icon("arrow")}</a></div>
        </div>
        ${media.source ? `<div class="series-hero-caption">${linkOut(media.source, escapeHtml(media.credit ?? "Image source"))}</div>` : ""}
      </header>
      <div class="series-strip"><span>${gameCount(games.length)}</span><span>${era}</span>
        <div>${featuredPlatforms.map(platformBadge).join("")}</div>
      </div>
      <section class="series-timeline" aria-labelledby="timeline-title">
        <header class="shelf-heading" data-reveal="title"><h2 id="timeline-title">Release timeline</h2></header>
        ${[...groups].map(([year, entries]) => `<div class="timeline-group" data-reveal="rise">
          <div class="timeline-year" aria-hidden="true">${year}</div>
          <div class="timeline-games">${entries.map(rowLink).join("")}</div>
        </div>`).join("")}
      </section>
      <nav class="series-next" aria-label="Explore another series">
        <a class="text-action" href="#game-series">${icon("back")} All game series</a>
        <a class="text-action" href="#series/${other.id}">${escapeHtml(other.title)} ${icon("arrow")}</a>
      </nav>`;
  }

  function renderPlaylists(id, query) {
    const selected = collections.find(item => item.id === id);
    const heading = document.getElementById("playlists-title");
    if (selected) {
      heading.textContent = selected.title;
      const games = [...collectionGames(selected)].sort((a, b) => a.year - b.year);
      playlistBrowser.innerHTML = `<div class="playlist-intro">
        <a class="text-action" href="#playlists">${icon("back")} All playlists</a>
        <p>${escapeHtml(selected.desc)} <span>${gameCount(games.length)}</span></p>
      </div><div class="playlist-rows">${games.map(rowLink).join("")}</div>`;
      return;
    }
    heading.textContent = "Playlists";
    const groups = [...new Set(collections.map(item => item.group))];
    const requested = new URLSearchParams(query).get("group");
    if (groups.includes(requested)) playlistGroup = requested;
    playlistBrowser.innerHTML = `<div class="playlist-groups" role="group" aria-label="Playlist groups">
      ${groups.map(group => `<button class="filter-button" data-playlist-group="${group}" type="button" aria-pressed="${group === playlistGroup}">${group}</button>`).join("")}
    </div><div class="playlist-rows">${collections.filter(item => item.group === playlistGroup).map(item => {
      const games = collectionGames(item);
      return `<a class="playlist-row" href="#playlists/${item.id}">
        <img src="assets/${item.art}.webp" alt="" loading="lazy" decoding="async">
        <span>${icon(item.icon)}<strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.desc)}</small></span>
        <b>${gameCount(games.length)}</b>${icon("arrow")}
      </a>`;
    }).join("")}</div>`;
  }

  function downloadPreset(game, scale) {
    const emulator = emulators[game.platform];
    if (!emulator.settings) return;
    const suffix = scale === 1 ? "native" : "2x";
    const ini = emulator.settings(scale).join("\r\n") + "\r\n";
    const blob = new Blob([ini], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${game.slug}-${normalize(emulator.name)}-${suffix}.ini`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function detailHeading(title, description, right = "") {
    return `<header class="detail-section-heading"><div data-reveal="left"><h2>${title}</h2><p>${description}</p></div>${right}</header>`;
  }

  function rosterCars(game) {
    return vehicleRosters[game.slug].cars;
  }

  function carManufacturer(make) {
    const brand = vehicleManufacturers.makes[make];
    const country = vehicleManufacturers.countries[brand?.country];
    const logo = brand?.file
      ? `<img class="manufacturer-logo" src="assets/vehicles/manufacturers/${escapeHtml(brand.file)}" alt="" loading="lazy" decoding="async">`
      : "";
    return `<span class="car-identity"><span class="car-make">${logo}<span>${escapeHtml(make)}</span></span>
      ${country ? `<span class="manufacturer-country" title="${escapeHtml(country)}">
        <img src="assets/vehicles/flags/${brand.country}.svg" alt="" width="18" height="13" loading="lazy">
        <span>${escapeHtml(country)}</span></span>` : `<span class="manufacturer-country">${brand?.fictional ? "Fictional" : "Unknown origin"}</span>`}
    </span>`;
  }

  function garage(game) {
    const roster = vehicleRosters[game.slug];
    const cars = rosterCars(game);
    const makers = [...new Set(cars.map(car => car.make))].sort();
    const drives = [...new Set(cars.map(car => car.drive || "unknown"))].sort();
    const scope = roster?.scope ? ` · ${escapeHtml(roster.scope)}` : "";
    return `<div class="car-showroom">
      <header class="showroom-header">
        <div class="showroom-title"><span class="showroom-mark">${icon("garage")}</span><div><h2>Car List</h2><p id="car-results" role="status"></p></div></div>
        <div class="view-picker" role="group" aria-label="Car display mode">
          <button type="button" data-car-view="cards" aria-pressed="${carView === "cards"}">${icon("grid")} Cards</button>
          <button type="button" data-car-view="list" aria-pressed="${carView === "list"}">${icon("list")} List</button>
        </div>
      </header>
      <p class="roster-coverage">${roster?.complete ? "Complete roster" : "Documented entries · roster incomplete"}${scope}</p>
      <div class="garage-stage" id="garage-stage">
        <figure class="garage-display"></figure>
        <div class="garage-spec" aria-live="polite"></div>
      </div>
      <div class="showroom-filters">
        <label class="garage-search">${icon("search")} <span>Search cars</span>
          <input type="search" id="garage-search" name="q" value="${escapeHtml(carFilters.query)}" placeholder="Model, chassis or make…" autocomplete="off" spellcheck="false" enterkeyhint="search">
        </label>
        <label>${icon("filter")} <span>Manufacturer</span>
          <select id="maker-filter" name="make">
            <option value="">All manufacturers</option>
            ${makers.map(make => `<option value="${escapeHtml(make)}" ${carFilters.make === make ? "selected" : ""}>${escapeHtml(make)}</option>`).join("")}
          </select>
        </label>
        <label>${icon("drive")} <span>Drivetrain</span>
          <select id="drive-filter" name="drive">
            <option value="">All drivetrains</option>
            ${drives.map(drive => `<option value="${escapeHtml(drive)}" ${carFilters.drive === drive ? "selected" : ""}>${drive === "unknown" ? "Unspecified" : escapeHtml(drive)}</option>`).join("")}
          </select>
        </label>
      </div>
      <div id="car-list"></div>
      ${roster?.sources?.length ? `<div class="detail-source roster-sources">
        ${roster.sources.map(([label, url]) => linkOut(url, escapeHtml(label))).join("")}
      </div>` : ""}
    </div>`;
  }

  function carName(car) {
    return `<strong>${escapeHtml(car.label || car.model)}</strong>${car.label && car.label !== car.model ? `<small>${escapeHtml(car.model)}</small>` : ""}`;
  }

  function drivetrain(car) {
    return `<span class="drive-label" ${car.drive && driveNames[car.drive] ? `title="${escapeHtml(driveNames[car.drive])}"` : ""}>${icon("drive")} ${escapeHtml(car.drive || "Unspecified")}</span>`;
  }

  function initializeCarDatabase() {
    carIndex = window.afterburnCarIndex.index(catalog, vehicleRosters);
    const makers = [...new Set(carIndex.map(car => car.make))];
    const rosterCount = catalog.filter(game => rosterCars(game).length).length;
    databasePage.querySelector("#database-summary").textContent =
      `${carIndex.length.toLocaleString("en-US")} vehicle entries across ${rosterCount} games. Open a vehicle to see its documented appearances.`;
    databaseMake.insertAdjacentHTML("beforeend", makers.map(make =>
      `<option value="${escapeHtml(make)}">${escapeHtml(make)}</option>`).join(""));
    databasePlatform.insertAdjacentHTML("beforeend", Object.entries(platforms).map(([code, { name }]) =>
      `<option value="${code}">${escapeHtml(name)}</option>`).join(""));
  }

  function databaseCar(car, games) {
    const photo = carPhotos.resolve(car.photoCar);
    return `<details class="database-car">
      <summary>
        <span class="database-car-photo">${carThumbnail(car.photoCar)}</span>
        <span class="database-car-identity">${carManufacturer(car.make)}<strong>${escapeHtml(car.name)}</strong></span>
        <span class="database-game-count">${gameCount(games.length)}</span>${icon("chevron")}
      </summary>
      ${photo ? `<p class="database-photo-credit">${carPhotoCaption(photo)}</p>` : ""}
      <ul class="database-appearances">${games.map(({ game, models }) =>
        `<li><a href="#game/${game.slug}/cars">
          ${coverImage(game, "catalog-cover")}
          <span><span class="game-name-row"><strong>${escapeHtml(game.title)}</strong>${gameYear(game)}</span><small>${escapeHtml([...models].join(" · "))}</small></span>
          <span class="database-platform">${platformBadge(game.platform)}</span>
          ${icon("arrow")}
        </a></li>`).join("")}</ul>
    </details>`;
  }

  function readDatabaseFilters(query) {
    if (!carIndex) initializeCarDatabase();
    const params = new URLSearchParams(query);
    databaseSearch.value = params.get("q") ?? "";
    databaseMake.value = params.get("make") ?? "";
    databasePlatform.value = params.get("platform")?.toUpperCase() ?? "";
    for (const select of [databaseMake, databasePlatform]) if (select.selectedIndex < 0) select.value = "";
    carPage = (Number.parseInt(params.get("page"), 10) || 1) - 1;
    renderCarDatabase();
  }

  function updateDatabaseFilters(page = 0) {
    carPage = page;
    renderCarDatabase();
    const params = new URLSearchParams();
    if (databaseSearch.value) params.set("q", databaseSearch.value);
    if (databaseMake.value) params.set("make", databaseMake.value);
    if (databasePlatform.value) params.set("platform", databasePlatform.value.toLowerCase());
    if (carPage > 0) params.set("page", carPage + 1);
    replaceUrl(`#car-database${params.size ? `?${params}` : ""}`);
  }

  function renderCarDatabase() {
    const query = window.afterburnCarIndex.normalize(databaseSearch.value);
    const words = query ? query.split(" ") : [];
    const matches = [];
    for (const car of carIndex) {
      if (databaseMake.value && car.make !== databaseMake.value) continue;
      if (!words.every(word => [...car.terms].some(term => term.includes(word) || term.replaceAll(" ", "").includes(word)))) continue;
      const games = [...car.games.values()].filter(({ game }) => !databasePlatform.value || game.platform === databasePlatform.value);
      if (games.length) matches.push({ car, games });
    }
    const pages = Math.ceil(matches.length / databasePageSize);
    carPage = Math.max(0, Math.min(carPage, pages - 1));
    const start = carPage * databasePageSize;
    const visible = matches.slice(start, start + databasePageSize);
    databasePage.querySelector("#database-results").textContent =
      `${matches.length.toLocaleString("en-US")} ${matches.length === 1 ? "vehicle" : "vehicles"}`;
    databaseList.innerHTML = visible.length
      ? visible.map(({ car, games }) => databaseCar(car, games)).join("")
      : '<div class="database-empty"><p>No vehicles match these filters.</p><button type="button" data-clear-database>Clear filters</button></div>';
    if (visible.length === 1 && visible[0].games.length) databaseList.firstElementChild.open = true;
    databasePager.hidden = pages < 2;
    databasePager.querySelector("#database-page-number").textContent = `Page ${carPage + 1} of ${pages}`;
    databasePager.querySelector('[data-car-page="-1"]').disabled = carPage === 0;
    databasePager.querySelector('[data-car-page="1"]').disabled = carPage === pages - 1;
  }

  const garageIllustration = '<img src="assets/icons/car-icon.webp" width="960" height="640" alt="" decoding="async">';

  function carThumbnail(car) {
    const photo = carPhotos.resolve(car);
    return photo
      ? `<img class="car-photo" src="${photo.src}" width="640" height="400" alt="" loading="lazy" decoding="async">`
      : garageIllustration;
  }

  function carPhotoCaption(photo) {
    const license = photo.licenseUrl ? linkOut(photo.licenseUrl, escapeHtml(photo.license)) : escapeHtml(photo.license);
    return `<strong>${photo.representative ? "Representative photo: " : ""}${escapeHtml(photo.title)}</strong>
      <span>${linkOut(photo.source, escapeHtml(photo.author))} · ${license}</span>`;
  }

  function selectGarageCar(index) {
    selectedCar = index;
    for (const button of detail.querySelectorAll("[data-car-select]")) {
      button.setAttribute("aria-pressed", String(Number(button.dataset.carSelect) === selectedCar));
    }
    const stage = detail.querySelector("#garage-stage");
    const car = index === null ? undefined : rosterCars(activeGame)[index];
    stage.hidden = !car;
    if (!car) return;
    const photo = carPhotos.resolve(car);
    const display = stage.querySelector(".garage-display");
    display.classList.toggle("has-photo", Boolean(photo));
    display.innerHTML = photo
      ? `<img src="${photo.src}" width="640" height="400" alt="${escapeHtml(photo.title)}" decoding="async"><figcaption>${carPhotoCaption(photo)}</figcaption>`
      : `${garageIllustration}<figcaption>Vehicle illustration</figcaption>`;
    stage.querySelector(".garage-spec").innerHTML = `
        ${carManufacturer(car.make)}
        <h3>${escapeHtml(car.label || car.model)}</h3>
        ${car.label && car.label !== car.model ? `<p>${escapeHtml(car.model)}</p>` : ""}
        <dl><div><dt>Drivetrain</dt><dd>${drivetrain(car)}</dd></div></dl>`;
  }

  function renderGarage() {
    const list = detail.querySelector("#car-list");
    const roster = rosterCars(activeGame);
    const terms = normalize(carFilters.query).split(" ").filter(Boolean);
    const cars = [...roster.entries()].filter(([, car]) =>
      (!carFilters.make || carFilters.make === car.make) &&
      (!carFilters.drive || carFilters.drive === (car.drive || "unknown")) &&
      terms.every(term => normalize(`${car.make} ${car.model} ${car.label ?? ""}`).includes(term))
    );
    detail.querySelector("#car-results").textContent = `${cars.length} of ${roster.length} cataloged cars`;
    for (const button of detail.querySelectorAll("[data-car-view]")) {
      button.setAttribute("aria-pressed", String(button.dataset.carView === carView));
    }
    if (!cars.length) {
      selectGarageCar(null);
      list.innerHTML = roster.length
        ? '<div class="showroom-empty"><p>No cars match these filters.</p><button type="button" class="showroom-reset" data-reset-cars>Clear filters</button></div>'
        : '<div class="showroom-empty"><p>A vehicle list for this release is pending verification.</p></div>';
      return;
    }
    if (carView === "list") {
      list.innerHTML = `<table class="car-table">
        <thead><tr><th scope="col">Car</th><th scope="col">Manufacturer</th><th scope="col">Drivetrain</th></tr></thead>
        <tbody>${cars.map(([index, car]) => `<tr>
          <th scope="row"><button type="button" data-car-select="${index}"><span class="car-row-photo">${carThumbnail(car)}</span><span class="car-row-name">${carName(car)}</span>${icon("arrow")}</button></th>
          <td>${escapeHtml(car.make)}</td><td>${drivetrain(car)}</td>
        </tr>`).join("")}</tbody>
      </table>`;
    } else {
      list.innerHTML = `<ul class="showroom-grid">${cars.map(([index, car]) => `<li class="showroom-card">
        <button type="button" data-car-select="${index}">
          ${carManufacturer(car.make)}
          <span class="car-tile">${carThumbnail(car)}</span>
          <span class="car-tile-info">
          <span class="car-card-name">${carName(car)}</span>
          ${drivetrain(car)}
          </span>
        </button>
      </li>`).join("")}</ul>`;
    }
    selectGarageCar(cars.some(([index]) => index === selectedCar) ? selectedCar : cars[0][0]);
  }

  function tracks(game) {
    const courses = game.tracks.map(track => ({ track, map: courseMaps.resolve(track, game) }));
    const mapped = courses.filter(({ map }) => map);
    const pending = courses.filter(({ map }) => !map);
    return `${detailHeading("Tracks & routes", `${courses.length} cataloged ${courses.length === 1 ? "course or location" : "courses and locations"}${mapped.length ? ` · ${mapped.length} with diagrams` : ""}.`)}
      ${mapped.length ? `<div class="track-grid">
        ${mapped.map(({ track, map }) => {
          const source = map.source ? linkOut(map.source, map.kind === "Reference road" ? "Road reference" : "Layout reference") : "";
          return `<article class="track-card detail-panel">
            <div class="track-visual">
              <svg viewBox="0 0 280 152" role="img" aria-label="${escapeHtml(`${track.name} · ${map.kind}`)}">
                <path class="track-underlay" d="${map.path}"/><path class="track-outline" d="${map.path}"/>
                ${map.start ? `<circle class="track-start" cx="${map.start[0]}" cy="${map.start[1]}" r="4"/>` : ""}
              </svg>
            </div>
            <div class="track-card-copy"><h3>${escapeHtml(track.name)}</h3><p>${escapeHtml(track.type)} · ${escapeHtml(map.kind)}</p>${source}</div>
          </article>`;
        }).join("")}
      </div>` : ""}
      ${pending.length ? `<section class="track-inventory" aria-label="Courses awaiting diagrams">
        <h3>${icon("route")} Layouts pending</h3><ul>${pending.map(({ track }) =>
          `<li><strong>${escapeHtml(track.name)}</strong><span>${escapeHtml(track.type)}</span></li>`).join("")}</ul>
      </section>` : ""}
      ${courses.length ? "" : '<p class="empty-state">Track names for this release are pending verification.</p>'}
      ${game.trackSource || game.trackSources?.length ? `<div class="detail-source track-sources">${(game.trackSources ?? [["Track reference", game.trackSource]])
        .map(([name, url]) => linkOut(url, escapeHtml(name))).join("")}</div>` : ""}`;
  }

  function gameConfig(game) {
    const emulator = emulators[game.platform];
    return `${detailHeading("Emulator setup", `${emulator.name} · ${emulator.platform}`)}
      <div class="config-layout">
        <div class="detail-panel"><h3>${emulator.settings ? "Graphics presets" : "Setup guide"}</h3>
          ${emulator.settings ? `<p>${emulator.description}</p><p>Start at 1×. Switch to 2× if races run smoothly on your device.</p>${profileButtons(game)}` : ""}
          ${linkOut(emulator.site, `Open ${emulator.name} website`)}
        </div>
        <div class="detail-panel">${installSteps(emulator)}</div>
      </div>`;
  }

  function resourcesFor(game) {
    return gameResources[game.slug] ?? { saves: [], tools: [], serials: [] };
  }

  function platformHelp(game) {
    return platformResources[game.platform] ?? {
      importSteps: [],
      tools: [{ name: emulators[game.platform].name, type: "Setup guide", note: "Compatibility and controller setup for this platform.", url: emulators[game.platform].site }]
    };
  }

  function resourceCard({ name, type, note, url, action }, symbol) {
    return `<article class="resource-row">
      <span class="resource-symbol">${icon(symbol)}</span>
      <div class="resource-summary">
        <p class="resource-type">${escapeHtml(type)}</p>
        <h3>${escapeHtml(name)}</h3>
        <p class="resource-note">${escapeHtml(note)}</p>
      </div>
      ${linkOut(url, escapeHtml(action ?? "Open resource"))}
    </article>`;
  }

  function gameSaves(game) {
    const resources = resourcesFor(game);
    const { archive, importSteps } = platformHelp(game);
    const saves = resources.saves ?? [];
    const cards = saves.length
      ? `<div class="resource-list">${saves.map(save => resourceCard(save, "save")).join("")}</div>`
      : `<div class="detail-panel" data-reveal="rise">
          <p>A verified public save is unavailable for this title.</p>
          ${archive ? linkOut(archive, "Browse the platform save archive") : ""}
        </div>`;
    const serials = resources.serials.map(serial => `<code>${escapeHtml(serial)}</code>`).join("");
    return `${detailHeading("Saves", "Community memory-card and in-game save files. Match the region and release to your copy.")}
      ${cards}
      ${importSteps.length ? `<div class="detail-panel save-import">
        <h3>Import a save</h3>
        ${serials ? `<p class="save-serials"><span>Release IDs</span> ${serials}</p>` : ""}
        <ol class="profile-steps">${importSteps.map(step => `<li>${step}</li>`).join("")}</ol>
        <a class="source-link" href="#game/${game.slug}/tools">Open compatible tools ${icon("arrow")}</a>
      </div>` : ""}`;
  }

  function gameTools(game) {
    const { tools: compatibleTools } = platformHelp(game);
    const { tools: titleTools } = resourcesFor(game);
    const tools = titleTools.filter(tool => tool.kind !== "patch");
    const dedicated = tools.length
      ? `<div class="resource-group"><h3 data-reveal="left">Game resources</h3>
          <div class="resource-list">${tools.map(tool => resourceCard(tool, "tool")).join("")}</div>
        </div>`
      : "";
    return `${detailHeading("Tools", `Utilities and references for ${escapeHtml(game.title)}.`)}
      ${dedicated}
      <div class="resource-group">
        <h3 data-reveal="left">Compatible ${game.platform} utilities</h3>
        <div class="resource-list">${compatibleTools.map(tool => resourceCard(tool, "tool")).join("")}</div>
      </div>`;
  }

  function gamePatches(game) {
    const patches = resourcesFor(game).tools.filter(tool => tool.kind === "patch");
    return `${detailHeading("Patches", "Translations, graphics packs and community fixes. Check the release ID before applying a patch.")}
      ${patches.length
        ? `<div class="resource-list">${patches.map(patch => resourceCard(patch, "patch")).join("")}</div>`
        : '<div class="detail-panel" data-reveal="rise"><p>A title-specific patch is pending verification.</p></div>'}`;
  }

  function mediaItems(game) {
    const media = gameMedia[game.slug] ?? {};
    const shots = (media.screens ?? []).map((src, index) => ({
      src: `assets/screens/${src}`,
      preview: screenPreview(media, src),
      capture: media.captureDetails?.[index],
      label: `Screenshot ${index + 1}`
    }));
    if (media.video) {
      shots.push({
        src: media.video.poster ? `assets/screens/${media.video.poster}` : shots[0]?.src,
        label: "Gameplay video",
        video: media.video
      });
    }
    return shots;
  }

  function gameDescription(game) {
    const descriptionImages = mediaItems(game).filter(item => !item.video).slice(0, 3);
    const overview = game.overview ?? gameEditions[game.slug]?.overview;
    const details = gameDetails[game.slug] ?? {};
    const roster = vehicleRosters[game.slug];
    const total = rosterCars(game).length;
    const modes = game.modes ?? details.modes ?? [];
    const completion = details.completion;
    const { saves = [], tools } = resourcesFor(game);
    const setup = [...tools.filter(tool => tool.kind !== "patch"), ...platformHelp(game).tools];
    const patches = tools.filter(tool => tool.kind === "patch");
    return `<article class="game-description" aria-labelledby="game-about-title">
      <h2 id="game-about-title">About this game</h2>
      <p class="game-summary">${escapeHtml(game.description)}</p>
      ${overview ? `<p class="game-summary">${escapeHtml(overview)}</p>` : ""}
      <dl class="game-metrics">
        <div><dt>${icon("garage")} ${roster.complete ? "Cars in the roster" : "Cars cataloged"}</dt><dd>${total || "—"}</dd><a href="#game/${game.slug}/cars">Open car list ${icon("arrow")}</a></div>
        <div><dt>${icon("stopwatch")} Main story</dt><dd>${completion ? escapeHtml(completion.time) : "—"}</dd>
        ${completion ? linkOut(completion.source, "HowLongToBeat data") : `<span>${game.platform === "MAME" && !modes.includes("Story") ? "Arcade sessions" : "No verified estimate"}</span>`}</div>
      </dl>
      ${modes.length ? `<section class="game-mode-section" aria-labelledby="game-modes-title"><h3 id="game-modes-title">Game modes</h3><ul>
        ${modes.map(mode => `<li>${icon("gamepad")} ${escapeHtml(mode)}</li>`).join("")}</ul></section>` : ""}
      ${descriptionImages.length ? `<div class="profile-screens">
        ${descriptionImages.map((item, index) => `<button type="button" data-zoom-screenshot data-full-image="${escapeHtml(item.src)}" aria-label="Enlarge gameplay image ${index + 1}">
          <img src="${escapeHtml(item.preview)}" alt="${escapeHtml(`${game.title} · ${item.label}`)}" loading="lazy" decoding="async">
          ${icon("expand")}
        </button>`).join("")}
      </div>` : ""}
    </article>
    <div class="description-resources" role="group" aria-label="Game saves and patches">
      ${descriptionResources(game, "Game saves", "saves", saves, "save", "save", "saves")}
      ${descriptionResources(game, "Patches & tools", "patches", patches, "patch", "patch", "patches", setup.length)}
    </div>`;
  }

  function descriptionResources(game, title, tab, items, symbol, singular, plural, toolCount = 0) {
    const primaryLabel = tab === "saves" ? "View saves" : "View patches";
    const summary = items.length
      ? `${items.length} verified ${items.length === 1 ? singular : plural}`
      : `No verified ${plural} listed for this release.`;
    return `<section class="description-resource" aria-label="${title}">
      <div class="resource-emblem">${icon(symbol)}</div>
      <div class="description-resource-heading">
        <h2>${title}</h2>
        <p>${summary}</p>
        ${items.length ? `<ul class="resource-highlights">${items.slice(0, 2).map(item =>
          `<li>${linkOut(item.url, escapeHtml(item.name))}</li>`).join("")}</ul>` : ""}
      </div>
      <div class="resource-actions">
        ${tab === "patches" && toolCount ? `<a class="resource-tools" href="#game/${game.slug}/tools">Tools <b>${toolCount}</b></a>` : ""}
        <a class="action action-primary" href="#game/${game.slug}/${tab}">${primaryLabel} ${icon("arrow")}</a>
      </div>
    </section>`;
  }

  function editionLanguages(game) {
    const edition = gameEditions[game.slug] ?? game;
    return `<section class="edition-languages" aria-labelledby="languages-title">
      <h2 id="languages-title">${icon("book")} Release languages</h2>
      <dl>${(edition?.releases ?? []).map(([region, languages]) =>
        `<div><dt>${escapeHtml(region)}</dt><dd>${escapeHtml(languages)}</dd></div>`).join("")}
      </dl>
      ${edition?.source ? linkOut(edition.source, "Release reference") : ""}
    </section>`;
  }

  function gameProfile(game) {
    const media = gameMedia[game.slug] ?? {};
    const items = mediaItems(game);
    const date = media.date
      ? new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(media.date))
      : game.year;
    const facts = [
      [platformIcons[game.platform], "Platform", emulators[game.platform].platform],
      ["calendar", "Released", date],
      ["flag", "Race style", game.style],
      ["tool", "Developer", media.developer],
      ["stack", "Publisher", media.publisher]
    ].filter(([, , value]) => value);
    return `<div class="game-overview">
      <section class="media-gallery" aria-label="Game media" data-reveal="rise">
        <div class="media-heading">${icon("photo")} <h2>Screenshots &amp; video</h2>
          <div class="gallery-arrows">
            <span id="media-position"></span>
            <button class="round-control" type="button" data-gallery-step="-1" aria-label="Previous media">${icon("back")}</button>
            <button class="round-control" type="button" data-gallery-step="1" aria-label="Next media">${icon("arrow")}</button>
          </div>
        </div>
        <div class="media-stage" id="media-stage"></div>
        <div class="media-thumbnails" role="group" aria-label="Choose a screenshot or video">
          ${items.map((item, index) => `<button type="button" class="media-thumb" data-media-index="${index}" aria-label="${item.label}" aria-pressed="${index === 0}">
            <img src="${escapeHtml(item.preview ?? item.src)}" alt="" loading="lazy" decoding="async">
            ${item.video ? `<span class="thumb-play">${icon("play")}</span>` : ""}
          </button>`).join("")}
        </div>
        <div class="media-credit">
          <span id="media-caption" aria-live="polite"></span><span class="media-size" id="media-size"></span><span id="media-source"></span>
          ${media.video ? linkOut(`https://www.youtube.com/watch?v=${media.video.id}`, "YouTube") : ""}
        </div>
      </section>
      <aside class="game-profile" aria-label="Game information" data-reveal="rise">
        <div class="profile-identity">
          <div class="profile-box">
            ${coverImage(game, "profile-cover", `Box art for ${game.title}`)}
            ${media.cover ? linkOut(media.cover.source, escapeHtml(`Cover source · ${media.cover.region}`)) : ""}
          </div>
          <div class="profile-overview"><p>${escapeHtml(game.description)}</p>${genreTags(game.style)}</div>
          <dl class="profile-facts">${facts.map(([symbol, label, value]) => `<div>
            ${icon(symbol)}<dt>${label}</dt><dd>${escapeHtml(value)}</dd>
          </div>`).join("")}</dl>
        </div>
        ${editionLanguages(game)}
      </aside>
    </div>`;
  }

  function renderMedia(index, play = false) {
    const items = mediaItems(activeGame);
    const stage = detail.querySelector("#media-stage");
    const item = items[index];
    if (!item) {
      stage.innerHTML = '<p class="empty-state">Gameplay media is unavailable for this release.</p>';
      return;
    }
    activeMediaIndex = index;
    const thumbs = detail.querySelectorAll("[data-media-index]");
    for (const thumb of thumbs) {
      thumb.setAttribute("aria-pressed", String(Number(thumb.dataset.mediaIndex) === index));
    }
    const strip = thumbs[index]?.parentElement;
    if (strip) {
      const bounds = strip.getBoundingClientRect();
      const current = thumbs[index].getBoundingClientRect();
      if (current.right > bounds.right) strip.scrollLeft += current.right - bounds.right + 8;
      if (current.left < bounds.left) strip.scrollLeft -= bounds.left - current.left + 8;
    }
    detail.querySelector("#media-position").textContent = `${index + 1} / ${items.length}`;
    detail.querySelector("#media-caption").innerHTML = `${icon(item.video ? "play" : "photo")} ${escapeHtml(item.video ? item.video.title : item.label)}`;
    const capture = item.capture;
    const media = gameMedia[activeGame.slug] ?? {};
    detail.querySelector("#media-size").textContent = capture
      ? `${capture.width} × ${capture.height} source${capture.height < 720 ? " · upscaled" : ""}${capture.still ? " · video still" : ""}`
      : "";
    const source = item.video ? null : capture?.source ?? media.source;
    const credit = capture?.credit ?? media.credit ?? "Screenshot source";
    detail.querySelector("#media-source").innerHTML = source ? linkOut(source, escapeHtml(credit)) : "";
    if (item.video) {
      const { id, title } = item.video;
      const url = `https://www.youtube.com/watch?v=${id}`;
      if (play && location.protocol !== "file:") {
        stage.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1"
          title="${escapeHtml(title)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      } else {
        const action = location.protocol === "file:"
          ? `<a class="media-play" href="${url}" target="_blank" rel="noopener">${icon("play")} Watch on YouTube</a>`
          : `<button class="media-play" type="button" data-play-video>${icon("play")} Play gameplay video</button>`;
        const poster = item.src ? `<img src="${escapeHtml(item.src)}" alt="" decoding="async">` : "";
        stage.innerHTML = `<div class="video-preview">${poster}${action}</div>`;
      }
    } else {
      stage.innerHTML = `<button type="button" class="screenshot-frame" data-zoom-screenshot aria-label="Enlarge ${item.label.toLowerCase()}">
        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(`${activeGame.title} · ${item.label}`)}" decoding="async">
        <span class="stage-expand">${icon("expand")}</span>
      </button>`;
    }
  }

  function renderDetail(game, tab) {
    const view = { description: gameDescription, cars: garage, tracks, emulator: gameConfig, saves: gameSaves, patches: gamePatches, tools: gameTools }[tab];
    const { saves, tools } = resourcesFor(game);
    const patchCount = tools.filter(tool => tool.kind === "patch").length;
    const counts = {
      cars: rosterCars(game).length,
      tracks: game.tracks.length,
      emulator: emulators[game.platform].settings ? 2 : 0,
      saves: saves?.length ?? 0,
      patches: patchCount,
      tools: tools.length - patchCount + platformHelp(game).tools.length
    };
    const titleChanged = activeGame !== game;
    if (titleChanged) {
      carFilters.query = "";
      carFilters.make = "";
      carFilters.drive = "";
      selectedCar = null;
      const franchise = series.find(item => item.test(game));
      detail.innerHTML = `<header class="game-heading">
          <a class="detail-back" href="#games">${icon("back")} Game library</a>
          <div class="game-heading-row">
            <h1 id="detail-title" tabindex="-1" translate="no">${escapeHtml(game.title)}</h1>
            <div class="game-heading-actions">${platformBadge(game.platform)}${favoriteButton(game)}</div>
          </div>
          ${franchise ? `<a class="text-action detail-series-link" href="#series/${franchise.id}">${escapeHtml(franchise.title)} series ${icon("arrow")}</a>` : ""}
        </header>
        ${gameProfile(game)}
        <nav class="game-tabs" aria-label="Game details"></nav>
        <section id="game-tab-content" aria-label="Selected game section"></section>`;
    }
    detail.querySelector(".game-tabs").innerHTML = Object.entries(tabLabels).map(([key, [label, symbol]]) =>
      `<a href="#game/${game.slug}/${key}" ${key === tab ? 'aria-current="page"' : ""}>${icon(symbol)}<span>${label}</span>
        ${key === "description" ? "" : `<span class="tab-count">${counts[key]}</span>`}</a>`
    ).join("");
    detail.querySelector("#game-tab-content").innerHTML = view(game);
    activeGame = game;
    activeTab = tab;
    if (titleChanged) renderMedia(0);
    if (tab === "cars") renderGarage();
  }

  function setNav(section) {
    for (const link of document.querySelectorAll(".site-nav a, .menu-nav a, .header-favorites")) {
      if (link.hash === `#${section}`) {
        link.setAttribute("aria-current", ["home", "games", "car-database", "playlists", "favorites"].includes(section) ? "page" : "location");
      }
      else link.removeAttribute("aria-current");
    }
  }

  function route(focusHeading = false) {
    stopCardPreview();
    if (mediaDialog.open) mediaDialog.close();
    const returnTop = enterHistoryEntry();
    const placeScroll = () => window.scrollTo({ top: returnTop ?? 0, behavior: "instant" });
    const [hash, query] = location.hash.slice(1).split("?");
    const [routeName, slug, tab = "description"] = hash.split("/");
    const previousSeries = routeName === "playlists" && slug?.startsWith("series-") ? slug.slice(7) : "";
    const seriesId = routeName === "series" ? slug : previousSeries;
    const nextPage = hash.startsWith("game/") ? detail
      : routeName === "games" ? gamesPage
      : routeName === "game-series" || seriesId ? seriesPage
      : routeName === "car-database" ? databasePage
      : routeName === "playlists" ? playlistsPage
      : routeName === "favorites" ? favoritesPage : home;
    const pageChanged = nextPage.hidden;
    for (const page of [home, gamesPage, databasePage, playlistsPage, favoritesPage, seriesPage, detail]) page.hidden = page !== nextPage;
    if (home.hidden) spotlightHovered = false;
    scheduleSpotlight();
    scheduleSeries();

    if (nextPage === detail) {
      const game = bySlug.get(slug);
      const entering = pageChanged || activeGame !== game;
      setNav("games");
      if (game) {
        const nextTab = Object.hasOwn(tabLabels, tab) ? tab : "description";
        if (entering || activeTab !== nextTab) renderDetail(game, nextTab);
        document.title = `${game.title} — Afterburn`;
        if (entering) detail.querySelector("h1").focus({ preventScroll: true });
        else {
          const current = detail.querySelector(".game-tabs [aria-current]");
          current?.focus({ preventScroll: true });
          if (current && current.getBoundingClientRect().top < document.querySelector(".app-header").offsetHeight) {
            current.scrollIntoView({ block: "start", behavior: "instant" });
          }
        }
      } else {
        activeGame = null;
        detail.innerHTML = `<div class="empty-state"><h1>Game unavailable</h1><p>This game is outside the archive.</p>
          <a class="action action-glass detail-source" href="#games">${icon("back")} Back to the library</a></div>`;
        document.title = "Game unavailable — Afterburn";
      }
      if (entering) placeScroll();
      return;
    }
    activeGame = null;
    if (nextPage === databasePage) {
      readDatabaseFilters(query);
      setNav("car-database");
      document.title = "Car Database — Afterburn";
      if (pageChanged) {
        if (focusHeading) document.getElementById("car-database-title").focus({ preventScroll: true });
        placeScroll();
      }
      return;
    }
    if (nextPage === playlistsPage) {
      renderPlaylists(slug, query);
      setNav("playlists");
      const heading = document.getElementById("playlists-title");
      document.title = `${heading.textContent} — Afterburn Playlists`;
      if (focusHeading) heading.focus({ preventScroll: true });
      placeScroll();
      return;
    }
    if (nextPage === seriesPage) {
      const item = series.find(entry => entry.id === seriesId);
      if (previousSeries && item) replaceUrl(`#series/${item.id}`);
      renderSeriesPage(item);
      setNav("home");
      document.title = `${item?.title ?? "Game series"} — Afterburn`;
      if (focusHeading) seriesPage.querySelector("h1").focus({ preventScroll: true });
      placeScroll();
      return;
    }
    if (nextPage === favoritesPage) {
      document.title = "Favorites — Afterburn";
      setNav("favorites");
      if (pageChanged) {
        if (focusHeading) document.getElementById("favorites-title").focus({ preventScroll: true });
        placeScroll();
      }
      return;
    }
    if (nextPage === gamesPage) {
      readLibraryFilters(slug?.toUpperCase(), query);
      document.title = "Game Library — Afterburn";
      setNav("games");
      if (pageChanged) {
        if (focusHeading) document.getElementById("games-title").focus({ preventScroll: true });
        placeScroll();
      }
      return;
    }

    document.title = "Afterburn — Arcade Racing Archive";
    setNav(hash === "platforms" ? "platforms" : "home");
    const behavior = pageChanged ? "instant" : "auto";
    if (returnTop !== null) {
      placeScroll();
    } else if (homeSections.includes(hash)) {
      document.getElementById(hash).scrollIntoView({ behavior });
    } else if (pageChanged || hash === "home") {
      window.scrollTo({ top: 0, behavior });
    }
  }

  function focusSearch() {
    if (gamesPage.hidden) {
      history.pushState(null, "", "#games");
      route();
    }
    search.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }

  function updateRotationButton(button, playing, name) {
    const label = `${playing ? "Pause" : "Play"} ${name}`;
    button.setAttribute("aria-label", label);
    button.title = label;
    button.innerHTML = icon(playing ? "pause" : "play");
  }

  function initializeSpotlight() {
    spotlightSlide.innerHTML = spotlightGames.map(spotlightPanel).join("");
    updateRotationButton(spotlightToggle, spotlightPlaying, "featured games");
    spotlightToggle.addEventListener("click", () => {
      spotlightPlaying = !spotlightPlaying;
      updateRotationButton(spotlightToggle, spotlightPlaying, "featured games");
      scheduleSpotlight();
    });
    spotlightStack.innerHTML = [-2, -1, 1, 2].map(step =>
      `<button class="spotlight-side" type="button" data-spotlight-step="${step}"></button>`
    ).join("");
    spotlight.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse") return;
      spotlightHovered = true;
      scheduleSpotlight();
    });
    spotlight.addEventListener("pointerleave", event => {
      if (event.pointerType !== "mouse") return;
      spotlightHovered = false;
      scheduleSpotlight();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        spotlightInView = entry.isIntersecting;
        scheduleSpotlight();
      }).observe(spotlightSlide);
    }
    document.addEventListener("visibilitychange", scheduleSpotlight);
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) {
        spotlightPlaying = seriesPlaying = false;
        updateRotationButton(spotlightToggle, false, "featured games");
        updateRotationButton(seriesToggle, false, "series rotation");
        scheduleSeries();
        for (const animation of spotlight.getAnimations?.({ subtree: true }) ?? []) animation.cancel();
        spotlightSlide.querySelector(".spotlight-leaving")?.classList.remove("spotlight-leaving");
        for (const button of spotlightStack.children) {
          while (button.children.length > 1) button.firstElementChild.remove();
        }
      }
      scheduleSpotlight();
    });
    spotlight.addEventListener("focusin", scheduleSpotlight);
    spotlight.addEventListener("focusout", () => queueMicrotask(scheduleSpotlight));
    spotlightDots.innerHTML = spotlightGames.map((game, position) =>
      `<button type="button" data-spotlight-index="${position}" aria-label="Show ${escapeHtml(game.title)}"></button>`
    ).join("");
    spotlight.addEventListener("click", event => {
      const button = event.target.closest("[data-spotlight-index], [data-spotlight-step]");
      if (!button) return;
      const { spotlightIndex: index, spotlightStep: step } = button.dataset;
      renderSpotlight(step ? spotlightIndex + Number(step) : Number(index));
      if (!button.isConnected && event.detail === 0) spotlightSlide.querySelector(".action").focus();
    });
    spotlight.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      renderSpotlight(spotlightIndex + (event.key === "ArrowLeft" ? -1 : 1));
    });
    renderSpotlight();
  }

  detail.addEventListener("change", event => {
    const key = { "maker-filter": "make", "drive-filter": "drive" }[event.target.id];
    if (key) {
      carFilters[key] = event.target.value;
      renderGarage();
    }
  });
  detail.addEventListener("input", event => {
    if (event.target.id !== "garage-search") return;
    carFilters.query = event.target.value;
    renderGarage();
  });
  detail.addEventListener("click", event => {
    const control = event.target.closest("button");
    if (!control) return;
    const { carView: view, carSelect, mediaIndex, galleryStep } = control.dataset;
    if (view) {
      carView = view;
      try { localStorage.setItem("afterburn-car-view", view); } catch {}
      renderGarage();
    } else if (carSelect !== undefined) {
      selectGarageCar(Number(carSelect));
    } else if (control.matches("[data-reset-cars]")) {
      carFilters.query = detail.querySelector("#garage-search").value = "";
      carFilters.make = detail.querySelector("#maker-filter").value = "";
      carFilters.drive = detail.querySelector("#drive-filter").value = "";
      renderGarage();
      detail.querySelector("#garage-search").focus();
    } else if (mediaIndex !== undefined) {
      renderMedia(Number(mediaIndex));
    } else if (galleryStep) {
      const count = mediaItems(activeGame).length;
      if (count) renderMedia((activeMediaIndex + Number(galleryStep) + count) % count);
    } else if (control.matches("[data-play-video]")) {
      renderMedia(activeMediaIndex, true);
      detail.querySelector("#media-stage iframe").focus();
    } else if (control.matches("[data-zoom-screenshot]")) {
      const image = control.querySelector("img");
      const enlarged = mediaDialog.querySelector("img") ?? new Image();
      enlarged.src = control.dataset.fullImage || image.src;
      enlarged.alt = image.alt;
      mediaDialog.append(enlarged);
      mediaDialog.showModal();
    }
  });
  detail.addEventListener("keydown", event => {
    const button = event.target.closest("[data-media-index]");
    if (!button || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const buttons = [...detail.querySelectorAll("[data-media-index]")];
    const step = event.key === "ArrowLeft" ? -1 : 1;
    const index = (buttons.indexOf(button) + step + buttons.length) % buttons.length;
    renderMedia(index);
    buttons[index].focus();
  });
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-preset]");
    if (!button) return;
    const game = bySlug.get(button.dataset.preset);
    if (game) downloadPreset(game, Number(button.dataset.scale));
  });
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-favorite]");
    if (!button) return;
    const { favorite: slug } = button.dataset;
    const selected = !favorites.has(slug);
    if (selected) favorites.add(slug);
    else favorites.delete(slug);
    saveGameList("afterburn-favorites", [...favorites]);
    if (favoriteGrid.contains(button)) stopCardPreview();
    renderFavorites();
    for (const control of document.querySelectorAll(`[data-favorite="${slug}"]`)) {
      control.setAttribute("aria-pressed", String(selected));
    }
    if (!button.isConnected) document.getElementById("favorites-title").focus({ preventScroll: true });
  });
  document.querySelector("#footer-stats").innerHTML = [
    [catalog.length, "Games"], [series.length, "Series"], [Object.keys(platforms).length, "Platforms"]
  ].map(([count, label]) => `<div><dt>${label}</dt><dd>${count}</dd></div>`).join("");
  document.querySelector(".footer-top").addEventListener("click", () => window.scrollTo({ top: 0 }));
  databasePage.querySelector("form").addEventListener("submit", event => event.preventDefault());
  databaseSearch.addEventListener("input", () => updateDatabaseFilters());
  databasePage.addEventListener("change", event => {
    if (event.target.tagName !== "SELECT") return;
    updateDatabaseFilters();
  });
  databasePage.addEventListener("click", event => {
    const page = event.target.closest("[data-car-page]");
    if (page) {
      updateDatabaseFilters(carPage + Number(page.dataset.carPage));
      databaseList.querySelector("summary")?.focus({ preventScroll: true });
      databaseList.scrollIntoView({ block: "start" });
    }
    if (event.target.closest("[data-clear-database]")) {
      databaseSearch.value = databaseMake.value = databasePlatform.value = "";
      updateDatabaseFilters();
      databaseSearch.focus();
    }
  });
  mediaDialog.addEventListener("click", event => {
    if (event.target === mediaDialog) mediaDialog.close();
  });
  const headerMenu = document.querySelector(".header-resources");
  headerMenu.addEventListener("click", event => {
    if (event.target.closest("a")) headerMenu.open = false;
  });
  headerMenu.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !headerMenu.open) return;
    headerMenu.open = false;
    headerMenu.querySelector("summary").focus();
  });
  document.addEventListener("pointerdown", event => {
    if (!headerMenu.contains(event.target)) headerMenu.open = false;
  });
  playlistBrowser.addEventListener("click", event => {
    const button = event.target.closest("[data-playlist-group]");
    if (!button) return;
    playlistGroup = button.dataset.playlistGroup;
    renderPlaylists();
    replaceUrl(`#playlists?${new URLSearchParams({ group: playlistGroup })}`);
    [...playlistBrowser.querySelectorAll("button")].find(control => control.dataset.playlistGroup === playlistGroup)?.focus();
  });
  document.querySelector(".skip-link").addEventListener("click", event => {
    event.preventDefault();
    const main = document.querySelector("#main-content");
    main.focus({ preventScroll: true });
    main.scrollIntoView();
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "/" || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || mediaDialog.open) return;
    if (event.target.closest("input, textarea, select, [contenteditable]")) return;
    event.preventDefault();
    focusSearch();
  });
  history.scrollRestoration = "manual";
  const rememberScroll = () => scrollPositions.set(historyEntry, window.scrollY);
  window.addEventListener("scroll", rememberScroll, { passive: true });
  document.addEventListener("click", rememberScroll, { capture: true });
  window.addEventListener("pagehide", () => {
    try { sessionStorage.setItem("afterburn-scroll", JSON.stringify([...scrollPositions].slice(-60))); } catch {}
  });
  window.addEventListener("hashchange", () => route(true));
  window.addEventListener("blur", stopCardPreview);
  initializeLibrary();
  renderHomeExtras();
  initializeDiscovery();
  initializeSpotlight();
  renderFavorites();
  bindCardPreviews(grid);
  bindCardPreviews(featuredGrid);
  bindCardPreviews(favoriteGrid);
  route();
})();
