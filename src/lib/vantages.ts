import type { PovMode } from "./types";

/** 1 = open public, 5 = fully private. Drives which vantages are legal. */
export type VantageTier = 1 | 2 | 3 | 4 | 5;

export interface Vantage {
  id: string;
  label: string;
  /** Foreground clause. Always the FIRST clause of the prompt. */
  prompt: string;
  modes: PovMode[];
  tiers: VantageTier[];
  /** Vertical sense the camera must follow. */
  tilt?: "high" | "low";
}

/** Voyeur vantages: something blurred or dark between lens and subject. */
const VOYEUR: Vantage[] = [
  { id: "binocular", label: "Through binoculars", prompt: "Shot through binocular barrels, a black circular mask at the frame edges, the subject small and centred", modes: ["voyeur"], tiers: [1, 2, 3] },
  { id: "phone-zoom", label: "Phone at full zoom", prompt: "Shot on a phone at full digital zoom, softened detail, visible noise, edges smeared", modes: ["voyeur"], tiers: [1, 2, 3] },
  { id: "superzoom", label: "Superzoom at 1000mm", prompt: "Shot with a superzoom bridge camera at full reach, compressed perspective, atmospheric shimmer and haze", modes: ["voyeur"], tiers: [1, 2, 3] },
  { id: "dense-bush", label: "From inside a bush", prompt: "Shot from inside a dense bush, leaves close to the lens and blurred wide across the frame", modes: ["voyeur"], tiers: [2, 3] },
  { id: "grille", label: "Through a window grille", prompt: "Shot through a window grille, dark vertical bars crossing the frame", modes: ["voyeur"], tiers: [3, 4, 5] },
  { id: "compound-wall", label: "Over a compound wall", prompt: "Shot over a compound wall, the rough wall top blurred across the lower frame", modes: ["voyeur"], tiers: [2, 3] },
  { id: "terrace-above", label: "Down from a terrace", prompt: "Shot down from a terrace one floor above, the floor and the tops of heads in view", modes: ["voyeur"], tiers: [3, 4], tilt: "high" },
  { id: "parked-glass", label: "From a parked vehicle", prompt: "Shot from inside a parked vehicle through the glass, dust and a faint reflection on the pane", modes: ["voyeur"], tiers: [3, 4] },
  { id: "mosquito-net", label: "Through a mosquito net", prompt: "Shot through a mosquito net, a soft grey mesh lying over the whole frame", modes: ["voyeur"], tiers: [4, 5] },
  { id: "bamboo-blind", label: "Through a bamboo blind", prompt: "Shot through a bamboo chick blind, thin split-cane lines across the foreground", modes: ["voyeur"], tiers: [3, 4, 5] },
  { id: "crowd-heads", label: "Over passing heads", prompt: "Shot from the footpath over the heads and shoulders of passers-by, those figures dark and out of focus", modes: ["voyeur"], tiers: [1, 2] },
  { id: "across-street", label: "From a doorway opposite", prompt: "Shot from a doorway across the street, blurred traffic crossing between lens and subject", modes: ["voyeur"], tiers: [2, 3] },
  { id: "ventilator", label: "Through a ventilator", prompt: "Shot through a high wall ventilator, a narrow slot of a frame, the rest of the wall black", modes: ["voyeur"], tiers: [4, 5] },
  { id: "hidden-cam", label: "Hidden corner camera", prompt: "Shot on a small hidden camera wedged in the corner of the room near the ceiling, wide lens, slight barrel bend, cool washed colour, everything a little distant and small", modes: ["voyeur"], tiers: [4, 5], tilt: "high" },
  { id: "cctv", label: "CCTV", prompt: "Shot on a wall-mounted CCTV camera high in the corner, looking down, flat washed colour, faint sensor grain, everything slightly grey", modes: ["voyeur"], tiers: [1, 2, 3, 4], tilt: "high" },
  { id: "wardrobe-gap", label: "From inside a wardrobe", prompt: "Shot from inside a wardrobe through the gap where the door is left ajar, dark timber edges closing in both sides of the frame, a hanger arm in the near dark", modes: ["voyeur"], tiers: [4, 5] },
  { id: "behind-door", label: "From behind the door", prompt: "Shot from behind a door standing half open, the dark edge of the door a hard band down one side of the frame", modes: ["voyeur"], tiers: [4, 5] },
  { id: "under-bed", label: "From under the bed", prompt: "Shot from floor level under the bed, the dark bed frame and a sagging spring across the top of the frame, dust and one slipper in the near foreground", modes: ["voyeur"], tiers: [4, 5], tilt: "low" },
  { id: "desk-clutter", label: "Past a desk", prompt: "Shot from a desk past the edge of a laptop and a steel tumbler, both large and soft in the near foreground", modes: ["voyeur"], tiers: [3, 4] },
  { id: "shoe-rack", label: "From behind a shoe rack", prompt: "Shot from low behind a shoe rack, the slats and a few sandals dark across the foreground", modes: ["voyeur"], tiers: [3, 4] },
  { id: "partition-gap", label: "Through a partition gap", prompt: "Shot through the gap where two plywood partitions meet, a narrow vertical slice of the room, dark board edges either side", modes: ["voyeur"], tiers: [3, 4] },
  { id: "phone-propped", label: "From a propped phone", prompt: "Shot from a phone propped on a shelf, tilted a few degrees, the shelf edge running along the bottom of the frame", modes: ["voyeur"], tiers: [4, 5] },
  { id: "almirah-mirror", label: "In a wardrobe mirror", prompt: "Shot as a reflection in a wardrobe mirror, a soft smear across the glass and the frame edge in view", modes: ["voyeur"], tiers: [3, 4] },
  { id: "curtain-gap", label: "Through a curtain gap", prompt: "Shot through a half-open curtain from just outside the room, the blurred curtain edge filling the left third of the frame", modes: ["voyeur"], tiers: [3, 4, 5] },
  { id: "seat-backs", label: "Over the seat backs", prompt: "Shot from two rows back over the silhouetted heads and seat backs of the row in front, those heads dark and out of focus", modes: ["voyeur"], tiers: [1, 2], tilt: "low" },
  { id: "foliage", label: "Through foliage", prompt: "Shot through dense foreground foliage, out-of-focus leaves and a few thin branches crossing the frame edges", modes: ["voyeur"], tiers: [2, 3] },
  { id: "slats", label: "Through bamboo slats", prompt: "Shot through vertical bamboo slats, the dark slats soft and out of focus in the foreground", modes: ["voyeur"], tiers: [3, 4, 5] },
  { id: "keyhole", label: "Through a keyhole", prompt: "Shot through a hotel door keyhole, circular soft vignette and slight barrel distortion at the frame edges", modes: ["voyeur"], tiers: [4, 5] },
  { id: "door-crack", label: "Through a door left ajar", prompt: "Shot through a door left a hand's width ajar, a bright vertical sliver of corridor light down one side and the dark door edge cutting the frame", modes: ["voyeur"], tiers: [4, 5] },
  { id: "washing-line", label: "Past hanging washing", prompt: "Shot past a line of hanging washing, the cloth soft and out of focus across the foreground", modes: ["voyeur"], tiers: [3, 4] },
  { id: "pillar", label: "From behind a pillar", prompt: "Shot from behind a pillar, its hard vertical edge cutting the left of the frame", modes: ["voyeur"], tiers: [1, 2, 3] },
  { id: "window-glass", label: "Through a window pane", prompt: "Shot from outside through a window pane, faint ghost reflections on the glass and the sill line across the lower frame", modes: ["voyeur"], tiers: [2, 3] },
  { id: "car-seat-gap", label: "Between front seat backs", prompt: "Shot from the front seat through the gap between the two seat backs, both headrests dark in the foreground", modes: ["voyeur"], tiers: [2, 3] },
  { id: "mirror-edge", label: "Past a mirror edge", prompt: "Shot from a doorway past the edge of a mirror, the dark mirror frame in the near foreground", modes: ["voyeur"], tiers: [4, 5] },
  { id: "mesh-fence", label: "Through a mesh fence", prompt: "Shot through a chain-link fence, the mesh out of focus across the whole foreground", modes: ["voyeur"], tiers: [2, 3] },
  { id: "between-cars", label: "Between parked cars", prompt: "Shot from between two parked cars, both car bodies dark and out of focus at the frame edges", modes: ["voyeur"], tiers: [2, 3] },
  { id: "reeds", label: "From low behind reeds", prompt: "Shot low from behind tall reeds, the stalks crossing the frame and out of focus", modes: ["voyeur"], tiers: [2, 3], tilt: "low" },
  { id: "balcony-rail", label: "Past a balcony rail", prompt: "Shot from an adjoining balcony past a rusted iron railing, the bars soft in the foreground", modes: ["voyeur"], tiers: [3, 4] },
];

/** Real vantages: clean, unobstructed, but still unstaged and available-light. */
const REAL: Vantage[] = [
  { id: "eye-level-doc", label: "Straight on, eye level", prompt: "Straight-on documentary photograph at eye level, nothing in the way, subject centred in the frame", modes: ["real"], tiers: [1, 2, 3, 4, 5] },
  { id: "side-natural", label: "Side view, few paces off", prompt: "Unposed side view from a few paces away at natural eye height, nothing between lens and subject", modes: ["real"], tiers: [1, 2, 3, 4, 5] },
  { id: "wide-establish", label: "Wide, across the space", prompt: "Wide natural view from across the space, both figures small within the setting", modes: ["real"], tiers: [1, 2, 3, 4, 5] },
  { id: "over-shoulder", label: "Close over the shoulder", prompt: "Close over-the-shoulder view from just behind, as if standing at their shoulder", modes: ["real"], tiers: [1, 2, 3, 4, 5] },
  { id: "seated-height", label: "Low, seated height", prompt: "Low available-light view from seated height, natural and unstaged", modes: ["real"], tiers: [1, 2, 3, 4, 5] },
  { id: "three-quarter", label: "Three-quarter, few paces off", prompt: "Three-quarter view from a few paces off, clear line of sight, nothing in the foreground", modes: ["real"], tiers: [1, 2, 3, 4, 5] },
];

export const VANTAGES: Vantage[] = [...VOYEUR, ...REAL];

/** Every vantage legal for a mode — what the Vantage chip lists. */
export function vantagesFor(mode: PovMode): Vantage[] {
  return VANTAGES.filter((v) => v.modes.includes(mode));
}

/** Legal vantages for a mode at a tier. Room preference is weighted, not exclusive. */
export function vantagePool(
  mode: PovMode,
  tier: number,
  preferred: string[] = []
): Vantage[] {
  const modePool = VANTAGES.filter((v) => v.modes.includes(mode));
  const inTier = modePool.filter((v) => v.tiers.includes(tier as VantageTier));
  const extra = modePool.filter(
    (v) => preferred.includes(v.id) && !inTier.includes(v)
  );
  const base = inTier.length ? [...inTier, ...extra] : modePool;
  const bias = base.filter((v) => preferred.includes(v.id));
  // Bias entries appear twice, so the room leans its own way without excluding others.
  return [...bias, ...base];
}

export function resolveVantage(
  state: { povMode: PovMode; vantageId?: string; placeId?: string; actionId?: string },
  tier: number,
  forceVoyeur: boolean,
  preferred: string[] = []
): Vantage {
  const mode: PovMode = forceVoyeur ? "voyeur" : state.povMode;
  const explicit = VANTAGES.find(
    (v) => v.id === state.vantageId && v.modes.includes(mode)
  );
  if (explicit) return explicit;
  const pool = vantagePool(mode, tier, preferred);
  const seed = `${mode}|${tier}|${state.placeId ?? ""}|${state.actionId ?? ""}`;
  let h = 0;
  for (let i = 0; i < seed.length; i += 1) h = (h * 31 + seed.charCodeAt(i)) % 100000;
  return pool[h % pool.length]!;
}