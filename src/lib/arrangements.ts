import type { CameraAngle, PoseTag } from "./camera";

export interface Arrangement {
  id: string;
  label: string;
  pose: PoseTag;
  camera?: CameraAngle;
}

/** Posture only. The action still supplies the contact. */
export const ARRANGE: Arrangement[] = [
  { id: "walking", label: "While walking", pose: "walking-hold" },
  { id: "standing", label: "Standing", pose: "standing-front" },
  { id: "standing-behind", label: "He behind her, standing", pose: "standing-back" },
  { id: "wall", label: "Against a wall", pose: "wall-front" },
  { id: "she-sits-he-stands", label: "She sits, he stands", pose: "seated-edge" },
  { id: "he-sits-she-stands", label: "He sits, she stands", pose: "chair-sit" },
  { id: "she-on-top", label: "She on top", pose: "straddle-facing" },
  { id: "she-on-top-away", label: "She on top, facing away", pose: "straddle-away" },
  { id: "he-on-top", label: "He on top", pose: "lying-back" },
  { id: "on-furniture", label: "Sitting on furniture", pose: "seated-edge-back" },
  { id: "on-wall", label: "Sitting on a wall", pose: "seated-edge-back", camera: "side" },
  { id: "on-lap", label: "On his lap", pose: "lap-facing" },
  { id: "her-back-to-lens", label: "Face to face, her back to lens", pose: "straddle-away", camera: "back" },
  { id: "his-back-to-lens", label: "Face to face, his back to lens", pose: "lap-facing", camera: "front" },
  { id: "lying-furniture", label: "Lying on furniture", pose: "lying-back" },
  { id: "lying-ground", label: "Lying on the ground", pose: "lying-back", camera: "high-angle" },
  { id: "all-fours", label: "On all fours", pose: "all-fours" },
  { id: "bent-over", label: "Bent over", pose: "bent-forward" },
  { id: "kneeling", label: "She kneeling", pose: "kneeling-upright" },
  { id: "prone", label: "Flat on her front", pose: "prone" },
];