(() => {
  const modelFamilies = [
    [["Nissan", "Mine’s", "MCR"], /skyline.*(?:gt\s*r|bnr32|bcnr33|bnr34|kpgc)/, "Skyline GT-R", [
      [/kpgc10/, "C10"], [/kpgc110/, "C110"], [/(?:bnr|r)32/, "R32"], [/(?:bcnr|r)33/, "R33"], [/(?:bnr|r)34/, "R34"]
    ]],
    [["Nissan"], /\bsilvia\b/, "Silvia", [[/s13/, "S13"], [/s14/, "S14"], [/s15/, "S15"]]],
    [["Nissan"], /\b(?:fairlady z|300zx|350z|370z)\b/, "Fairlady Z", [[/s30/, "S30"], [/z31/, "Z31"], [/z32/, "Z32"], [/z33|350z/, "Z33"], [/\bz34\b|370z/, "Z34"], [/rz34/, "RZ34"]]],
    [["Mazda", "Eunos"], /\b(?:miata|mx\s*5|roadster)\b/, "MX-5", [[/\bna\b|na6|na8/, "NA"], [/\bnb\b|nb6|nb8/, "NB"], [/\bnc\b|ncec/, "NC"], [/\bnd\b|nd5/, "ND"]]],
    [["Mazda"], /rx\s*7/, "RX-7", [[/sa22|fb3s/, "SA/FB"], [/fc\b|fc3s/, "FC"], [/fd\b|fd3s/, "FD"]]],
    [["Toyota"], /\bsupra\b(?!.*celica)/, "Supra", [[/(?:jz)?a70/, "A70"], [/(?:jz)?a80/, "A80"], [/(?:db[024]\d|a90)/, "A90"]]],
    [["Toyota"], /\bcelica\b/, "Celica GT-Four", [[/\bst165\b/, "ST165"], [/\bst185\b/, "ST185"], [/\bst205\b/, "ST205"]]],
    [["Toyota"], /\btrueno\b.*ae86|ae86.*trueno/, "Sprinter Trueno", [[/ae86/, "AE86"]]],
    [["Toyota"], /\blevin\b.*ae86|ae86.*levin/, "Corolla Levin", [[/ae86/, "AE86"]]],
    [["Honda", "Acura"], /\bnsx\b/, "NSX", [[/na1/, "NA1"], [/na2/, "NA2"], [/nc1/, "NC1"]]]
  ];

  function normalize(value) {
    return value.normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  }

  function identify({ make, model, label }) {
    const description = normalize(`${model} ${label ?? ""}`);
    const family = modelFamilies.find(([brands, pattern]) => brands.includes(make) && pattern.test(description));
    if (!family) return model;
    const generation = family[3].find(([pattern]) => pattern.test(description))?.[1];
    return generation ? `${family[2]} (${generation})` : model;
  }

  function photoRank(car) {
    const photo = window.afterburnCarPhotos?.match(car);
    return photo ? (photo.representative ? 1 : 2) : 0;
  }

  function index(games, rosters) {
    const entries = new Map();
    for (const game of games) {
      for (const car of rosters[game.slug].cars) {
        const { make, model, label } = car;
        const name = identify(car);
        const key = normalize(`${make} ${name}`);
        if (!entries.has(key)) entries.set(key, { make, name, terms: new Set(), games: new Map() });
        const entry = entries.get(key);
        // Prefer an appearance that names the generation for the entry photo.
        const rank = photoRank(car);
        if (!entry.photoCar || rank > entry.photoRank) Object.assign(entry, { photoCar: car, photoRank: rank });
        const terms = [`${make} ${name}`, model, label].filter(Boolean).map(normalize);
        terms.forEach(term => entry.terms.add(term));
        if (!entry.games.has(game.slug)) entry.games.set(game.slug, { game, models: new Set() });
        entry.games.get(game.slug).models.add(label && label !== model ? `${label} (${model})` : model);
      }
    }
    return [...entries.values()].sort((a, b) => a.make.localeCompare(b.make) || a.name.localeCompare(b.name, "en", { numeric: true }));
  }

  window.afterburnCarIndex = { index, normalize };
})();
