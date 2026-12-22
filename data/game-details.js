(() => {
  const modes = {
    "tokyo-xtreme-racer-3": ["Quest", "Time Attack", "Free Run"],
    "tokyo-xtreme-racer-zero": ["Quest", "Time Attack", "Versus"],
    "tokyo-highway-battle": ["Scenario", "Time Attack", "Two-player racing"],
    "initial-d-special-stage": ["Story Mode", "Legend of the Streets", "Time Attack"],
    "initial-d-street-stage": ["Legend of the Streets", "Time Attack", "Ad hoc Battle"],
    "wangan-midnight-portable": ["Story", "Time Attack", "Versus"],
    "wangan-midnight": ["Scenario", "Tuning", "Time Attack", "i.LINK Battle"],
    "wangan-trial": ["Road GP", "Time Attack"],
    "racing-lagoon": ["High Speed Driving RPG", "2 Players Battle"],
    "street-supremacy": ["Team Rumble", "Time Attack", "Ad hoc Battle"],
    "side-by-side-special": ["Arcade Race", "Time Attack", "Two-player racing"],
    "tokyo-xtreme-racer-drift": ["Conquest", "Time Attack"],
    "kaido-battle-2-chain-reaction": ["Conquest", "Time Attack"],
    "tokyo-xtreme-racer-drift-2": ["Conquest", "Time Attack", "Versus"],
    "racing-battle-c1-grand-prix": ["Quest", "Time Attack", "Drift Point Battle", "Free Run"],
    "battle-gear-3": ["Quick Race", "Versus", "Time Attack", "Battle Gear Mode"],
    "auto-modellista": ["Garage Life", "Arcade", "Time Attack"],
    "the-fast-and-the-furious-ps2": ["Career", "Quick Race", "Drift", "Highway Battle"],
    "the-fast-and-the-furious-psp": ["Career", "Quick Race", "Drift", "Highway Battle"],
    "midnight-club-3-dub-edition-remix": ["Career", "Arcade", "Race Editor", "Two-player racing"],
    "midnight-club-la-remix": ["Career", "Arcade", "Ad hoc Multiplayer"],
    "ridge-racer": ["World Tours", "Single Race", "Time Attack", "Wireless Battle"],
    "ridge-racer-2": ["World Tours", "Arcade", "Duel", "Survival", "Time Attack"],
    "need-for-speed-carbon-own-the-city": ["Career", "Circuit", "Sprint", "Lap Knockout", "Escape"],
    "need-for-speed-underground-rivals": ["Underground", "Circuit", "Drag", "Drift", "Nitrous Run"],
    "juiced-2-hot-import-nights": ["Career", "Circuit racing", "Drift", "Multiplayer"]
  };
  // Main Story values from the public HowLongToBeat data snapshot.
  const time = {
    "asphalt-injection": [16997, "3 h"],
    "auto-modellista": [731, "3½ h"],
    "burnout-3-takedown": [1405, "14 h"],
    "daytona-usa-2001": [2289, "3 h"],
    "initial-d-street-stage": [14310, "11½ h"],
    "juiced-2-hot-import-nights": [4882, "15½ h"],
    "metropolis-street-racer": [5963, "16 h"],
    "midnight-club-3-dub-edition-remix": [20030, "20 h"],
    "midnight-club-la-remix": [5999, "10 h"],
    "need-for-speed-carbon-own-the-city": [14799, "9½ h"],
    "need-for-speed-carbon-ps2": [6472, "12½ h"],
    "need-for-speed-hot-pursuit-2": [6475, "11 h"],
    "need-for-speed-iii-hot-pursuit": [6470, "12 h"],
    "need-for-speed-most-wanted-5-1-0": [16243, "12 h"],
    "need-for-speed-most-wanted-2005": [6477, "20½ h"],
    "need-for-speed-most-wanted-vita": [6478, "10 h"],
    "need-for-speed-prostreet": [6481, "10½ h"],
    "need-for-speed-underground": [6485, "13½ h"],
    "need-for-speed-underground-2": [6486, "19½ h"],
    "need-for-speed-underground-rivals": [6487, "12 h"],
    "outrun-2006-coast-2-coast": [6839, "5 h"],
    "ridge-racer": [7805, "6½ h"],
    "ridge-racer-2": [39722, "5½ h"],
    "ridge-racer-type-4": [7504, "2 h"],
    "sega-rally-2-dreamcast": [8286, "12 h"],
    "the-fast-and-the-furious-ps2": [13816, "5 h"],
    "tokyo-xtreme-racer": [10418, "11½ h"],
    "tokyo-xtreme-racer-zero": [10419, "41 h"],
    "top-gear-2": [10513, "5½ h"]
  };
  const slugs = new Set([...Object.keys(modes), ...Object.keys(time)]);
  window.afterburnGameDetails = Object.fromEntries([...slugs].map(slug => {
    const timing = time[slug];
    return [slug, { modes: modes[slug], completion: timing ? { time: timing[1], source: `https://howlongtobeat.com/game/${timing[0]}` } : undefined }];
  }));
})();
