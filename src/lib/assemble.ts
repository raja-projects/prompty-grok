import {
  type Settings,
  type Light,
  CLASS_CLAUSE,
  ETH_LABEL,
  LIGHT_LABEL,
  NEGATIVE,
  REALISM,
  stripExpressions,
} from "./settings";
import {
  POSE_CAMERA,
  CAMERA_ANGLES,
  FRAMINGS,
  SHEET_RULE,
  type PoseTag,
  type CameraAngle,
} from "./camera";
import { clothState, coverNeedsSheet, type CoverOpts } from "./cover";
import {
  CONTACT,
  CONTACT_CAMERA,
  BASE,
  FRONT_ACTIONS,
  BREAST_ACTIONS,
  REAR_ACTIONS,
  GENERIC,
  type ContactAction,
} from "./contacts";
import { MODIFIER, type ModifierKey } from "./modifiers";
import { findDress, findHair, femaleDresses, frontPhrase, frontOpenPhrase, type DressDef } from "./wardrobe";
import { TOUCH } from "./touches";
import { applyCast, castFor } from "./pronoun";
import { resolveVantage } from "./vantages";

const ROOM_BIAS: Record<Settings["room"], string[]> = {
  bedroom: ["door-crack", "mirror-edge", "curtain-gap"],
  kitchen: ["door-crack", "curtain-gap"],
  bathroom: ["door-crack", "mirror-edge"],
  balcony: ["balcony-rail", "window-glass"],
};

const GEMINI_TAIL = ", phone photo, no flash, natural grain";

const TITLE: Record<Settings["room"], string> = {
  bedroom: "Editorial bedroom photograph",
  kitchen: "Editorial kitchen photograph",
  bathroom: "Editorial bathroom photograph",
  balcony: "Editorial balcony photograph",
};

function anglePrompt(id: string): string {
  return CAMERA_ANGLES.find((a) => a.id === id)?.prompt ?? "side profile";
}

function framingPrompt(id: string): string {
  return FRAMINGS.find((f) => f.id === id)?.prompt ?? "full-body framing";
}

function subject(s: Settings): string {
  const eth = ETH_LABEL[s.ethnicity];
  const woman =
    s.femaleAge < 19
      ? `a girl of ${s.femaleAge}`
      : `an adult woman of ${s.femaleAge}`;

  const man2 = s.maleAge + 3;
  const man3 = s.maleAge + 7;

  let who = `a ${eth} couple`;
  if (s.genderMix === "solo-f") who = `a ${eth} woman`;
  else if (s.genderMix === "ff") who = `two ${eth} women`;
  else if (s.genderMix === "mmf") who = `a ${eth} woman and two men`;
  else if (s.genderMix === "ffm") who = `two ${eth} women and a man`;
  else if (s.genderMix === "mmmf") who = `a ${eth} woman and three men`;
  else if (s.genderMix === "crowd") who = `a ${eth} crowd`;

  let ages = woman;
  if (s.genderMix === "ff") ages = `two adult women, ${s.femaleAge} and ${s.femaleAge + 2}`;
  else if (s.genderMix === "mf") ages = `${woman} and a man of ${s.maleAge}`;
  else if (s.genderMix === "mmf") ages = `${woman} and two adult men, ${s.maleAge} and ${man2}`;
  else if (s.genderMix === "ffm") ages = `two adult women, ${s.femaleAge} and ${s.femaleAge + 2}, and an adult man of ${s.maleAge}`;
  else if (s.genderMix === "mmmf") ages = `${woman} and three adult men, ${s.maleAge}, ${man2} and ${man3}`;
  else if (s.genderMix === "crowd") ages = `${woman} and several adult men`;

  const herHair = findHair(s.femaleAge, s.femaleHair, true)?.state ?? "her thick hair loose";
  const hisHair = findHair(s.maleAge, s.maleHair, false)?.state ?? "his hair short";
  const manyMen =
    s.genderMix === "mmf" || s.genderMix === "mmmf" || s.genderMix === "crowd";
  const hair =
    s.genderMix === "solo-f"
      ? herHair
      : s.genderMix === "ff"
        ? `${herHair}, the other woman with her hair tied back`
        : `${herHair}, ${manyMen ? "each man with short hair" : hisHair}`;

  const body = s.bodyNote.trim() ? `, ${s.bodyNote.trim()}` : "";

  return `${who}, ${ages}, ${hair}${body}`;
}

function tint(state: string, colour: string): string {
  if (!colour) return state;
  return state.replace(/^(the [a-z-]+)/, `$1 in ${colour}`);
}

/** Garment name plus where the cloth sits. Never anatomy, only cloth. */
function cloth(
  d: DressDef | undefined,
  colour: string,
  level: Settings["covering"],
  opts: CoverOpts,
): string {
  const state = clothState(level, opts);
  if (!d) return state;
  return `${d.label.toLowerCase()}${colour ? ` in ${colour}` : ""}, ${state}`;
}

function dress(s: Settings, contact?: ContactAction): string {
  const rear = !!contact && REAR_ACTIONS.includes(contact);
  const opts: CoverOpts = {
    rear,
    front: !!contact && FRONT_ACTIONS.includes(contact),
    breast: !!contact && BREAST_ACTIONS.includes(contact),
    age: s.femaleAge,
  };

  const cover = cloth(
    findDress(s.femaleAge, s.femaleDress, true),
    s.femaleColour,
    s.covering,
    opts,
  );

  if (s.genderMix === "solo-f") return cover;
  if (s.genderMix === "ff") {
    const list = femaleDresses(s.femaleAge);
    const other = list.find((x) => x.id !== s.femaleDress) ?? list[0];
    return `${cover}; the other woman in ${cloth(other, s.femaleColour, "sexy", opts)}`;
  }

  const m = findDress(s.maleAge, s.maleDress, false);
  const many = s.genderMix === "mmf" || s.genderMix === "mmmf" || s.genderMix === "crowd";
  const manLabel = m ? `${m.label.toLowerCase()}, ` : "";
  const manState = m ? tint(m.state, s.maleColour) : "his shirt open";
  // Hand-in-cloth: the fly has to be named open, or the hand lands on denim.
  const opened =
    contact === "dick-hold" || contact === "dick-suck"
      ? ", the fly open and dragged clear"
      : "";
  return `${cover}; ${
    many
      ? `each man in ${manLabel}${manState.replace(/\bthe /g, "")}`
      : `${manLabel}${manState.replace(/^the /, "his ")}`
  }${opened}`;
}

function cameraClause(
  s: Settings,
  pose: PoseTag,
  contact?: ContactAction,
  camOverride?: CameraAngle,
  tilt?: "high" | "low",
): string {
  if (s.camera === "manual" && s.cameraOverride.trim()) {
    return s.cameraOverride.trim();
  }
  if (camOverride) {
    const frame = POSE_CAMERA[pose].framing;
    return `${anglePrompt(camOverride)}, ${framingPrompt(frame)}, ${LENS[frame]}`;
  }
  const c = contact ? CONTACT[contact] : undefined;
  const o = contact ? CONTACT_CAMERA[contact]?.[pose] : undefined;
  const angle = tilt === "high" ? "high-angle" : tilt === "low" ? "low-angle" : o ? o.camera : c ? c.camera : POSE_CAMERA[pose].cameraAngle;
  const frame = o ? o.framing : c ? c.framing : POSE_CAMERA[pose].framing;
  return `${anglePrompt(angle)}, ${framingPrompt(frame)}, ${LENS[frame]}`;
}

function extraCast(s: Settings): string {
  switch (s.genderMix) {
    case "mmf":
      return "the second man close at her head, one hand in her hair";
    case "ffm":
      return "the second woman at her shoulder, her hand on her hip";
    case "mmmf":
      return "the other two men close at her head and her side, hands on her shoulder and hip";
    case "crowd":
      return "more men close around her, hands on her hips, shoulders and waist";
    default:
      return "";
  }
}

function texture(s: Settings): string {
  const base = `anatomically correct, matte skin, visible pores, ${REALISM}`;
  if (s.gemini) return base;
  return s.length === "short" ? base : `${base}, slight film grain`;
}

function cap(t: string): string {
  return t.charAt(0).toUpperCase() + t.slice(1);
}

const LENS: Record<string, string> = {
  "extreme-close-up": "100mm macro",
  "close-up": "85mm f/2",
  medium: "50mm f/2.8",
  "half-body": "50mm f/2.8",
  "3/4-body": "40mm f/4",
  "full-body": "35mm f/4",
  wide: "24mm f/5.6",
};

const RED = /\b(flushed|blushing|blush|aroused|reddish|red)\b/gi;

/** Contacts that carry their own posture; BASE would contradict them. */
const GESTURE: ContactAction[] = ["dick-hold", "her-hand-on-his-chest", "her-fingers-in-his-mouth", "wrist-hold-her", "foot-hold", "back-scratch", "spank", "nipple-pinch"];

/** No red-face words. Strips them and tidies the punctuation they leave. */

/** What she is braced on, per place family. Fills the `surface` token. */
function brace(id: string): string {
  if (/kitchen|tea-shop|tailor|toddy/.test(id)) return "the counter";
  if (/godown|under-construction|paddy|beach|waterfall|floor/.test(id)) return "the floor";
  if (/corridor|temple|prakaram|wall/.test(id)) return "the wall";
  if (/bedroom|lodge|hotel|hostel|serviced|jacuzzi|spa|theatre|cinema|bus|train|auto|car|cyber|net|library|mall|photo/.test(id)) return "the seat";
  return "the surface";
}

function stripRed(t: string, surface: string): string {
  return t
    .replace(RED, "")
    .replace(/\s+,/g, ",")
    .replace(/,\s*,/g, ",")
    .replace(/\.\s*\./g, ".")
    .replace(/(^|\s)-(?=\w)/g, "$1")
    .replace(/\bthe surface\b/g, surface)
    .replace(/\s{2,}/g, " ")
    .trim();
}

export interface Assembled {
  prompt: string;
  negative: string;
  pose: PoseTag;
  sheet: boolean;
  light: Light;
}

export interface PlaceArg {
  id: string;
  prompt: string;
  tier: number;
  vantages: string[];
  anchor?: string;
  group?: string;
}

export function assemblePrompt(
  s: Settings,
  pose?: PoseTag,
  contact?: ContactAction,
  modifiers: ModifierKey[] = [],
  place?: PlaceArg,
  camOverride?: CameraAngle,
): Assembled {
  const allowed = place?.poses;
  const tag: PoseTag =
    pose && POSE_CAMERA[pose] && (!allowed || allowed.includes(pose))
      ? pose
      : (allowed?.[0] ?? "standing-front");
  const light: Light =
    place && !place.lights.includes(s.light) ? (place.lights[0] as Light) : s.light;
  const cast = castFor(s.genderMix, contact);
  const touch = s.touch ? TOUCH[s.touch] : undefined;
  const base = contact && !GESTURE.includes(contact) ? BASE[tag] : undefined;

  // {front} is always his clothing, so no gender is needed. Where there is no
  // man in frame the token is overridden rather than left dangling.
  const manDress = findDress(s.maleAge, s.maleDress, false)?.id ?? "";
  const front =
    contact === "dick-hold" || contact === "dick-suck"
      ? frontOpenPhrase(manDress)
      : s.genderMix === "ff"
        ? "the front of the other woman's body"
        : s.genderMix === "solo-f"
          ? "the front of her body"
          : frontPhrase(manDress);

  const clause = contact
    ? (CONTACT[contact].clauses[tag] ?? GENERIC[contact])?.replace("{front}", front)
    : undefined;

  // The contact leads. The pose line only supports it.

  const mods = modifiers
    .slice(0, 2)
    .map((m) => MODIFIER[m]?.clause && applyCast(MODIFIER[m].clause, cast))
    .filter(Boolean) as string[];

  const castExtra = extraCast(s);
  const core = touch
    ? clause
      ? `${touch.pretext}; ${applyCast(clause, cast)}; ${touch.witness}`
      : `${applyCast(POSE_CAMERA[tag].note, cast)}; ${touch.witness}`
    : base && clause
      ? `${applyCast(clause, cast)}; ${applyCast(base, cast)}`
      : applyCast(POSE_CAMERA[tag].note, cast);

  const withCast = castExtra && !touch ? `${core}; ${castExtra}` : core;

  const hands =
    s.genderMix === "solo-f"
      ? ""
      : s.genderMix === "mf"
        ? " He has exactly two hands, each hand on its own arm."
        : " Each person has exactly two hands, each hand on its own arm.";

  const raw = cap(mods.length ? `${withCast}; ${mods.join("; ")}` : withCast) + hands;
  const geometry = s.expressions ? raw : stripExpressions(raw);
  const bed =
    /bedroom|lodge-room|hotel-room|hostel-room|serviced-apt|jacuzzi|spa-room/.test(
      place?.id ?? s.room,
    );
  const sheet = coverNeedsSheet(s.covering, contact) && bed;

  const tier = place?.tier ?? 5;
  const bias = place?.vantages ?? ROOM_BIAS[s.room];
  const secluded = !!contact && tier <= 3 && s.pov !== "real";
  const v = resolveVantage(
    { povMode: s.pov, vantageId: s.vantage, placeId: place?.id ?? s.room },
    tier,
    secluded,
    bias,
  );
  const setting = place
    ? `${cap(place.prompt)} with ${subject(s)}`
    : `${TITLE[s.room]} of ${subject(s)}`;
  const anchor = place?.anchor ? ` ${cap(place.anchor)}.` : "";
  const indoor = !/Beach|Outdoors|Street/.test(place?.group ?? "");
  const finish = s.klass && indoor ? ` ${cap(CLASS_CLAUSE[s.klass])}.` : "";
  const head = `${cap(v.prompt)}. ${setting}.${anchor}${finish}`;
  const clothLine = `${cap(dress(s, contact))}.`;
  const surface = brace(place?.id ?? s.room);
  const cam = cap(cameraClause(s, tag, contact, camOverride, v.tilt));

  if (s.mode === "B") {
    const drift =
      s.genderMix === "ff"
        ? "move her hands to the other woman's hips"
        : "move his hands to her hips";
    return {
      prompt: stripRed(`${head} ${geometry}. Keep both faces 100% identical to the references. If the arrangement drifts, ${drift}. ${clothLine} ${cam}. The contact point stays clear to the lens. ${cap(LIGHT_LABEL[light])}. ${cap(texture(s))}, ${s.ratio}.`, surface),
      negative: NEGATIVE,
      pose: tag,
      sheet,
      light,
    };
  }

  const sheetClause = sheet ? ` ${SHEET_RULE}.` : "";

  return {
    prompt: stripRed(`${head} ${geometry}.${sheetClause} ${clothLine} ${cam}. The contact point stays clear to the lens. ${cap(LIGHT_LABEL[light])}. ${cap(texture(s))}, ${s.ratio}${s.gemini ? GEMINI_TAIL : ""}.`, surface),
    negative: NEGATIVE,
    pose: tag,
    sheet,
    light,
  };
}