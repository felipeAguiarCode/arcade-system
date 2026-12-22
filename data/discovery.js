window.afterburnDiscovery = {
  platforms: {
    PS1: { name: "PlayStation", icon: "ps", showcase: "racing-lagoon", era: "1990s" },
    PS2: { name: "PlayStation 2", icon: "ps", showcase: "tokyo-xtreme-racer-3", era: "2000s" },
    PSP: { name: "PlayStation Portable", icon: "handheld", showcase: "initial-d-street-stage", era: "2000s" },
    SNES: { name: "Super Nintendo", icon: "snes", showcase: "shutokou-battle-94", era: "1990s",
      emulator: "Snes9x", site: "https://github.com/snes9xgit/snes9x", steps: ["Assign your controller under Input Configuration.", "Use the original aspect ratio and test a race before enabling filters."] },
    DREAMCAST: { name: "Dreamcast", icon: "dreamcast", showcase: "tokyo-xtreme-racer-2", era: "1990s–2000s",
      emulator: "Flycast", site: "https://github.com/flyinghead/flycast", steps: ["Bind digital and analog controls in Settings.", "Start at native resolution to check frame pacing, then adjust per game."] },
    PSVITA: { name: "PlayStation Vita", icon: "vita", showcase: "need-for-speed-most-wanted-vita", era: "2010s",
      emulator: "Vita3K", site: "https://vita3k.org/compatibility.html", steps: ["Look up the game's title ID on the compatibility list.", "Check input and renderer behavior in a race before adjusting graphics settings."] },
    MAME: { name: "Arcade · MAME", icon: "arcade", showcase: "out-run", era: "Arcade",
      emulator: "MAME", site: "https://docs.mamedev.org/usingmame/ui.html", steps: ["Open Input Settings and map coin, start, steering and pedals for the machine.", "Check wheel range and center calibration in the machine settings."] },
    TEKNOPARROT: { name: "Arcade · TeknoParrot", icon: "teknoparrot", showcase: "wangan-midnight-maximum-tune-3dx-plus", era: "Arcade",
      emulator: "TeknoParrot", site: "https://teknoparrot.com/en/Compatibility", steps: ["Open the compatibility listing and select the profile for your exact arcade revision.", "Configure steering, gas and brake in the title's controller settings."] }
  },
  categories: ["wangan", "touge", "street", "drift", "arcade-circuits", "rally"],
  collections: [
    { id: "wangan", group: "Race style", title: "Highway Street Racing", desc: "Expressway duels and midnight traffic.", icon: "road", art: "expressway", test: game => /highway/i.test(game.style) },
    { id: "touge", group: "Race style", title: "Touge", desc: "Hairpins and head-to-head runs on mountain passes.", icon: "mountain", art: "mountain", test: game => /touge/i.test(game.style) },
    { id: "street", group: "Race style", title: "Street racing", desc: "City routes, rivals and tuned road cars.", icon: "route", art: "city", test: game => /street|urban|tuning|jdm/i.test(game.style.replace(/Highway Street Racing/i, "")) },
    { id: "drag", group: "Race style", title: "Drag racing", desc: "Standing starts and the shortest route to the finish.", icon: "finish", art: "drag", test: game => /drag/i.test(game.style) },
    { id: "drift", group: "Driving", title: "Drift sessions", desc: "Judged runs, tandem battles and arcade drift.", icon: "drift", art: "drift", test: game => /drift/i.test(game.style) || game.modes?.some(mode => /drift/i.test(mode)) },
    { id: "arcade-circuits", group: "Driving", title: "Circuit racing", desc: "Lap races, closed courses and track-focused arcade games.", icon: "flag", art: "circuit", test: game => /circuit|autódrom|contact/i.test(game.style) || game.modes?.includes("Circuit") || game.tracks.some(track => /circuit/i.test(track.type)) },
    { id: "rally", group: "Driving", title: "Rally stages", desc: "Loose surfaces, snow and point-to-point courses.", icon: "mountain", art: "coast", test: game => /rally/i.test(game.style) },
    ...[1980, 1990, 2000, 2010, 2020].map((year, index) => ({
      id: `${year}s`, group: "Decades", title: `${year}s`, desc: ["Checkpoint runs and the first highway pursuits.", "16-bit racers, early 3D and the first Shutokou Battle games.", "The PS2 and PSP era of street racing.", "Handheld racers and later arcade cabinets.", "New revisions of arcade favorites."][index],
      icon: "calendar", art: ["coast", "circuit", "night-garage", "tunnel", "expressway"][index], test: game => game.year >= year && game.year < year + 10
    }))
  ],
  series: [
    { id: "tokyo-xtreme", title: "Tokyo Xtreme Racer", desc: "Follow Genki’s highway racing from the Super Famicom and Dreamcast to the PS2 and PSP.", test: game => /^(tokyo-xtreme-racer|tokyo-highway-battle|shutokou-battle|street-supremacy)/.test(game.slug) && !game.slug.includes("-drift") },
    { id: "need-for-speed", title: "Need for Speed", desc: "Explore Underground’s tuner years, the Most Wanted editions and the canyon battles of Carbon.", showcase: "need-for-speed-underground-2", test: game => game.slug.startsWith("need-for-speed") },
    { id: "initial-d", title: "Initial D", desc: "Follow the mountain-pass duels from early PlayStation adaptations to the arcade cabinets.", test: game => game.slug.startsWith("initial-d") },
    { id: "wangan-midnight", title: "Wangan Midnight", desc: "The Devil Z’s rivalry across home releases and Maximum Tune cabinets.", showcase: "wangan-midnight-maximum-tune-6rr", test: game => game.slug.startsWith("wangan-midnight") },
    { id: "kaido", title: "Kaidō Battle", desc: "Genki’s three PS2 mountain racers, from the first Kaidō Battle to Tōge no Densetsu.", test: game => game.slug.startsWith("kaido-battle") || game.slug.startsWith("tokyo-xtreme-racer-drift") },
    { id: "battle-gear", title: "Battle Gear", desc: "Taito’s Side by Side and Battle Gear games pair licensed cars with narrow mountain roads.", test: game => /^(battle-gear|side-by-side)/.test(game.slug) },
    { id: "ridge-racer", title: "Ridge Racer", desc: "Namco’s arcade drifting from the original cabinet to the PSP and Vita releases.", showcase: "ridge-racer-type-4", test: game => game.slug.startsWith("ridge-racer") },
    { id: "outrun", title: "OutRun", desc: "Ferraris, branching roads and the race to the next checkpoint.", test: game => /^out-?run/.test(game.slug) },
    { id: "sega-rally", title: "Sega Rally", desc: "Chase stage times across gravel, snow and tarmac.", test: game => game.slug.startsWith("sega-rally") },
    { id: "midnight-club", title: "Midnight Club", desc: "Open city streets, tuned cars and races through traffic after dark.", test: game => game.slug.startsWith("midnight-club") },
    { id: "touge-max", title: "Touge Max", desc: "Japanese mountain-pass racing from the first PlayStation to Touge 3 on PS2.", test: game => /^touge-(max|3)/.test(game.slug) },
    { id: "option-tuning", title: "Option Tuning Car Battle", desc: "A PlayStation trilogy centered on the Japanese tuning scene.", test: game => game.slug.startsWith("option-tuning-car-battle") },
    { id: "fast-and-furious", title: "The Fast and the Furious", desc: "Expressway pulls and mountain duels across the PS2 and PSP releases.", test: game => game.slug.startsWith("the-fast-and-the-furious") },
    { id: "d1-grand-prix", title: "D1 Grand Prix", desc: "Licensed D1 drivers and cars in judged drift runs and tandem battles.", test: game => game.slug.startsWith("d1-professional-drift") },
    { id: "zero4-champ", title: "Zero4 Champ", desc: "Explore the drag-racing entries and the Drift Champ spin-off.", test: game => /^(zero4-champ|drift-champ$)/.test(game.slug) }
  ]
};
