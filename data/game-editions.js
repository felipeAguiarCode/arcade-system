(() => {
  const japanese = ["Japan", "Japanese"];
  const japaneseAsia = ["Japan and Asia", "Japanese"];
  const englishNA = ["North America", "English"];
  const europeanFive = "English, French, German, Italian, Spanish";
  const europe = ["Europe", europeanFive];
  const europeanEnglish = ["Europe", "English"];
  const korean = ["South Korea", "Korean"];
  const australianPAL = ["Europe and Australia", europeanFive];
  const redump = platform =>
    `https://github.com/libretro/libretro-database/blob/master/metadat/redump/Sony%20-%20${platform}.dat`;
  const sources = {
    PS1: redump("PlayStation"),
    PS2: redump("PlayStation%202"),
    PSP: redump("PlayStation%20Portable")
  };

  const entries = {
    "tokyo-xtreme-racer-3": [[japaneseAsia, englishNA], "One career connects Tokyo, Nagoya and Osaka. Each area has rival teams and independent drivers, some of whom only appear under specific conditions.", "PS2"],
    "initial-d-special-stage": [[japaneseAsia], "The PlayStation 2 release includes a Story Mode based on the manga alongside the arcade-style race modes. Car choice and tuning affect how each pass drives.", "PS2"],
    "wangan-midnight-portable": [[japanese], "The PSP adaptation brings characters from the manga to high-speed duels on the Shuto Expressway.", "PSP"],
    "racing-lagoon": [[japaneseAsia], "Explore Yokohama between races and swap bodies, engines and chassis to build a car. Winning lets you claim parts from other drivers, so each encounter can change what is available for your next build.", "PS1"],
    "tokyo-xtreme-racer-drift-2": [[japanese, englishNA, ["Europe", "English, French, German"]], "Daytime contests and nighttime rival battles reward different setups. The game was released in Japan as Kaidō: Tōge no Densetsu and in Europe as Kaido Racer 2.", "PS2"],
    "street-supremacy": [[japanese, englishNA, europe], "Join a team and challenge rival crews for control of the expressway. Results influence both your team's territory and your position within it.", "PSP", "https://retroachievements.org/game/19427"],
    "tokyo-highway-battle": [[japanese, englishNA, europeanEnglish], "Earn money from highway duels to tune the car before taking on faster opponents. The Japanese release is part of the Drift King Shutokou Battle series.", "PS1"],
    "shutokou-battle-r": [[japaneseAsia], "Build for head-to-head runs across urban expressways. Rival battles and car upgrades carry the career through Osaka's road network.", "PS1"],
    "naniwa-wangan-battle": [[japanese], "Expressways share the route selection with Osaka streets and the Ura Rokko mountain pass. Many cars use fictional model names that hint at their real-world counterparts.", "PS1"],
    "c1-circuit": [[japanese], "The C1 loop is the centerpiece. Its layouts mix highway traffic and tight urban sections, and tuning helps prepare a car for both.", "PS1"],
    "initial-d": [[japanese], "The first PlayStation adaptation features early manga rivals and courses such as Akina, Usui and Myogi.", "PS1"],
    "side-by-side-special": [[japanese], "This PlayStation conversion brings together courses from both Taito arcade games, adds a set of original layouts and includes bonus vehicles alongside the licensed sports cars.", "PS1"],
    "wangan-midnight": [[japanese], "The PlayStation 2 adaptation follows the manga's expressway rivalry between cars such as the Devil Z and the Blackbird.", "PS2"],
    "tokyo-xtreme-racer-zero": [[japanese, englishNA, europeanEnglish], "Patrol Tokyo's expressways and flash your headlights to challenge rivals. Their Spirit Point meters drain when they fall behind or hit obstacles.", "PS2"],
    "tokyo-xtreme-racer-drift": [[japanese, englishNA, korean], "The first Kaidō Battle combines mountain duels with scored drift events. Its Japanese title names four of its mountain routes: Nikko, Haruna, Rokko and Hakone.", "PS2"],
    "kaido-battle-2-chain-reaction": [[japanese, korean, europe], "The sequel expands the original's pass racing and adds more rivals and vehicles. The European PlayStation 2 release uses the name Kaido Racer.", "PS2"],
    "racing-battle-c1-grand-prix": [[japanese], "One garage serves both expressway battles and closed-circuit events. Setup choices matter when switching between the two types of racing.", "PS2"],
    "battle-gear-2": [[japanese, europeanEnglish], "The PlayStation 2 conversion brings Taito's arcade pass races home. It was released in Europe under the title Tokyo Road Race.", "PS2", "https://coveofclassics.com/Games/GameReleaseDetails/85-tokyo-road-race-playstation-2-pal-5036675001009"],
    "battle-gear-3": [[japaneseAsia], "Taito's third Battle Gear combines downhill-style arcade layouts with licensed road cars and time-based competition.", "PS2"],
    "the-fast-and-the-furious-ps2": [[englishNA, europeanEnglish], "Tune cars for highway speed or controlled slides. The console release uses both expressway battles and mountain drifting to advance the career.", "PS2", "https://psxdatacenter.com/psx2/games2/SLES-54483.html"],
    "initial-d-street-stage": [[japaneseAsia], "The handheld game adapts Arcade Stage Ver. 3 and uses collectible cards as part of its customization and progression.", "PSP"],
    "the-fast-and-the-furious-psp": [[englishNA, europeanEnglish], "Cars can be tuned for the high-speed duels and mountain drift events inspired by Tokyo Drift.", "PSP", "https://renascene.com/psp/info/umd/1378"],
    "wangan-trial": [[japanese], "Two discs contain a career centered on high-speed road routes. Its garage uses in-game names such as S-30 Devil and FD-7.", "PS1"],
    "shutokou-battle-gaiden": [[japanese], "Released as Super Technic Challenge: Drift King e no Michi, this spin-off focuses on car control and timed driving at Tsukuba.", "PS1"],
    "touge-max-peak-performance": [[japaneseAsia, englishNA, europeanEnglish], "Drive short, technical courses and use braking and weight transfer to manage the corners. The PlayStation release was localized as Peak Performance.", "PS1"],
    "touge-max-2": [[japanese], "The Japanese sequel returns to narrow routes for close hillclimb and downhill battles.", "PS1"],
    "touge-max-g": [[japanese], "The last PlayStation Touge Max revisits tight mountain roads with a garage built around street and sports cars.", "PS1"],
    "option-tuning-car-battle": [[japanese], "The magazine tie-in brings Japanese tuning culture to PlayStation through street cars and setup choices.", "PS1"],
    "option-tuning-car-battle-2": [[japanese], "The second Option racer follows the series' formula of tuning road cars for short races instead of moving to a dedicated race-car garage.", "PS1"],
    "option-tuning-car-battle-spec-r": [[japanese], "Spec-R features builds from Japanese tuning shops alongside its road cars. The identities of several tuner variants are preserved in the game files.", "PS1"],
    "kattobi-tune": [[japanese], "Work on a car between events and take it back to the road. The career ties upgrades and race progress together.", "PS1"],
    "zero4-champ-doozy-j": [[japanese], "The title refers to the standing 400-meter sprint. Launch, shift timing and car selection matter on its straight-line courses.", "PS1"],
    "auto-modellista": [[japanese, englishNA, europe, korean], "Capcom's racer uses cel-shaded cars and effects inspired by manga. The North American and U.S.-Tuned editions have garage changes, so the regional version matters when comparing rosters.", "PS2"],
    "touge-3": [[japanese, europeanEnglish], "The PlayStation 2 entry in the Touge series pairs mountain roads with head-to-head races. Its European release was titled Road Rage 3.", "PS2", "https://retrobroker.com/en-GB/us/products/road-rage-3-play-station-2-ps2"],
    "drift-champ": [[japanese], "A PlayStation 2 spin-off in the Zero 4 Champ series, with drift runs taking the place of the earlier games' standing-start sprints.", "PS2"],
    "d1-professional-drift-grand-prix-series": [[japanese], "The D1 license brings cars and drivers from professional Japanese drifting to judged runs and tandem battles.", "PS2"],
    "d1-professional-drift-grand-prix-series-2005": [[japanese, englishNA], "The later D1 game updates the competition roster. The North American disc uses the shorter D1 Professional Drift Grand Prix Series title.", "PS2"],
    "midnight-club-3-dub-edition-remix": [[englishNA, australianPAL], "Remix adds Tokyo, new cars and extra events to the original game's San Diego, Atlanta and Detroit career.", "PS2"],
    "midnight-club-la-remix": [[japanese, englishNA, europe], "The PSP edition includes separate Los Angeles and Tokyo settings. This garage belongs to the handheld game.", "PSP"],
    "ridge-racer": [[japanese, ["Asia and South Korea", europeanFive], ["North America", europeanFive], australianPAL], "The PSP launch racer draws courses from earlier Ridge Racer titles and adds a nitrous system. Long drifts help build boost for the next straight.", "PSP"],
    "ridge-racer-2": [[japaneseAsia, ["Asia and South Korea (international edition)", europeanFive], australianPAL], "The sequel expands the course selection while retaining the handheld drift and nitrous handling.", "PSP"],
    "need-for-speed-carbon-own-the-city": [[japanese, englishNA, korean, ["Asia", "Languages unconfirmed"], ["Europe (ULES-00576)", "Languages unconfirmed"], ["Europe (ULES-00577)", `${europeanFive}, Dutch`]], "The PSP edition has its own story, set in Coast City. Recruit wingmen to help in street races and take over rival crews' territory.", "PSP"],
    "need-for-speed-underground-rivals": [[japanese, englishNA, korean, australianPAL], "Bring earned parts back to the garage between races. Rivals includes dedicated drag and drift events alongside circuit racing.", "PSP"],
    "juiced-2-hot-import-nights": [[englishNA, europe], "The PSP career moves through leagues with both races and drift events. The garage supports visual customization and performance upgrades.", "PSP"]
  };

  window.afterburnGameEditions = Object.fromEntries(
    Object.entries(entries).map(([slug, [releases, overview, platform, source]]) =>
      [slug, { releases, overview, source: source || sources[platform] }]
    )
  );
})();
