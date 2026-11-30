import type { PoseTag } from "./camera";

export type SpotTier = 1 | 2 | 3 | 4 | 5;

export interface Spot {
  id: string;
  label: string;
  group: string;
  prompt: string;
  tier: SpotTier;
  lights: string[];
  vantages: string[];
  /** Fixed geometry the lens must respect, e.g. where the screen is. */
  anchor?: string;
  /** Poses the place physically allows. */
  poses?: PoseTag[];
}

/** 1 = wide open, 5 = fully private. Drives what is physically possible. */
export const SPOTS: Spot[] = [
  { id: "home-bedroom", label: "Home bedroom", group: "Home", prompt: "a bedroom with one cot against the wall and a chair", tier: 5, lights: ["tungsten", "tubelight", "moonlight"], vantages: ["wardrobe-gap", "under-bed", "behind-door", "phone-propped", "door-crack", "curtain-gap"] },
  { id: "home-kitchen", label: "Home kitchen", group: "Home", prompt: "a narrow kitchen with wall shelves and vessels stacked by the sink", tier: 4, lights: ["tungsten", "tubelight"], vantages: ["phone-propped", "door-crack", "curtain-gap"] },
  { id: "home-bathroom", label: "Home bathroom", group: "Home", prompt: "a small bathroom with a bucket and a wet floor", tier: 5, lights: ["tubelight", "tungsten"], vantages: ["door-crack", "mirror-edge"] },
  { id: "home-balcony", label: "Home balcony", group: "Home", prompt: "a first-floor balcony with a rail and washing hung out", tier: 3, lights: ["sodium", "moonlight", "tubelight"], vantages: ["balcony-rail", "grille", "shoe-rack", "washing-line"] },
  { id: "home-terrace", label: "Home terrace, night", group: "Home", prompt: "a flat terrace at night beside a water tank, city glow beyond", tier: 3, lights: ["moonlight", "sodium"], vantages: ["washing-line", "pillar"] },
  { id: "pg-corridor", label: "PG corridor", group: "Home", prompt: "a long PG corridor with doors ajar and tube lights buzzing", tier: 4, lights: ["tubelight"], vantages: ["cctv", "shoe-rack", "door-crack", "pillar"] },

  { id: "sleeper-lower", label: "Sleeper bus, lower berth", group: "Bus & train", prompt: "a sleeper bus lower berth with a curtain half drawn", tier: 5, lights: ["phone-glow", "moonlight", "sodium"], vantages: ["curtain-gap", "slats"] },
  { id: "sleeper-upper", label: "Sleeper bus, upper berth", group: "Bus & train", prompt: "an upper sleeper berth on a night bus, curtain partly open", tier: 5, lights: ["phone-glow", "moonlight"], vantages: ["curtain-gap"] },
  { id: "bus-back-seat", label: "City bus, last row", group: "Bus & train", prompt: "the last row of a half-empty city bus, seats and steel grab bars", tier: 2, lights: ["window", "overcast"], vantages: ["cctv", "seat-backs", "window-glass"], anchor: "the seat backs of the row ahead in front of them, the long window along one side", poses: ["seated-edge", "seated-edge-back", "lap-facing"] },
  { id: "bus-window-seat", label: "Bus window seat", group: "Bus & train", prompt: "a bus window seat with the glass fogged and the town sliding past", tier: 2, lights: ["window", "overcast"], vantages: ["seat-backs"] },
  { id: "train-side-lower", label: "Train, side lower", group: "Bus & train", prompt: "a side lower berth on a night train, vinyl and a pinned-up bedsheet", tier: 3, lights: ["tubelight", "moonlight"], vantages: ["cctv", "curtain-gap", "seat-backs"] },
  { id: "train-doorway", label: "Train doorway", group: "Bus & train", prompt: "an open train doorway, the chain across it and fields running past", tier: 2, lights: ["overcast", "window"], vantages: ["pillar", "seat-backs"], anchor: "the open doorway ahead of them with the track running away, the chain at waist height", poses: ["standing-front", "standing-back", "wall-front"] },
  { id: "auto-rickshaw", label: "Auto rickshaw", group: "Bus & train", prompt: "the narrow back seat of a moving auto rickshaw, a handrail along the side", tier: 3, lights: ["overcast", "sodium"], vantages: ["pillar"], anchor: "the open sides of the rickshaw framing the shot, the driver's back ahead of them", poses: ["seated-edge", "seated-edge-back", "lap-facing", "sitting-side"] },
  { id: "parked-car-back", label: "Parked car, back seat", group: "Bus & train", prompt: "the back seat of a car parked under trees, windows fogging", tier: 4, lights: ["moonlight", "sodium", "phone-glow"], vantages: ["between-cars", "car-seat-gap"] },
  { id: "car-front-gap", label: "Car, through front seats", group: "Bus & train", prompt: "a car interior seen from the front seat, headrests black in the foreground", tier: 3, lights: ["sodium", "moonlight"], vantages: ["car-seat-gap"] },

  { id: "park-bench", label: "Park bench", group: "Street & park", prompt: "a concrete park bench under a rain tree, dry leaves on the ground", tier: 2, lights: ["overcast", "window"], vantages: ["foliage", "pillar", "dense-bush"] },
  { id: "park-lake-edge", label: "Park lake edge", group: "Street & park", prompt: "a lake edge in a public park, mossy steps and low railing", tier: 2, lights: ["overcast"], vantages: ["reeds", "foliage"] },
  { id: "beach-sand", label: "Beach, far end", group: "Beach & water", prompt: "a stretch of empty beach sand past the last fishing boats", tier: 1, lights: ["overcast", "moonlight"], vantages: ["reeds", "superzoom", "binocular"] },
  { id: "beach-shack", label: "Beach shack", group: "Beach & water", prompt: "a bamboo beach shack with a thatch roof, a tarpaulin and plastic chairs", tier: 3, lights: ["lantern", "tungsten"], vantages: ["curtain-gap", "washing-line"] },
  { id: "promenade-wall", label: "Promenade sea wall", group: "Beach & water", prompt: "a sea wall at dusk with crowds thinning out along it", tier: 1, lights: ["sodium", "moonlight"], vantages: ["pillar", "crowd-heads", "superzoom"] },
  { id: "backwater-jetty", label: "Backwater jetty", group: "Beach & water", prompt: "a wooden jetty over black backwater, reeds on both sides", tier: 2, lights: ["moonlight", "lantern"], vantages: ["reeds", "foliage"] },
  { id: "houseboat-deck", label: "Houseboat side deck", group: "Beach & water", prompt: "the side deck of a moored houseboat, coir rope and a cane chair", tier: 4, lights: ["lantern", "moonlight"], vantages: ["balcony-rail", "reeds"] },
  { id: "waterfall-rocks", label: "Waterfall rocks", group: "Beach & water", prompt: "wet black rocks below a waterfall with spray in the air", tier: 1, lights: ["overcast"], vantages: ["foliage", "pillar"] },

  { id: "lodge-room", label: "Lodge room", group: "Lodge & room", prompt: "a lodge room with one cot, a ceiling fan and a barred window", tier: 5, lights: ["tubelight", "tungsten"], vantages: ["behind-door", "hidden-cam", "wardrobe-gap", "under-bed", "almirah-mirror", "keyhole", "door-crack"], anchor: "the barred window on the far wall, the door behind them", poses: ["lying-back", "seated-edge", "seated-edge-back", "bent-forward", "straddle-facing"] },
  { id: "lodge-balcony", label: "Lodge balcony", group: "Lodge & room", prompt: "a lodge balcony looking into the next room's window", tier: 4, lights: ["sodium", "moonlight"], vantages: ["balcony-rail", "window-glass", "phone-zoom"] },
  { id: "hotel-corridor", label: "Hotel corridor end", group: "Lodge & room", prompt: "a dead-end hotel corridor, carpet and a service trolley", tier: 4, lights: ["tubelight", "tungsten"], vantages: ["cctv", "door-crack", "pillar"] },
  { id: "hotel-room", label: "Hotel room", group: "Lodge & room", prompt: "a hotel room with curtains and one bedside lamp", tier: 5, lights: ["tungsten", "led-strip"], vantages: ["hidden-cam", "phone-propped", "almirah-mirror", "curtain-gap", "mirror-edge"] },
  { id: "hostel-room", label: "Hostel room", group: "Lodge & room", prompt: "a hostel room with two cots and a wall of taped-up photos", tier: 5, lights: ["tubelight", "phone-glow"], vantages: ["door-crack", "mirror-edge"] },
  { id: "serviced-apt", label: "Serviced apartment", group: "Lodge & room", prompt: "a serviced apartment with blinds half down and a suitcase open", tier: 5, lights: ["tungsten", "led-strip"], vantages: ["hidden-cam", "wardrobe-gap", "curtain-gap", "door-crack"] },
  { id: "jacuzzi-deck", label: "Jacuzzi deck", group: "Lodge & room", prompt: "a jacuzzi deck at night with wet tiles and a low lamp", tier: 4, lights: ["lantern", "moonlight"], vantages: ["foliage", "balcony-rail"] },
  { id: "spa-room", label: "Spa treatment room", group: "Lodge & room", prompt: "a spa room with a massage table, oil bottles and folded towels", tier: 5, lights: ["tungsten", "led-strip"], vantages: ["hidden-cam", "door-crack", "curtain-gap"] },

  { id: "theatre-back-row", label: "Theatre back row", group: "Shows & halls", prompt: "the back row of a cinema, seat backs in front and screen light spilling back", tier: 2, lights: ["screen-glow"], vantages: ["seat-backs"], anchor: "the lit screen far ahead of them, rows of seat backs receding toward it", poses: ["seated-edge", "seated-edge-back", "lap-facing", "chair-sit"] },
  { id: "cinema-balcony", label: "Cinema balcony corner", group: "Shows & halls", prompt: "the dark corner of a cinema balcony behind the rail", tier: 3, lights: ["screen-glow"], vantages: ["balcony-rail", "seat-backs"], anchor: "the screen far below and ahead, the balcony rail in the near foreground", poses: ["seated-edge", "seated-edge-back", "lap-facing"] },
  { id: "wedding-storeroom", label: "Wedding hall storeroom", group: "Shows & halls", prompt: "a wedding hall storeroom stacked with chairs and banana trunks", tier: 5, lights: ["tubelight"], vantages: ["partition-gap", "hidden-cam", "behind-door", "door-crack", "slats"] },
  { id: "wedding-balcony", label: "Wedding hall balcony", group: "Shows & halls", prompt: "a balcony above a wedding hall, garlands and a loudspeaker hanging", tier: 4, lights: ["tungsten", "tubelight"], vantages: ["balcony-rail", "pillar"] },
  { id: "temple-prakaram", label: "Temple prakaram", group: "Temple & festival", prompt: "the stone prakaram of a temple, lamp soot on the pillars and a cloth tied to one", tier: 2, lights: ["lantern", "moonlight"], vantages: ["pillar", "across-street"] },
  { id: "temple-pond", label: "Temple tank steps", group: "Temple & festival", prompt: "the granite steps of a temple tank, water green and still", tier: 2, lights: ["overcast", "moonlight"], vantages: ["reeds", "pillar"] },
  { id: "church-compound", label: "Church compound", group: "Temple & festival", prompt: "a church compound with a grotto and coconut palms", tier: 2, lights: ["overcast", "moonlight"], vantages: ["foliage", "pillar"] },
  { id: "festival-ground", label: "Festival ground", group: "Temple & festival", prompt: "a festival ground at night, generator light and stalls", tier: 1, lights: ["sodium", "tungsten"], vantages: ["between-cars", "pillar"] },

  { id: "tea-shop-back", label: "Tea shop back side", group: "Shops & halls", prompt: "the back side of a tea shop, stacked crates and a running tap", tier: 3, lights: ["tubelight", "tungsten"], vantages: ["behind-door", "partition-gap", "slats", "door-crack"] },
  { id: "toddy-shop", label: "Toddy shop", group: "Shops & halls", prompt: "a toddy shop with a thatch roof and long benches", tier: 3, lights: ["lantern", "tungsten"], vantages: ["cctv", "slats", "pillar"] },
  { id: "shop-back-room", label: "Shop back room", group: "Shops & halls", prompt: "a shop back room of cardboard boxes and a beaded curtain", tier: 5, lights: ["tubelight"], vantages: ["partition-gap", "door-crack", "slats"] },
  { id: "tailor-shop", label: "Tailor shop", group: "Shops & halls", prompt: "a tailor's shop with a mirror, bolts of cloth and a sewing machine", tier: 4, lights: ["tubelight", "tungsten"], vantages: ["desk-clutter", "mirror-edge", "door-crack"] },
  { id: "photo-studio", label: "Photo studio", group: "Shops & halls", prompt: "a small photo studio with a paper backdrop and a tripod", tier: 5, lights: ["softbox", "tungsten"], vantages: ["wardrobe-gap", "under-bed", "hidden-cam", "phone-propped", "door-crack", "mirror-edge"] },
  { id: "cyber-cabin", label: "Cyber cafe cabin", group: "Shops & halls", prompt: "a cyber cafe cabin with a partition on one side and a monitor on the shelf", tier: 5, lights: ["screen-glow"], vantages: ["desk-clutter", "partition-gap", "door-crack"], anchor: "the monitor glowing on the shelf in front of them, cables hanging", poses: ["chair-sit", "seated-edge", "seated-edge-back", "lap-facing"] },
  { id: "net-cabin", label: "Net cafe private cabin", group: "Shops & halls", prompt: "a narrow private net cafe cabin with a folding door, an upright plastic chair and a monitor on the desk", tier: 5, lights: ["screen-glow", "tubelight"], vantages: ["door-crack", "partition-gap", "hidden-cam"], anchor: "the monitor and desk against the back wall, the folding door behind them", poses: ["chair-sit", "lap-facing", "seated-edge", "bent-forward"] },
  { id: "atm-room", label: "ATM centre room", group: "Shops & halls", prompt: "a small ATM room with one machine on the wall and a tiled floor", tier: 4, lights: ["tubelight", "led-strip"], vantages: ["cctv", "door-crack", "grille"], anchor: "the machine on the wall in front of them, the glass door behind", poses: ["standing-front", "standing-back", "wall-front", "bent-forward"] },
  { id: "mall-trial-room", label: "Mall trial room", group: "Shops & halls", prompt: "a mall trial room with a curtain, mirror and hooks", tier: 5, lights: ["led-strip"], vantages: ["partition-gap", "curtain-gap", "mirror-edge"] },
  { id: "mall-stairwell", label: "Mall stairwell", group: "Shops & halls", prompt: "an empty mall stairwell, concrete steps and a fire door", tier: 4, lights: ["tubelight"], vantages: ["cctv", "pillar", "door-crack"] },
  { id: "library-aisle", label: "Library aisle", group: "Shops & halls", prompt: "a library aisle between two tall steel shelves, spine-out books either side", tier: 3, lights: ["tubelight"], vantages: ["desk-clutter", "pillar", "mesh-fence"], anchor: "shelves pressing close on both sides, the aisle running away from the lens", poses: ["standing-front", "standing-back", "wall-front", "bent-forward"] },
  { id: "college-corridor", label: "College corridor", group: "Shops & halls", prompt: "a college corridor with pillars and a notice board", tier: 3, lights: ["window", "overcast"], vantages: ["cctv", "pillar", "foliage"] },

  { id: "plantation-track", label: "Plantation track", group: "Outdoors", prompt: "a mud track between rubber trees, canopy dark above", tier: 2, lights: ["overcast", "moonlight"], vantages: ["foliage", "dense-bush"] },
  { id: "estate-line", label: "Estate labour line", group: "Outdoors", prompt: "a row of estate quarters with a common tap and drying clothes", tier: 3, lights: ["tungsten", "overcast"], vantages: ["door-crack", "washing-line"] },
  { id: "paddy-bund", label: "Paddy field bund", group: "Outdoors", prompt: "a narrow bund between flooded paddy fields at dusk", tier: 1, lights: ["overcast", "moonlight"], vantages: ["reeds", "foliage"] },
  { id: "highway-pullout", label: "Highway pullout", group: "Outdoors", prompt: "a gravel pullout off a highway, lorry tarpaulin and cane", tier: 2, lights: ["sodium", "moonlight"], vantages: ["between-cars", "reeds"] },
  { id: "viewpoint-parking", label: "Viewpoint parking", group: "Outdoors", prompt: "a hill viewpoint parking bay with a low parapet wall", tier: 3, lights: ["moonlight", "overcast"], vantages: ["cctv", "between-cars", "pillar"] },
  { id: "godown", label: "Godown", group: "Outdoors", prompt: "a godown of stacked sacks and one hanging bulb", tier: 4, lights: ["tungsten"], vantages: ["behind-door", "partition-gap", "slats", "door-crack"] },
  { id: "under-construction", label: "House under construction", group: "Outdoors", prompt: "an unfinished house shell, cement bags and exposed rods", tier: 4, lights: ["overcast", "tubelight"], vantages: ["pillar", "mesh-fence"] },
  { id: "bike-parking", label: "Two-wheeler parking", group: "Outdoors", prompt: "a row of parked two-wheelers under a shed", tier: 2, lights: ["tubelight", "overcast"], vantages: ["between-cars", "pillar"] },
];

export const SPOT_GROUPS = [...new Set(SPOTS.map((s) => s.group))];

export const TIER_LABEL: Record<SpotTier, string> = {
  1: "wide open",
  2: "public",
  3: "quiet corner",
  4: "semi-private",
  5: "private",
};

export function spotById(id: string): Spot {
  return SPOTS.find((s) => s.id === id) ?? SPOTS[0]!;
}