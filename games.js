(() => {
  const games = [];
  const igcd = id => `https://www.igcd.net/game.php?id=${id}&l=en`;
  const source = (id, tracks) => tracks || `${igcd(id)}&type=circuits`;

  function slugify(value) {
    return value.normalize("NFD").toLowerCase().replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^[-]+|[-]+$/g, "");
  }

  function searchable(title, year, platform, style, aliases = "") {
    const legacyStyle = style.includes("Highway Street Racing") ? "Wangan" : "";
    return slugify(`${title} ${year} ${platform} ${style} ${aliases} ${legacyStyle}`).replaceAll("-", " ");
  }

  function add(platform, title, year, style, art, description, tracks, trackSource, featured = false, aliases = "") {
    const slug = slugify(title);
    games.push({
      slug: title === "The Fast and the Furious" ? `${slug}-${platform.toLowerCase()}` : slug,
      platform, title, year, style, art, description, featured,
      searchText: searchable(title, year, platform, style, aliases),
      tracks: tracks.map(row => {
        const [name, type] = row.split("|");
        return { name, type };
      }),
      trackSource
    });
  }

  const ps1 = "PS1";
  const ps2 = "PS2";
  const psp = "PSP";

  add(ps1, "Tokyo Highway Battle", 1996, "Highway Street Racing", "expressway",
    "Early Shutokou Battle racing, with tightly wound Tokyo routes and tuning between runs.",
    ["Kosoku Wangan|Expressway", "Soto Mawari|Outer loop", "Uchi Mawari|Inner loop"],
    source(30072315), true, "Shutokou Battle Drift King");

  add(ps1, "Shutokou Battle R", 1997, "Highway Street Racing", "tunnel",
    "Genki’s Japanese PlayStation follow-up adds Osaka routes to its highway rivalries.",
    ["Osaka Loop|Expressway", "Osaka Bayshore Route|Expressway"],
    source(1000009411, "https://www.gavas.jp/products/detail.php?product_id=10102"), true);

  add(ps1, "Naniwa Wangan Battle", 1998, "Highway Street Racing", "city",
    "A highway racer with an Osaka setting, recognizable Kansai landmarks and fictional labels for many tuner cars.",
    ["Osaka Castle|Urban route", "Midosuji|City avenue", "Wangan Route|Expressway", "Loop Route|Expressway", "Ura Rokko|Mountain pass", "Dotonbori|Urban route"],
    source(1000009405), true);

  add(ps1, "C1 Circuit", 1996, "Highway Street Racing", "circuit",
    "An early PlayStation highway racer set on the Tokyo expressway, with tuning between races.",
    ["C1 Full Loop|Expressway", "C1 Northern Layout|Expressway and city streets", "C1 Southern Layout|Expressway and city streets"],
    source(1000009431, "https://w.atwiki.jp/gcmatome/pages/5755.html"), true);

  add(ps1, "Wangan Trial", 1998, "Highway Street Racing", "coast",
    "This Japanese racer mixes high-speed highway runs with fictionalized car names and live-action story clips.",
    ["Bayside|Waterfront", "Bypass|Road course", "Circuit|Circuit", "Highway|Expressway", "Island|Road course"],
    source(100000422), false, "Cinematic Racing");

  add(ps1, "Shutokou Battle Gaiden", 1996, "Technical racing", "circuit",
    "The Super Technic Challenge spin-off puts car control and a clean line at the center of the event.",
    ["Tsukuba Circuit|Technical circuit"],
    source(1000015696), false, "Super Technic Challenge Road to Drift King");

  add(ps1, "Racing Lagoon", 1999, "Street racing RPG", "night-garage",
    "SquareSoft’s street-racing RPG follows a rookie in Yokohama. Unofficial races drive the story and let you collect parts for your next build.",
    ["South Yokohama|Story district", "North Yokohama|Story district", "Bay-Lagoon Wharf|Street-racing location", "Hakone|Mountain area", "C1 Area|Expressway"],
    source(1000009327, "https://gamefaqs.gamespot.com/ps/575397-racing-lagoon/faqs/79342/gameplay-info"), true, "Squaresoft Yokohama");

  add(ps1, "Initial D", 1999, "Touge", "mountain",
    "The original PlayStation adaptation brings Takumi’s story and mountain rivalries to a pre-Arcade Stage release.",
    ["Akina|Uphill and downhill", "Usui|Uphill and downhill", "Myogi|Uphill and downhill", "Extra Course 1|Bonus course", "Extra Course 2|Bonus course", "Extra Course 3|Bonus course"],
    source(10000165, "https://www.youtube.com/watch?v=gL_FdjdXGyw"), true);

  add(ps1, "Side by Side Special", 1997, "Touge arcade", "mountain",
    "Taito brings together mountain passes from the Side by Side arcade games with extra PlayStation routes.",
    ["Side by Side · Spring|Mountain pass", "Side by Side · Autumn|Mountain pass", "Side by Side · Winter|Mountain pass", "Side by Side 2 · October|Mountain pass", "Original Track · June|PlayStation course"],
    source(30072369), true);

  add(ps1, "Touge Max: Peak Performance", 1997, "Touge", "coast",
    "A PlayStation hill-climb racer that ranges from tight technical bends to a take on Pikes Peak.",
    ["Seven Tight Corners|Mountain pass", "Pikes Peak Hill Climb|Hill climb", "Bay Area|Road course", "Northern Country|Road course", "Uptown Driveway|Road course"],
    source(19842045), false, "Touge Max Saisoku Driver Master");

  add(ps1, "Touge Max 2", 1998, "Touge", "mountain",
    "Course variants and a broad garage give this sequel room for both short battles and repeated time trials.",
    ["Big Bridge|Road course", "Dirt Way|Dirt course", "Double Ring|Road course", "Mt. Snow|Snow course", "Night Cruise|Night route", "Tight Down|Mountain pass"],
    source(1000009011));

  add(ps1, "Touge Max G", 2000, "Touge", "mountain",
    "The late PlayStation entry mixes compact cars, Japanese sports cars, technical mountain courses and shorter circuits.",
    ["Alpine Route|Mountain pass", "East Bay Night|Night route", "Red Leaves|Road course", "Tight Down|Mountain pass", "Short Circuit|Circuit", "West Loopline|Road course"],
    source(1000008963));

  add(ps1, "Option Tuning Car Battle", 1998, "JDM tuning", "night-garage",
    "Cars associated with Japanese tuning shops take on high-speed runs, circuits and mountain roads.",
    ["Touge Course|Mountain pass", "Tsukuba Circuit|Circuit", "Wangan Course|Expressway", "Yatabe Circuit|High-speed circuit"],
    source(1000009406));

  add(ps1, "Option Tuning Car Battle 2", 1999, "JDM tuning", "night-garage",
    "The sequel expands the tuner garage and spreads the competition across highway, circuit and winding-road events.",
    ["Bay Side|Waterfront", "Circuit|Circuit", "High Way|Expressway", "Touge|Mountain pass", "Wangan|Expressway", "Winding|Technical road"],
    source(1000009400));

  add(ps1, "Option Tuning Car Battle: Spec R", 2000, "JDM tuning", "circuit",
    "The third entry pairs Japanese tuner builds with routes including Ebisu, OPTION Park and the Wangan.",
    ["Ebisu|Circuit", "Lakeside|Road course", "Looproad|Road course", "Mountain|Mountain pass", "OPTION Park|Circuit", "Wangan|Expressway"],
    source(1000009396), false, "Spec-R");

  add(ps1, "Kattobi Tune", 1998, "Career & tuning", "night-garage",
    "Build a garage around Japanese road cars and tuned specials, then move through a roster of fictional circuits.",
    ["Amagi Technical Circuit|Technical circuit", "Aso Circuit|Circuit", "Chitose Circuit|Circuit", "Ikoma Circuit|Circuit", "Ise Circuit|Circuit", "Shinano High Speed Circuit|High-speed circuit"],
    source(1000009413));

  add(ps1, "Zero4 Champ Doozy J", 1997, "Drag racing", "drag",
    "A Zero4 Champ entry built around short drag races, where launch timing and gear changes decide the run.",
    ["400-meter straight|Drag format"],
    source(19842032, "https://www.mobygames.com/game/100888/zero4-champ-doozy-j/"), false, "DooZy-J");

  add(ps2, "Wangan Midnight", 2002, "Highway Street Racing", "tunnel",
    "Genki’s PS2 adaptation follows the Devil Z and Blackbird on the Tokyo expressway. Wangan Midnight R is the title of the revised arcade edition.",
    ["Metro Highway|Expressway network"],
    source(1000008948), true, "Wangan Midnight R");

  add(ps2, "Tokyo Xtreme Racer Zero", 2001, "Highway Street Racing", "expressway",
    "The PS2 classic sends you out after highway crews, wanderers and bosses across a connected Tokyo road network.",
    ["Tokyo Routes C1 & Y|Expressway", "Tokyo Route B|Expressway", "Tokyo Routes 1 & K1|Expressway", "Tokyo Routes 9 & 11|Expressway", "Test Course · Drag Strip|Test course", "Test Course · Oval|Oval"],
    source(100003001), true, "Shutokou Battle 0 TXR Zero");

  add(ps2, "Tokyo Xtreme Racer 3", 2003, "Highway Street Racing", "expressway",
    "Genki takes the highway rivalry beyond Tokyo with road networks in Osaka and Nagoya. Challenge rival crews, upgrade your car and hunt wanderers.",
    ["Tokyo Route C1|Expressway", "Tokyo Route B|Expressway", "Osaka Route 1|Expressway", "Osaka Route 16|Expressway", "Nagoya Route R|Expressway", "Nagoya Routes 1 & 6|Expressway", "Test Course · Drag Strip|Test course", "Test Course · Oval|Oval"],
    source(100002999), true, "Shutokou Battle 01 TXR 3");

  add(ps2, "Initial D: Special Stage", 2003, "Touge arcade", "mountain",
    "Sega’s PS2 adaptation brings the arcade handling home with a story mode and additional mountain passes.",
    ["Akina|Mountain pass", "Akagi|Mountain pass", "Myogi|Mountain pass", "Usui|Mountain pass", "Happogahara|Mountain pass", "Irohazaka|Mountain pass", "Momiji Line|Mountain pass", "Shomaru|Mountain pass", "Enna Skyline|Mountain pass", "Real Myogi|Mountain pass", "Real Usui|Mountain pass"],
    source(1000009441), true);

  add(ps2, "Tokyo Xtreme Racer: Drift", 2003, "Touge", "drift",
    "The first Kaido Battle trades highway duels for mountain roads, tuner cars and a progression built around precision.",
    ["Hakone|Mountain pass", "Haruna|Mountain pass", "1st Iroha|Mountain pass", "2nd Iroha|Mountain pass", "Omote Rokko|Mountain pass", "Test Course|Practice"],
    source(100003000), true, "Kaido Battle TXR Drift");

  add(ps2, "Kaido Battle 2: Chain Reaction", 2004, "Touge", "mountain",
    "Genki’s second mountain racer broadens the course lineup with roads such as Zao and Aso.",
    ["Hakone|Mountain pass", "Haruna|Mountain pass", "Akagi|Mountain pass", "Aso|Mountain pass", "Zao|Mountain pass", "Omote Rokko|Mountain pass", "2nd Iroha|Mountain pass"],
    source(20072017), true);

  add(ps2, "Tokyo Xtreme Racer: Drift 2", 2005, "Touge", "drift",
    "The third Kaido Battle delivers a wide range of Japanese roads, mixed surface events and a deep tuning garage.",
    ["Hakone|Mountain pass", "Haruna|Mountain pass", "Akagi|Mountain pass", "Happogahara|Mountain pass", "Usui Touge|Mountain pass", "Ura Rokko|Mountain pass", "Yokohama|Urban course", "Hokkaido|Regional course", "Zao|Mountain pass"],
    source(1432478), true, "Kaido Battle Touge no Densetsu TXR Drift 2");

  add(ps2, "Racing Battle: C1 Grand Prix", 2005, "Highway Street Racing & circuit", "circuit",
    "Genki’s Japan-exclusive racer lets the same tuned garage move between expressway laps and real circuits.",
    ["Shutoko Circuit · Inner|Expressway", "Shutoko Circuit · Outer|Expressway", "Osaka Kanjo Circuit|Urban loop", "Nikko Circuit|Circuit", "Suzuka Circuit|Circuit", "TI Circuit Aida|Circuit", "Tsukuba Circuit|Circuit"],
    source(100003095), true);

  add(ps2, "Battle Gear 2", 2001, "Touge arcade", "mountain",
    "Taito’s direct arcade racer reached European PS2 players as Tokyo Road Race, with compact Japanese sports cars and fast mountain battles.",
    ["Beginner|Road course", "Intermediate|Road course", "Advanced|Mountain course", "Super Beginner|Road course"],
    source(1000012675, "https://www.youtube.com/watch?v=T6owNvSNFds"), true, "Tokyo Road Race");

  add(ps2, "Battle Gear 3", 2003, "Touge arcade", "mountain",
    "The PS2 port of Taito’s arcade sequel pairs point-to-point routes with an expanded selection of production cars.",
    ["Beginner|Road course", "Beginner B|Expressway course", "Intermediate|Hakone course", "Intermediate B|Mixed-surface course", "Advanced|Mountain course", "Super Dreadnought|Mountain course"],
    source(100003062, "https://battlegear.net/archives/bg3/cons/bg3.html"), true);

  add(ps2, "The Fast and the Furious", 2006, "Highway Street Racing & touge", "city",
    "The PS2 Tokyo Drift tie-in combines urban expressway races, mountain drifting and a garage built around visual and mechanical tuning.",
    ["Shuto Expressway|Expressway", "Mountain roads|Touge events"],
    source(19842018, "https://videogame.jp/game/14549/the-fast-and-the-furious"), true, "Tokyo Drift");

  add(ps2, "Auto Modellista", 2002, "Cel-shaded JDM", "night-garage",
    "Capcom’s cel-shaded racer takes Japanese production cars from garages to the city, the mountains and Suzuka.",
    ["Akagi Hill|Mountain pass", "Rokko Hill|Mountain pass", "E. Tokyo|Urban course", "W. Tokyo|Urban course", "Osaka Hi. Way|Expressway", "Suzuka|Circuit", "Tamiya|Bonus course"],
    source(30072234));

  add(ps2, "Touge 3", 2001, "Touge", "mountain",
    "The series moves to PS2 with a garage of Japanese sports cars and narrow technical roads. The European release is Road Rage 3.",
    ["Hakone|Mountain pass", "Akagi|Mountain pass", "Myogi|Mountain pass", "Mino|Mountain pass", "Usui|Mountain pass"],
    source(1000009432, "https://game.watch.impress.co.jp/docs/20010913/atlus.htm"), false, "Road Rage 3");

  add(ps2, "Drift Champ", 2002, "Drift", "drift",
    "This Zero4 Champ spin-off shifts its attention to drift runs on road layouts and purpose-built circuits.",
    ["Dense Forest Mountain|Mountain route", "Lakeside Mountain A|Road course", "Moonlight Path|Night course", "Neo-Nippon Circuit A|Circuit", "Speed Ring Fujino|Circuit", "Tokyo Speedway A|Speedway"],
    source(1000012826), false, "Zero4 Champ Series");

  add(ps2, "D1 Professional Drift Grand Prix Series", 2005, "Professional drift", "drift",
    "Yuke’s first D1 game follows the 2004 field, with solo qualifying, tandem battles and cars based on competition builds.",
    ["Ebisu Circuit|Drift circuit", "Nikko Circuit|Drift circuit", "Bihoku Circuit|Drift circuit", "Autopolis|Circuit", "Tsukuba Circuit|Circuit"],
    source(100003063), false, "D1GP 2004");

  add(ps2, "D1 Professional Drift Grand Prix Series 2005", 2005, "Professional drift", "drift",
    "The 2005 Japanese edition updates the D1 field and puts the season’s venues into the qualifying and tandem format.",
    ["Irwindale Speedway|Drift venue", "Daiba|Street venue", "SUGO International|Circuit", "Autopolis|Circuit", "Ebisu Circuit|Drift circuit", "Fuji Speedway 2005|Circuit", "Tsukuba Circuit|Circuit"],
    source(100003063, "https://www.videogamemanual.com/PS2/D1-%20Professional%20Drift%20Grand%20Prix%20Series%20%28USA%29.pdf#page=12"), false, "D1GP 2005");

  add(ps2, "Midnight Club 3: DUB Edition Remix", 2006, "Urban racing", "city",
    "The Remix edition adds Tokyo alongside the three original cities, with races built around finding fast lines through open streets.",
    ["Tokyo|Open city", "San Diego|Open city", "Atlanta|Open city", "Detroit|Open city"],
    source(10000234, "https://ir.take2games.com/static-files/b647f433-35ae-4620-8d19-d8697c3a57e3#page=1"));

  add(psp, "Wangan Midnight Portable", 2007, "Highway Street Racing", "tunnel",
    "The Devil Z and its rivals move to PSP in a portable take on the manga’s expressway battles.",
    ["Metro Highway Inward|Expressway", "Metro Highway Outward|Expressway"],
    source(1000011296), true);

  add(psp, "Initial D: Street Stage", 2006, "Touge arcade", "mountain",
    "The PSP adaptation draws on Arcade Stage Ver. 3, with head-to-head rivals, card collection and familiar mountain routes.",
    ["Akina|Mountain pass", "Akagi|Mountain pass", "Myogi|Mountain pass", "Usui|Mountain pass", "Happogahara|Mountain pass", "Irohazaka|Mountain pass", "Shomaru|Mountain pass", "Tsuchisaka|Mountain pass"],
    source(19842048), true);

  add(psp, "Street Supremacy", 2005, "Highway Street Racing & crews", "night-garage",
    "Win street duels to gain rank within your team and take territory from rival crews. Car upgrades support the campaign.",
    ["Metro Highway|Expressway network"],
    source(1000008957), true, "Shutokou Battle Zone of Control");

  add(psp, "The Fast and the Furious", 2007, "Highway Street Racing & touge", "city",
    "The Tokyo Drift game reaches PSP with highway events, touge runs and a broad selection of tuner parts.",
    ["Shuto Expressway|Expressway", "Mountain roads|Touge events"],
    source(19842018, "https://videogame.jp/game/14549/the-fast-and-the-furious"), true, "Tokyo Drift");

  add(psp, "Midnight Club: LA Remix", 2008, "Urban racing", "city",
    "The PSP edition runs through Los Angeles and opens a separate Tokyo career with its own city layout.",
    ["Los Angeles|Open city", "Tokyo|Open city"],
    source(10000859), false, "L.A. Remix");

  add(psp, "Ridge Racer", 2004, "Arcade drift", "coast",
    "Namco’s PSP launch racer pulls together classic routes with fast, forgiving drifts and nitrous charges earned through cornering.",
    ["Seaside Route 765|Coastal course", "Ridge City Highway|Expressway", "Downtown Rave City|Urban course", "Silvercreek Dam|Road course", "Crystal Coast Highway|Coastal course", "Greenpeak Highlands|Mountain course"],
    source(497654), false, "Ridge Racers");

  add(psp, "Ridge Racer 2", 2006, "Arcade drift", "coast",
    "The second PSP Ridge Racer expands the course selection with routes from across the series.",
    ["Seaside Route 765|Coastal course", "Phantom Mile|Circuit", "Britenight Cruiseway|Urban course", "Mythical Coast|Coastal course", "Extreme Oval|Oval", "EX Revolution Road|Road course", "Hurricane Skyway|Road course", "Crystal Coast Highway|Coastal course"],
    source(1000009039), false, "Ridge Racers 2");

  add(psp, "Need for Speed: Carbon – Own the City", 2006, "Street racing & crews", "city",
    "This PSP Carbon spin-off sends you into Coast City to recruit crew members and take control of rival territory.",
    ["Coast City|Open city"],
    source(30072022), false, "NFS Carbon Own the City");

  add(psp, "Need for Speed: Underground Rivals", 2005, "Street racing & tuning", "night-garage",
    "A PSP-exclusive Underground entry with compact urban courses, drag events and customizable imports and muscle cars.",
    ["Bayside Run|Street circuit", "Dragons Mouth|Street circuit", "Metro Park|Street circuit", "Nexus Loop|Street circuit", "Royale Heights|Street circuit", "Gorge Freeway|Expressway", "The Drive|Drag strip", "Hangar 6|Drag strip"],
    source(19842016, "https://www.youtube.com/watch?v=86W6HPGku9o"), false, "NFS Underground Rivals");

  add(psp, "Juiced 2: Hot Import Nights", 2007, "Tuning & drift", "drift",
    "Hot Import Nights pairs custom builds with circuit events, drifting and a ladder of increasingly demanding competitions.",
    ["Tokyo Rush|Circuit · Japan", "Shibuya Showdown|Circuit · Japan", "Caged Dragon|Drift · Japan", "Buckingham Malice|Circuit · United Kingdom", "Riverside Dash|Circuit · United Kingdom", "Bayside Hustle|Circuit · United States", "Roman Charge|Circuit · Italy"],
    "https://gamefaqs.gamespot.com/psp/938453-juiced-2-hot-import-nights/faqs/56881", false, "Juiced 2 HIN");

  const lead = [
    "tokyo-xtreme-racer-3",
    "initial-d-special-stage",
    "wangan-midnight-portable",
    "racing-lagoon",
    "tokyo-xtreme-racer-drift-2",
    "street-supremacy"
  ].map(slug => games.find(game => game.slug === slug));

  window.afterburnGames = [
    ...lead,
    ...games.filter(game => game.featured && !lead.includes(game)),
    ...games.filter(game => !game.featured),
    ...window.afterburnNewGames.map(game => ({
      ...game,
      searchText: searchable(game.title, game.year, game.platform, game.style, game.aliases)
    }))
  ].map(game => ({ ...game, ...window.afterburnTrackReviews[game.slug] }));
})();
