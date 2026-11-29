export type PovMode = "voyeur" | "real";
import type { ActionCategoryId } from "./actions";
import type {
  AspectRatio,
  CameraAngle,
  Framing,
  TimeOfDay,
} from "./camera";
import type {
  PeopleCount,
  PersonFields,
  Relationship,
} from "./people";

export type Mode = "image" | "video";

export type { AspectRatio, CameraAngle, Framing, TimeOfDay };
export type { PeopleCount, PersonFields, Relationship, ActionCategoryId };

export interface SceneFormState {
  povMode: PovMode;
  vantageId: string;
  mode: Mode;
  actionCategory: ActionCategoryId;
  actionId: string;
  useCustomActionPrompt: boolean;
  customActionPrompt: string;
  regionIds: string[];
  peopleCount: PeopleCount;
  relationship: Relationship;
  people: PersonFields[];
  /** Specifically selected favorite people to include when using Group (5+). */
  groupPeople: PersonFields[];
  /** Simplified descriptors when peopleCount === "group" */
  crowdDescriptors: string;
  placeId: string;
  cameraAngle: CameraAngle;
  framing: Framing;
  aspectRatio: AspectRatio;
  timeOfDay: TimeOfDay;
  extraNotes: string;
  negativePrompt: string;
}

export interface FavoritePerson {
  id: string;
  name: string;
  person: PersonFields;
}

/** @deprecated kept for storage compatibility aliases */
export type PromptFormState = SceneFormState;

export interface BuiltPrompts {
  short: string;
  detailed: string;
  negative: string;
}

export interface RecentPrompt {
  id: string;
  createdAt: number;
  mode: Mode;
  subject: string;
  short: string;
  detailed: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  mode: Mode;
  icon: string;
  state: Partial<SceneFormState>;
}
