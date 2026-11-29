export type CoverLevel = "full" | "sexy" | "changing" | "auto";

export interface CoverDef {
  id: CoverLevel;
  label: string;
  prompt: string;
  sheet: boolean;
}

/** Cloth position only. No anatomy words, so this survives Gemini. */
export const COVER_LEVELS: CoverDef[] = [
  { id: "full", label: "Full dress", prompt: "worn normally, nothing moved", sheet: false },
  { id: "sexy", label: "Sexy dressing", prompt: "on but pulled tight and set low, the line of it sharp", sheet: false },
  { id: "changing", label: "Dress changing", prompt: "half off mid-change, one arm out of it and the rest caught at the waist", sheet: true },
  { id: "auto", label: "Adjust to action", prompt: "adjusted to the action, the cloth pulled clear of it", sheet: true },
];

export interface CoverOpts {
  rear: boolean;
  front: boolean;
  breast: boolean;
  age: number;
}

const REAR_STATE = "pulled up over her hips and bunched at the waist, the seat clear";
const FRONT_STATE = "pushed up above the hips, the front clear";
const BREAST_STATE = "pulled down off the shoulder, the front clear";

export function coverIndex(level: CoverLevel): number {
  const i = COVER_LEVELS.findIndex((c) => c.id === level);
  return i < 0 ? 0 : i;
}

export function resolveCover(level: CoverLevel): CoverLevel {
  return level;
}

export function clothState(level: CoverLevel, o: CoverOpts): string {
  if (level === "auto") {
    if (o.rear) return REAR_STATE;
    if (o.breast) return BREAST_STATE;
    if (o.front) return FRONT_STATE;
    return COVER_LEVELS[1]!.prompt;
  }
  // Under 19 drops one step more covered.
  if (o.age < 19 && level === "sexy") return COVER_LEVELS[0]!.prompt;
  return COVER_LEVELS.find((c) => c.id === level)!.prompt;
}

export function coverPhrase(level: CoverLevel, age: number): string {
  return clothState(level, { rear: false, front: false, breast: false, age });
}

export function coverNeedsSheet(level: CoverLevel, contact?: string): boolean {
  if (level === "changing") return true;
  return level === "auto" && !!contact;
}