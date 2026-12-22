(() => {
  const apolloBase = "https://bucanero.github.io/apollo-saves";
  const gameFaqsArchive = "https://archive.org/download/gamefaqs_savegames";
  const platformArchive = platform => `${apolloBase}/${platform}/`;

  function gameFaqs(route, type, note) {
    return {
      name: "GameFAQs community saves",
      type,
      note,
      url: `https://gamefaqs.gamespot.com/${route}/saves`,
      action: "View save files"
    };
  }

  function apolloSave(platform, serial, file, name, type, note) {
    return {
      name,
      type,
      note,
      url: `${platformArchive(platform)}${serial}/${file}.zip`,
      action: "Download ZIP from Apollo"
    };
  }

  function archivedSave(platform, path, type, note) {
    return {
      name: "GameFAQs save archive",
      type,
      note,
      url: `${gameFaqsArchive}/${platform}_savegames.zip/${encodeURIComponent(path)}`,
      action: "Download save file"
    };
  }

  function tool(name, type, note, url) {
    return { name, type, note, url };
  }

  function patch(name, type, note, url) {
    return { ...tool(name, type, note, url), kind: "patch" };
  }

  function compatibility(page, note) {
    return tool("PCSX2 compatibility notes", "Emulator reference", note, `https://wiki.pcsx2.net/${page}`);
  }

  function genkiTools(note) {
    return tool("GUT Archive Tools", "Game data toolkit", note, "https://github.com/igorciz777/GUTArchiveTools#game-compatibility-table");
  }

  const platforms = {
    PS1: {
      archive: `${gameFaqsArchive}/ps_savegames.zip/`,
      importSteps: [
        "Back up your current virtual memory card. Confirm the release ID before choosing a download.",
        "Extract the archive if needed. Open the downloaded card or import the individual save in MemcardRex. Copy the game’s entry to a separate raw memory card image.",
        "In DuckStation, assign the new card to the game’s first slot and load it from the game menu."
      ],
      tools: [
        tool("MemcardRex", "Save manager · Windows", "Open DexDrive .gme files, inspect the saves they contain and copy an individual game entry into a raw PlayStation memory card.", "https://github.com/ShendoXT/memcardrex"),
        tool("DuckStation", "Emulator · desktop", "Use the game’s Memory Cards settings to assign a virtual card, then use the memory-card editor to manage its entries.", "https://github.com/stenzek/duckstation#features")
      ]
    },
    PS2: {
      archive: `${gameFaqsArchive}/ps2_savegames.zip/`,
      importSteps: [
        "Back up the card assigned to this game in PCSX2. Create a file-based memory card for imports if you use a folder card.",
        "Extract the archive if needed. Import the save package with a memory-card manager such as mymc, or attach the downloaded .ps2 card as a separate card.",
        "Assign the resulting card to slot 1 and load the save from the game menu."
      ],
      tools: [
        tool("mymc", "Save manager · desktop", "Manage PS2 card images and import supported Max Drive, CodeBreaker and SharkPort/X-Port saves.", "https://github.com/ps2dev/mymc"),
        tool("PCSX2 memory cards", "Emulator tool · desktop", "Create, attach and back up a file-based or folder memory card. The documentation explains both card types.", "https://pcsx2.net/docs/configuration/memcards/")
      ]
    },
    PSP: {
      archive: platformArchive("PSP"),
      importSteps: [
        "Close the game and back up its current save folder. Compare the downloaded folder’s title ID with your copy.",
        "Extract the ZIP. Place the whole game save folder containing PARAM.SFO in <code>PSP/SAVEDATA</code> inside the emulator’s memory stick folder.",
        "Check the entry in PPSSPP’s Savedata Manager, then load the save in the game."
      ],
      tools: [
        tool("PPSSPP Savedata Manager", "Emulator tool", "Inspect in-game save folders using Tools → Savedata Manager in PPSSPP.", "https://www.ppsspp.org/docs/settings/tools/"),
        tool("Apollo Save Tool", "Save manager · PSP hardware", "Manage saves and download community saves on a PSP running compatible custom firmware.", "https://github.com/bucanero/apollo-psp"),
        tool("PPSSPP memory stick folders", "Setup reference", "Locate the memory stick and PSP/SAVEDATA folder in a desktop install before copying a save.", "https://www.ppsspp.org/docs/getting-started/save-data-and-storage-windows/")
      ]
    }
  };

  const games = {
    "tokyo-highway-battle": {
      serials: ["SLUS-00229", "SLES-00413", "SLPS-00250"],
      tools: [
        tool("Tokyo Highway Battle practice resources", "Speedrun resources", "Check the community resources for current practice downloads and category-specific tools.", "https://www.speedrun.com/tokyo_highway_battle/resources")
      ]
    },
    "shutokou-battle-r": {
      serials: ["SLPS-00828"],
      tools: [tool("Shutokou Battle R disc reference", "PS1 release reference", "Identify the Japanese disc and review the documented controller layout and configuration notes.", "https://psxdatacenter.com/games/J/S/SLPS-00828.html")]
    },
    "naniwa-wangan-battle": {
      serials: ["SLPS-01206", "SLPS-02535"],
      tools: [tool("Race the Best release reference", "PS1 release reference", "Check the Japanese re-release serial, disc information and input mapping before importing a Japanese card.", "https://psxdatacenter.com/games/J/N/SLPS-02535.html")]
    },
    "c1-circuit": {
      serials: ["SLPS-00279"],
      tools: [tool("C1 Circuit disc reference", "PS1 release reference", "Check the original Japanese disc ID and review the game’s controls.", "https://psxdatacenter.com/games/J/C/SLPS-00279.html")]
    },
    "wangan-trial": {
      serials: ["SLPS-01213", "SLPS-01214"],
      tools: [tool("Wangan Trial disc reference", "PS1 release reference", "Identify the two Japanese discs and their serials when configuring a playlist or card.", "https://psxdatacenter.com/games/SLPS-01213.html")]
    },
    "shutokou-battle-gaiden": {
      serials: ["SLPS-00573"],
      tools: [tool("Super Technic Challenge disc reference", "PS1 release reference", "Check the Japanese release and its documented control layout.", "https://psxdatacenter.com/games/SLPS-00573.html")]
    },
    "racing-lagoon": {
      serials: ["SLPS-02038", "SCPS-45404"],
      saves: [
        archivedSave("ps", "Racing Lagoon/playstation-dexdrive-save-japan/23034.gme", "Japan · DexDrive .gme · SLPS-02038", "A final-night save with the parts collected and the maximum level."),
        gameFaqs("ps/575397-racing-lagoon", "Japan · DexDrive .gme", "Other Japanese memory-card saves include first-night and endgame inventories.")
      ],
      tools: [patch("Hilltop’s Racing Lagoon translation", "English patch · Japan", "The project’s patch and application instructions for Racing Lagoon.", "https://www.patreon.com/posts/racing-lagoon-58594184")]
    },
    "initial-d": {
      serials: ["SLPS-01793", "SLPS-91181"],
      saves: [archivedSave("ps", "Initial D/playstation-dexdrive-save-japan/20978.gme", "Japan · Raw memory card · SLPS-01793", "Completed save with cars and extra tracks unlocked. The archive uses a .gme extension for this raw card. Open a copy with the .mcr extension.")],
      tools: [patch("Initial D Korean translation", "Translation patch · SLPS-01793", "The patch author documents the compatible Japanese release and provides the Korean patch.", "https://hanmarus.tistory.com/m/140")]
    },
    "side-by-side-special": {
      serials: ["SLPS-01175"],
      tools: [tool("Side by Side Special archive", "Game reference", "Compare the original PlayStation release with the later Special 2000 edition and check its course and vehicle information.", "https://fmecha.github.io/battlegear/sidebs/sbss/")]
    },
    "touge-max-peak-performance": {
      serials: ["SLPS-00592", "SLUS-00400", "SLES-00727"],
      tools: [tool("Peak Performance setup reference", "PS1 release reference", "Check the North American disc ID and controller mapping for the localized release of Touge Max.", "https://www.psxdatacenter.com/games/U/P/SLUS-00400.html")]
    },
    "touge-max-2": {
      serials: ["SLPM-87093"],
      tools: [tool("Touge Max 2 unlock reference", "Game reference", "A game-specific list of unlocks for players working from a fresh memory card.", "https://www.trainerscity.com/en/psx/1241-Touge-Max-2")]
    },
    "touge-max-g": {
      serials: ["SLPS-02361"],
      tools: [tool("Touge Max G disc reference", "PS1 release reference", "Check the Japanese disc and the game’s documented controls.", "https://psxdatacenter.com/games/SLPS-02361.html")]
    },
    "option-tuning-car-battle": {
      serials: ["SLPS-01207", "SLPS-91037"],
      tools: [tool("Option Tuning Car Battle research", "Game modding reference · SLPS-01207", "The project documents the original game’s file structure, textures and data formats.", "https://jeevesgb.github.io/pages/option/option.html")]
    },
    "option-tuning-car-battle-2": {
      serials: ["SLPS-01857", "SLPS-02573"],
      saves: [gameFaqs("ps/575049-option-tuning-car-battle-2", "Japan · DexDrive .gme", "A Japanese memory card with Challenge mode cleared and the cars and difficulties unlocked.")],
      tools: [tool("Option Tuning Car Battle 2 research", "Modding reference", "File layout and game data notes for the second Option Tuning Car Battle.", "https://jeevesgb.github.io/pages/option/otcb2.html")]
    },
    "option-tuning-car-battle-spec-r": {
      serials: ["SLPS-02587", "SLPS-02951", "SLPM-87164"],
      saves: [gameFaqs("ps/577658-option-tuning-car-battle-spec-r", "Japan · DexDrive .gme", "Japanese uploads include a save with cars and tracks unlocked.")],
      tools: [tool("Spec-R game data reference", "Modding reference", "The project documents the Spec-R release’s game data and file structure.", "https://jeevesgb.github.io/pages/option/specr.html")]
    },
    "kattobi-tune": {
      serials: ["SLPS-01253", "SCPS-45227"],
      tools: [tool("Kattobi Tune setup reference", "PS1 release reference", "Confirm the Japanese release ID and consult its controller layout and emulation notes.", "https://psxdatacenter.com/games/J/K/SLPS-01253.html")]
    },
    "zero4-champ-doozy-j": {
      serials: ["SLPS-00755"],
      tools: [tool("DooZy-J Hacking Notes and Toolkit", "Game data toolkit", "The project documents the PlayStation game’s data and provides the original toolkit and source links.", "https://doozyj.megane-moe.com/")]
    },
    "wangan-midnight": {
      serials: ["SLPS-20185"],
      saves: [archivedSave("ps2", "Wangan Midnight/playstation2-max-drive-save-japan/27416.max", "Japan · Max Drive .max · SLPS-20185", "Mission mode cleared with some cars unlocked.")],
      tools: [compatibility("Wangan_Midnight", "Setup and release information for Genki’s Japanese PS2 edition.")]
    },
    "tokyo-xtreme-racer-zero": {
      serials: ["SLUS-20189", "SLPS-25028", "SLES-50115"],
      saves: [apolloSave("PS2", "SLUS20189", "00000001", "Tokyo Xtreme Racer Zero game data", "North America · PS2 save ZIP", "A game-data entry for the North American SLUS-20189 release.")],
      tools: [compatibility("Tokyo_Xtreme_Racer_Zero", "Check documented PCSX2 settings and release details before applying the graphics preset.")]
    },
    "tokyo-xtreme-racer-3": {
      serials: ["SLUS-20831", "SLPM-65308"],
      saves: [
        archivedSave("ps2", "Shutokou Battle 01/playstation2-max-drive-save-north-america/8715.max", "North America · Max Drive .max · SLUS-20831", "Completed North American save. The archive files it under the Japanese title."),
        gameFaqs("ps2/919121-tokyo-xtreme-racer-3", "North America / Japan · PS2 saves", "Multiple saves include unlocked cars, rival progress and Japanese X-Port entries.")
      ],
      tools: [
        genkiTools("Extract or rebuild game archives for the North American and Japanese releases listed in the compatibility table."),
        compatibility("Tokyo_Xtreme_Racer_3", "Notes for the PS2 release, including documented graphics and compatibility behavior.")
      ]
    },
    "initial-d-special-stage": {
      serials: ["SLPM-65268", "SLPM-74420"],
      saves: [
        archivedSave("ps2", "Initial D Special Stage/playstation2-max-drive-save-japan/8338.max", "Japan · Max Drive .max · SLPM-65268", "Story levels 1 through 29 cleared, including 14 S ranks."),
        gameFaqs("ps2/589379-initial-d-special-stage", "Japan · PS2 saves", "Other Japanese uploads include story completion and garage progress.")
      ],
      tools: [patch("Initial D Special Stage modifications", "Patch guide", "A guide to the Japanese game’s translation, display patches and game-specific modifications.", "https://guides.r21.li/books/initial-d-special-stage/page/cheats-modifications")]
    },
    "tokyo-xtreme-racer-drift": {
      serials: ["SLUS-21236", "SLPM-65246", "SLKA-25063"],
      saves: [archivedSave("ps2", "Kaido Battle_ Nikko_ Haruna_ Rokko_ Hakone/playstation2-max-drive-save-japan/27644.max", "Japan · Max Drive .max · SLPM-65246", "Completed career with rival prize cars in the garage.")],
      tools: [
        genkiTools("The compatibility table lists archive extraction for SLUS-21236, SLPM-65246 and SLKA-25063."),
        compatibility("Tokyo_Xtreme_Racer_Drift", "Look up PCSX2 settings for the first Kaido Battle game.")
      ]
    },
    "kaido-battle-2-chain-reaction": {
      serials: ["SLPM-65514", "SLKA-25146", "SLES-53191"],
      saves: [archivedSave("ps2", "Kaido Battle 2_ Chain Reaction/playstation2-max-drive-save-europe/26132.max", "Europe · Max Drive .max · SLES-53191", "Completed save for Kaido Racer, the European release of Chain Reaction.")],
      tools: [
        genkiTools("Game archive extraction and rebuilding for the Japanese and European editions."),
        tool("Kaido Battle 2 unlock guide", "Game reference", "Look up the Japanese sequel’s built-in course and vehicle unlocks for a new career.", "https://gamegenie.com/cheats/ps2/kaidobattle2.html")
      ]
    },
    "tokyo-xtreme-racer-drift-2": {
      serials: ["SLUS-21394", "SLPM-66022", "SLES-53900"],
      saves: [
        archivedSave("ps2", "Tokyo Xtreme Racer DRIFT 2/playstation2-max-drive-save-north-america/27927.max", "North America · Max Drive .max · SLUS-21394", "Completed career with the rivals defeated and 47 cars."),
        gameFaqs("ps2/938117-tokyo-xtreme-racer-drift-2", "North America / Japan · PS2 saves", "Progress uploads include a Max Drive option for the Japanese edition.")
      ],
      tools: [
        genkiTools("The toolkit documents the archive settings for Drift 2, Kaido Racer 2 and the Japanese edition."),
        patch("PCSX2 blur-removal patch", "Graphics patch", "The PCSX2 patch repository lists blur removal for this title. Check the supported game IDs in the release notes.", "https://github.com/PCSX2/pcsx2_patches/releases")
      ]
    },
    "racing-battle-c1-grand-prix": {
      serials: ["SLPM-65897"],
      saves: [archivedSave("ps2", "Racing Battle C1 Grand Prix/playstation2-max-drive-save-japan/26395.max", "Japan · Max Drive .max · SLPM-65897", "An advanced Japanese career save with unlocks and credits.")],
      tools: [
        tool("Racing Battle translation pipeline", "Translation tools · Japan", "Source, releases and instructions for extracting and patching the Japanese game’s text and assets.", "https://github.com/igorciz777/RBC1GP-Translation-Pipeline"),
        compatibility("Racing_Battle%3A_C1_Grand_Prix", "Title-specific PCSX2 information for SLPM-65897.")
      ]
    },
    "battle-gear-2": {
      serials: ["SLPM-62048", "SLES-50954"],
      saves: [archivedSave("ps2", "Battle Gear 2/playstation2-x-port-save-japan/3392.xps", "Japan · X-Port .xps · SLPM-62048", "Japanese PS2 save with cars and tracks unlocked.")],
      tools: [
        tool("Battle Gear 2 course reference", "Taito game reference", "Course diagrams and route details from Taito’s archive.", "https://battlegear.net/archives/bg2/course.html")
      ]
    },
    "battle-gear-3": {
      serials: ["SLPM-65434", "SCAJ-20055"],
      saves: [archivedSave("ps2", "Battle Gear 3/playstation2-x-port-save-japan/3374.xps", "Japan · X-Port .xps · SLPM-65434", "Japanese PS2 save with the cars unlocked.")],
      tools: [
        patch("Battle Gear 3 English translation", "PCSX2 texture pack", "An English menu and interface translation using PCSX2 texture replacement.", "https://github.com/ludusregard/Battle-Gear-3-PS2-Translation-Project"),
        patch("Battle Gear 3 neGcon patch", "Controller patch · PS2", "A compatibility patch for the game’s neGcon control support. Check the release details before applying it.", "https://retro-replay.com/romhacking/hacks/battle-gear-3-negcon-patch/")
      ]
    },
    "the-fast-and-the-furious-ps2": {
      serials: ["SLUS-21449", "SLES-54483"],
      saves: [archivedSave("ps2", "Fast and the Furious_ The/playstation2-max-drive-save-north-america/13885.max", "North America · Max Drive .max · SLUS-21449", "Completed PS2 profile with cars in the garage.")],
      tools: [compatibility("The_Fast_and_the_Furious", "Configuration notes and serials for the PS2 adaptation.")]
    },
    "auto-modellista": {
      serials: ["SLUS-20642", "SLES-51191", "SLPM-65124", "SLPM-65286"],
      saves: [
        apolloSave("PS2", "SLUS20642", "00000100", "Garage and race unlocks", "North America · PS2 save ZIP", "Includes garage items, normal cars, tuning parts and races for SLUS-20642."),
        gameFaqs("ps2/547928-auto-modellista", "Regional variants · PS2 saves", "Several formats are listed, including a North American CodeBreaker save.")
      ],
      tools: [compatibility("Auto_Modellista", "Compare the PS2 editions and compatibility notes for this cel-shaded racer.")]
    },
    "touge-3": {
      serials: ["SLPM-62087", "SLES-51930"],
      tools: [tool("Touge 3 car reference", "Game guide", "Compare the available cars and look up the guide’s model notes while building a garage.", "https://leopardyiu.fandom.com/wiki/Touge_3_Cars_Guide")]
    },
    "drift-champ": {
      serials: ["SLPM-65071"],
      tools: [compatibility("Zero_4_Champ_Series%3A_Drift_Champ", "Check PCSX2 notes for the Japanese Drift Champ disc.")]
    },
    "d1-professional-drift-grand-prix-series": {
      serials: ["SLPM-65863"],
      tools: [tool("PS2 release reference", "Disc reference", "Use the release data to distinguish the original Japanese title from the later 2005 edition.", "https://www.gavas.jp/products/detail.php?product_id=14874")]
    },
    "d1-professional-drift-grand-prix-series-2005": {
      serials: ["SLPM-66144", "SLUS-21416"],
      tools: [tool("D1 Grand Prix 2005 release reference", "Disc and controls reference", "Check the Japanese 2005 disc ID, names, control mapping and relation to the localized edition.", "https://psxdatacenter.com/psx2/games2/SLPM-66144.html")]
    },
    "midnight-club-3-dub-edition-remix": {
      serials: ["SLUS-21355", "SLES-53717"],
      saves: [
        archivedSave("ps2", "Midnight Club 3_ DUB Edition Remix/playstation2-max-drive-save-north-america/11194.max", "North America · Max Drive .max · SLUS-21355", "Completed career with 100 million credits, matched to the Remix disc."),
        tool("City practice save", "Speedrun practice resource", "The City% practice save is listed on the community’s resources page. Check its instructions before use.", "https://www.speedrun.com/midnight_club_3_dub_edition_remix/resources/agt4b")
      ],
      tools: [tool("MC3 Modding Toolkit", "Game modding toolkit", "Tools and release files for editing data from Midnight Club 3 DUB Edition Remix. Read the release requirements before use.", "https://github.com/vitorlk0/MC3-Modding-Toolkit")]
    },
    "wangan-midnight-portable": {
      serials: ["ULJM-05264"],
      saves: [
        apolloSave("PSP", "ULJM05264", "00000504", "Complete profile", "Japan · PSP ZIP", "A complete Japanese save with unlocks."),
        apolloSave("PSP", "ULJM05264", "00000505", "Scenario and time attack", "Japan · PSP ZIP", "A completed scenario and time-attack save with character cars unlocked.")
      ],
      tools: [genkiTools("The compatibility table documents extraction and rebuilding for ULJM-05264.")]
    },
    "initial-d-street-stage": {
      serials: ["ULJM-05093"],
      saves: [
        archivedSave("psp", "Initial D_ Street Stage/psp-game-save-directory-zip-japan/11029.zip", "Japan · PSP ZIP · ULJM-05093", "Completed Japanese game profile."),
        archivedSave("psp", "Initial D_ Street Stage/psp-game-save-directory-zip-japan/12233.zip", "Japan · PSP replay ZIP · ULJM-05093", "An S2000 time-attack replay on Usui. Load it from the game’s replay menu.")
      ],
      tools: [
        tool("Initial D PSP Tools", "Modding and localization tools", "Game-specific tools for examining and editing Street Stage’s files.", "https://github.com/derplayer/Initial-D-PSP-Tools"),
        patch("Street Stage English patch", "English patch · Japan", "The patch release thread includes version information and setup instructions for the PSP game.", "https://gbatemp.net/threads/psp-initial-d-street-stage-english-patch.675193/")
      ]
    },
    "street-supremacy": {
      serials: ["ULUS-10069", "ULJM-05017"],
      saves: [
        apolloSave("PSP", "ULUS10069", "00000864", "Cleared US campaign", "North America · PSP ZIP", "A cleared campaign save with team selection available."),
        apolloSave("PSP", "ULJM05017", "00000863", "Cleared Japanese campaign", "Japan · PSP ZIP", "A Japanese cleared campaign save with credits.")
      ],
      tools: [genkiTools("Supports the North American ULUS-10069 release. The compatibility table marks the Japanese release as untested.")]
    },
    "the-fast-and-the-furious-psp": {
      serials: ["ULUS-10198", "ULES-00973"],
      saves: [
        archivedSave("psp", "Fast and the Furious_ The/psp-game-save-directory-zip-north-america/14877.zip", "North America · PSP ZIP · ULUS-10198", "A North American PSP profile with extra credits."),
        gameFaqs("psp/932402-the-fast-and-the-furious", "Regional variants · PSP ZIP", "More community files for the handheld release, grouped by region.")
      ],
      tools: [tool("PPSSPP compatibility reports", "Emulator reference · ULUS-10198", "Community compatibility reports for the North American PSP release.", "https://report.ppsspp.org/game/ULUS10198_1.01")]
    },
    "midnight-club-la-remix": {
      serials: ["ULUS-10383", "ULES-01144"],
      saves: [
        archivedSave("psp", "Midnight Club_ LA Remix/psp-game-save-directory-zip-north-america/18438.zip", "North America · PSP ZIP · ULUS-10383", "Los Angeles and Tokyo completed with cars unlocked."),
        archivedSave("psp", "Midnight Club_ LA Remix/psp-game-save-directory-zip-north-america/18113.zip", "Europe · PSP ZIP · ULES-01144", "Los Angeles and Tokyo completed. The save folder identifies the European release.")
      ],
      tools: [tool("L.A. Remix save editor", "Game-specific save editor", "The original PSPatchator project documents the game’s editor and its supported save workflow.", "https://pspatchator.blogspot.com/2009/02/savegame-editor-update-midnight-club-la.html")]
    },
    "ridge-racer": {
      serials: ["ULUS-10001", "UCES-00002", "ULJS-00001"],
      saves: [apolloSave("PSP", "ULUS10001", "00001157", "Complete World Tour profile", "North America · PSP ZIP", "A completed profile for the original North American PSP Ridge Racer.")],
      tools: [tool("Ridge Racer unlock reference", "Game guide · PSP", "A guide to the original PSP game's tour and special-car unlock conditions.", "https://www.gamerevolution.com/guides/30848-ridge-racer-psp-cheats")]
    },
    "ridge-racer-2": {
      serials: ["UCES-00422", "ULJS-00080"],
      saves: [
        apolloSave("PSP", "UCES00422", "00001146", "European completion profile", "Europe · PSP ZIP", "A complete profile for the European release."),
        apolloSave("PSP", "ULJS00080", "00001149", "Japanese World Tours profile", "Japan · PSP ZIP", "Japanese profile with World Tours, cars and prizes unlocked.")
      ],
      tools: [patch("Ridge Racers 2 HD Texture Pack", "PPSSPP texture pack", "The creator provides separate texture downloads and instructions for the supported regions.", "https://cvetudes.com/RR2HD/")]
    },
    "need-for-speed-carbon-own-the-city": {
      serials: ["ULUS-10114", "ULES-00576", "ULES-00577"],
      saves: [archivedSave("psp", "Need for Speed Carbon_ Own the City/psp-game-save-directory-zip-north-america/19407.zip", "North America · PSP ZIP · ULUS-10114", "Completed PSP campaign with cars and items unlocked.")],
      tools: [tool("Own the City unlock reference", "Game guide · PSP", "Look up unlock requirements for the standalone PSP campaign and garage.", "https://gamefaqs.gamespot.com/psp/933688-need-for-speed-carbon-own-the-city/cheats")]
    },
    "need-for-speed-underground-rivals": {
      serials: ["ULUS-10007", "ULJM-05008", "ULES-00025"],
      saves: [
        archivedSave("psp", "Need for Speed Underground Rivals/psp-game-save-directory-zip-north-america/12334.zip", "North America · PSP ZIP · ULUS-10007", "Completed campaign with all 24 cars."),
        gameFaqs("psp/920772-need-for-speed-underground-rivals", "Regional variants · PSP ZIP", "More campaign and garage progress saves, grouped by region.")
      ],
      tools: [tool("Underground Rivals unlock reference", "Game guide · PSP", "Check the vehicle unlock requirements for the handheld game.", "https://www.gamerevolution.com/guides/30844-need-for-speed-underground-rivals-psp-cheats")]
    },
    "juiced-2-hot-import-nights": {
      serials: ["ULUS-10312", "ULES-00928"],
      saves: [archivedSave("psp", "Juiced 2_ Hot Import Nights/psp-game-save-directory-zip-north-america/17047.zip", "North America · PSP ZIP · ULUS-10312", "Completed career with unlocks.")],
      tools: [tool("PSP tuning and career guide", "Game reference", "Look up available cars, leagues, race types and tuning upgrades in the handheld edition.", "https://gamefaqs.gamespot.com/psp/938453-juiced-2-hot-import-nights/faqs/56881")]
    }
  };

  const apolloFolder = (serial, region) => ({
    name: "Apollo community saves",
    type: `${region} · PS2 memory card · ${serial}`,
    note: "Browse the save packages for this release before importing one into a virtual memory card.",
    url: `${platformArchive("PS2")}${serial}/`,
    action: "Open save archive"
  });
  const wheel = () => tool("FFB Arcade Plugin", "Force-feedback utility", "Check this game's entry in the supported arcade list before setting up wheel feedback.", "https://github.com/Boomslangnz/FFBArcadePlugin#readme");
  const arcadeProfile = () => tool("TeknoParrot compatibility", "Arcade profile reference", "Find this title's arcade revision and supported options in the compatibility list.", "https://teknoparrot.com/en/Compatibility");
  Object.assign(games, {
    "need-for-speed-iii-hot-pursuit": {
      saves: [gameFaqs("ps/198115-need-for-speed-iii-hot-pursuit", "PlayStation memory card", "Choose a community save for the region of your disc.")],
      tools: [tool("PlayStation unlock and track guide", "Game guide", "Look up the PlayStation release's car unlocks and bonus tracks.", "https://gamefaqs.gamespot.com/ps/198115-need-for-speed-iii-hot-pursuit/faqs/18096")]
    },
    "ridge-racer-type-4": {
      tools: [tool("R4 PlayStation manual", "Controls and game modes", "Review the Grand Prix rules and controller options for the original PlayStation release.", "https://secure.cdn.us.playstation.com/manuals/classic/games/r4-ridge-racer-type-4-manual-en.pdf")]
    },
    "need-for-speed-hot-pursuit-2": {
      serials: ["SLUS-20362", "SLES-50731"],
      tools: [compatibility("Need_for_Speed:_Hot_Pursuit_2", "Review compatibility and rendering fixes for the PlayStation 2 edition.")]
    },
    "need-for-speed-prostreet": {
      saves: [gameFaqs("ps2/939804-need-for-speed-prostreet", "PS2 memory card", "Browse community progress and garage saves for the PlayStation 2 edition.")],
      tools: [compatibility("Need_for_Speed:_ProStreet", "Check known issues and emulator settings for the PlayStation 2 edition.")]
    },
    "need-for-speed-most-wanted-5-1-0": {
      tools: [tool("5-1-0 unlock guide", "PSP controls and progression", "Check how to unlock Blacklist cars in the standalone PSP edition.", "https://gamefaqs.gamespot.com/psp/927141-need-for-speed-most-wanted-5-1-0/cheats")]
    },
    "outrun-2006-coast-2-coast": {
      saves: [gameFaqs("psp/930973-outrun-2006-coast-2-coast", "PSP save folders", "Choose a PSP profile for your release region.")],
      tools: [tool("OutRun 2006 PSP manual", "Controls and game modes", "Review the branching modes and PSP-specific controls.", "https://www.gamesdatabase.org/Media/SYSTEM/Sony_PSP/Manual/formated/Out_Run_2006-_Coast_2_Coast_-_Sega.pdf")]
    },
    "sega-rally-3": { tools: [arcadeProfile()] },
    "initial-d-arcade-stage-7-aax": { tools: [arcadeProfile(), wheel()] },
    "wangan-midnight-maximum-tune-5dx-plus": { tools: [arcadeProfile()] },
    "wangan-midnight-maximum-tune-6": { tools: [arcadeProfile()] },
    "need-for-speed-underground": {
      serials: ["SLUS-20811", "SLES-51967"],
      saves: [apolloFolder("SLUS20811", "North America"), apolloFolder("SLES51967", "Europe")],
      tools: [compatibility("Need_for_Speed:_Underground", "Game-specific rendering and compatibility notes for the PS2 release.")]
    },
    "need-for-speed-underground-2": {
      serials: ["SLUS-21065", "SLES-52725"],
      saves: [apolloFolder("SLES52725", "Europe")],
      tools: [compatibility("Need_for_Speed:_Underground_2", "Game-specific settings and known issues for the PS2 release.")]
    },
    "need-for-speed-most-wanted-2005": {
      serials: ["SLUS-21267", "SLES-53558"],
      saves: [apolloFolder("SLES53558", "Europe")],
      tools: [compatibility("Need_for_Speed:_Most_Wanted", "Game-specific compatibility notes for the 2005 PS2 release.")]
    },
    "need-for-speed-carbon-ps2": {
      serials: ["SLUS-21493", "SLES-54402"],
      saves: [gameFaqs("ps2/933687-need-for-speed-carbon", "PS2 community archive", "Review the PlayStation 2 section and match the save's region before importing.")],
      tools: [compatibility("Need_for_Speed:_Carbon", "Game-specific rendering and compatibility notes for the PS2 release.")]
    },
    "burnout-3-takedown": {
      serials: ["SLUS-21050", "SLES-52584"],
      saves: [apolloFolder("SLUS21050", "North America"), apolloFolder("SLES52584", "Europe")],
      tools: [compatibility("Burnout_3:_Takedown", "Check the PS2 release's compatibility and known rendering issues.")]
    },
    "tokyo-xtreme-racer-2": {
      serials: [],
      saves: [gameFaqs("dreamcast/340312-tokyo-xtreme-racer-2", "Dreamcast VMU archive", "Includes VMU formats grouped by edition and region.")],
      tools: [tool("Dreamcast save archive", "VMU resource", "The catalogue lists Tokyo Xtreme Racer 2 in its Dreamcast save collection.", "https://github.com/bucanero/dreamcast-saves")]
    },
    "top-gear-2": {
      serials: [],
      saves: [{ name: "Championship passwords", type: "SNES · progress passwords", note: "Enter a password from the published list on the game's Continue screen.", url: "https://www.youtube.com/watch?v=nFvo1iAHXEU", action: "Open password reference" }],
      tools: [tool("SNES Central cartridge reference", "Release reference", "Identify the game revision and its password-based save system.", "https://snescentral.com/article.php?id=0159")]
    },
    "wangan-midnight-maximum-tune-3dx-plus": { serials: [], tools: [wheel()] },
    "initial-d-arcade-stage-8-infinity": {
      serials: [],
      tools: [tool("Initial D 8 compatibility guide", "TeknoParrot profile", "Controller configuration and release-specific profile notes for the RingEdge cabinet.", "https://teknoparrot.com/wiki/compatibility/ID8.htm"), wheel()]
    }
  });

  Object.assign(games, {
    "need-for-speed-high-stakes": {
      serials: ["SLUS-00826"],
      saves: [gameFaqs("ps/198117-need-for-speed-high-stakes", "PlayStation memory card", "Check the region and game ID when choosing a save.")],
      tools: [tool("PlayStation track leaderboard", "Time attack", "Course records and categorized runs for the original PlayStation game.", "https://www.speedrun.com/nfs4psx/levels")]
    },
    "need-for-speed-porsche-unleashed": {
      serials: ["SLUS-01104"],
      saves: [
        gameFaqs("ps/198118-need-for-speed-porsche-unleashed", "PlayStation memory card", "Match the region to your copy of the game."),
        { name: "100% completion save", type: "PlayStation · community save", note: "Full-completion save published with the PlayStation leaderboard resources.", url: "https://www.speedrun.com/nfspupsx/resources", action: "View save file" }
      ],
      tools: [tool("PlayStation game resources", "Time attack", "Timing resources for Evolution and the individual courses.", "https://www.speedrun.com/nfspupsx/resources")]
    },
    "need-for-speed-undercover-psp": {
      serials: ["ULUS-10376"],
      saves: [gameFaqs("psp/948964-need-for-speed-undercover", "PSP save directory", "Import a save made with the matching PSP release.")],
      tools: [tool("PSP unlock reference", "Game guide", "Career events and bounty milestones for the PSP version.", "https://gamefaqs.gamespot.com/psp/948964-need-for-speed-undercover/cheats")]
    },
    "san-francisco-rush-the-rock": {
      serials: ["sfrushrk"],
      saves: [],
      tools: [tool("MAME machine reference", "Compatibility", "Cabinet revision, controls and game information for the Alcatraz Edition.", "https://adb.arcadeitalia.net/dettaglio_mame.php?game_name=sfrushrk&lang=en")]
    },
    "wangan-midnight-maximum-tune-6rr": {
      serials: [],
      saves: [],
      tools: [
        tool("Maximum Tune 6RR profile", "TeknoParrot", "Open the supported cabinet profile and its course rankings.", "https://www.teknoparrot.com/en/Highscore/GameSpecificExternal/WMMT6RR"),
        tool("Bandai Namco course guide", "Course reference", "Publisher maps and driving notes for the arcade edition.", "https://wanganmaxi-official.com/wanganmaxi6rr/en/system/course/")
      ]
    }
  });

  window.afterburnResources = { games, platforms };
})();
