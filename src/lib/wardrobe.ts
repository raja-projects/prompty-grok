// Outfit and hair banks. `state` is what the camera sees from the front,
// `rear` is what it sees from behind. Never put a seat claim in `state`
// and never put a front claim in `rear`.

export type FemaleBand = "preteen" | "teen" | "young" | "woman";
export type MaleBand = "boy" | "teenboy" | "youngman" | "man" | "midage" | "old";

export function femaleBand(age: number): FemaleBand {
  if (age <= 13) return "preteen";
  if (age <= 21) return "teen";
  if (age <= 27) return "young";
  return "woman";
}

export function maleBand(age: number): MaleBand {
  if (age <= 13) return "boy";
  if (age <= 19) return "teenboy";
  if (age <= 30) return "youngman";
  if (age <= 45) return "man";
  if (age <= 60) return "midage";
  return "old";
}

export interface DressDef {
  id: string;
  label: string;
  state: string;
  rear?: string;
}

export const FEMALE_DRESS: Record<FemaleBand, DressDef[]> = {
  preteen: [
    { id: "pattu-pavada", label: "Pattu pavada", state: "the pavada pulled up over her hips, the seat clear, the blouse on", rear: "the pavada pulled up over her hips, the seat clear" },
    { id: "pavada-blouse", label: "Pavada and blouse", state: "the pavada pulled up over her hips, the seat clear, the blouse on", rear: "the pavada pulled up over her hips, the seat clear" },
    { id: "pavada-dhavani", label: "Pattu pavada, upper cloth", state: "the pavada pulled up over her hips, the seat clear, the upper cloth over one shoulder", rear: "the upper cloth thrown forward and the pavada pulled up over her hips, the seat clear" },
    { id: "dhavani", label: "Dhavani", state: "the skirt pulled up over her hips, the seat clear, the upper cloth over one shoulder", rear: "the upper cloth thrown forward and the skirt pulled up over her hips, the seat clear" },
    { id: "half-saree", label: "Half saree", state: "the skirt pulled up over her hips, the seat clear, the upper cloth loose over one shoulder", rear: "the upper cloth thrown forward and the skirt pulled up over her hips, the seat clear" },
    { id: "churidar", label: "Churidar", state: "the kurta to the hip", rear: "the kurta pulled up over her hips, the seat clear in the churidar" },
    { id: "skirt-top", label: "Skirt and top", state: "the skirt pulled up over her hips, the seat clear, the top on", rear: "the skirt pulled up over her hips, the seat clear" },
    { id: "long-skirt", label: "Long skirt and top", state: "the long skirt to the ankle, the top on", rear: "the long skirt to the ankle" },
    { id: "frock", label: "Frock", state: "the frock to the knee", rear: "the frock to the knee" },
    { id: "midi-frock", label: "Midi frock", state: "the frock to the calf", rear: "the frock to the calf" },
    { id: "school-uniform", label: "School uniform", state: "the pinafore to the knee, the shirt tucked", rear: "the pinafore to the knee" },
    { id: "jeans-top", label: "Jeans and top", state: "the jeans at the hip, the top on", rear: "the jeans at the hip" },
    { id: "shorts-tshirt", label: "Shorts and T-shirt", state: "the shorts to the thigh, the t-shirt on", rear: "the shorts to the thigh" },
    { id: "nightie", label: "Nightie", state: "the nightie pulled up over her hips, the seat clear", rear: "the nightie pulled up over her hips, the seat clear" },
  { id: "long-frock", label: "Long frock", state: "the long frock to the ankle" },
    { id: "party-frock", label: "Party frock", state: "the frock to the knee, the sash tied" },
    { id: "kurti-leggings", label: "Kurti and leggings", state: "the kurti to the thigh" },
    { id: "salwar", label: "Salwar kameez", state: "the kameez to the thigh" },
    { id: "skirt-blouse", label: "Skirt and blouse", state: "the skirt pulled up over her hips, the seat clear" },
    { id: "jumpsuit", label: "Jumpsuit", state: "the jumpsuit to the ankle" },
    { id: "maxi-frock", label: "Maxi frock", state: "the maxi to the ankle" },
    { id: "leggings-top", label: "Leggings and top", state: "the top to the thigh" },
  ],
  teen: [
    { id: "half-saree", label: "Half saree", state: "the skirt pulled up over her hips, the seat clear, the upper cloth loose over one shoulder", rear: "the upper cloth thrown forward and the skirt pulled up over her hips, the seat clear" },
    { id: "cotton-saree", label: "Cotton saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "saree-pallu", label: "Saree, pallu over shoulder", state: "wrapped to the hip, the pallu over her shoulder", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "saree-half-draped", label: "Saree, half draped", state: "wrapped to the hip, the pallu loose", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "churidar", label: "Churidar", state: "the kurta to the hip", rear: "the kurta pulled up over her hips, the seat clear in the churidar" },
    { id: "kurti-leggings", label: "Kurti and leggings", state: "the kurti to the thigh", rear: "the kurti pulled up over her hips, the seat clear in the leggings" },
    { id: "kurti-skirt", label: "Kurti and skirt", state: "the kurti to the thigh, the skirt pulled up over her hips, the seat clear", rear: "the kurti pulled up, the skirt pulled up over her hips, the seat clear" },
    { id: "salwar", label: "Salwar kameez", state: "the kameez to the thigh", rear: "the kameez pulled up over her hips, the seat clear in the salwar" },
    { id: "jeans-top", label: "Jeans and top", state: "the jeans at the hip, the top on", rear: "the jeans at the hip" },
    { id: "tshirt-jeans", label: "T-shirt and jeans", state: "the jeans at the hip, the t-shirt on", rear: "the jeans at the hip" },
    { id: "shorts-top", label: "Shorts and top", state: "the shorts to the thigh, the top on", rear: "the shorts to the thigh" },
    { id: "college-uniform", label: "College uniform", state: "the skirt pulled up over her hips, the seat clear, the shirt tucked", rear: "the skirt pulled up over her hips, the seat clear" },
    { id: "pattu-pavada", label: "Pattu pavada", state: "the pavada pulled up over her hips, the seat clear, the blouse on", rear: "the pavada pulled up over her hips, the seat clear" },
    { id: "nightie", label: "Nightie", state: "the nightie pulled up over her hips, the seat clear", rear: "the nightie pulled up over her hips, the seat clear" },
    { id: "long-skirt", label: "Long skirt and top", state: "the long skirt to the ankle, the top on", rear: "the long skirt to the ankle" },
  { id: "anarkali", label: "Anarkali", state: "the anarkali to the calf" },
    { id: "sharara", label: "Sharara", state: "the sharara to the ankle, the kameez to the thigh" },
    { id: "lehenga", label: "Lehenga", state: "the lehenga skirt pulled up over her hips, the seat clear" },
    { id: "kurti-palazzo", label: "Kurti and palazzo", state: "the kurti to the thigh" },
    { id: "long-kurta", label: "Long kurta", state: "the kurta to the knee" },
    { id: "saree-belt", label: "Saree with belt", state: "wrapped to the hip, the pallu across it, a belt at the waist" },
    { id: "crop-skirt", label: "Crop top and skirt", state: "the skirt pulled up over her hips, the seat clear" },
    { id: "jumpsuit", label: "Jumpsuit", state: "the jumpsuit to the ankle, the back open" },
    { id: "maxi-dress", label: "Maxi dress", state: "the maxi to the ankle" },
    { id: "dungaree", label: "Dungaree", state: "the dungaree to the knee" },
  ],
  young: [
    { id: "kasavu-saree", label: "Kasavu saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "silk-saree", label: "Silk saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "cotton-saree", label: "Cotton saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "chiffon-saree", label: "Chiffon saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "office-saree", label: "Saree, office wear", state: "wrapped to the hip, the pallu pinned at the shoulder", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "night-saree", label: "Cotton night saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "saree-jacket", label: "Saree with jacket", state: "wrapped to the hip, the pallu across it, a fitted jacket over", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "churidar", label: "Churidar", state: "the kurta to the hip", rear: "the kurta pulled up over her hips, the seat clear in the churidar" },
    { id: "kurti-leggings", label: "Kurti and leggings", state: "the kurti to the thigh", rear: "the kurti pulled up over her hips, the seat clear in the leggings" },
    { id: "salwar", label: "Salwar kameez", state: "the kameez to the thigh", rear: "the kameez pulled up over her hips, the seat clear in the salwar" },
    { id: "jeans-top", label: "Jeans and top", state: "the jeans at the hip, the top on", rear: "the jeans at the hip" },
    { id: "shirt-jeans", label: "Shirt and jeans", state: "the jeans at the hip, the shirt on", rear: "the jeans at the hip" },
    { id: "tshirt-jeans", label: "T-shirt and jeans", state: "the jeans at the hip, the t-shirt on", rear: "the jeans at the hip" },
    { id: "leggings-top", label: "Leggings and long top", state: "the long top to the thigh", rear: "the top pulled up over her hips, the seat clear in the leggings" },
    { id: "skirt-top", label: "Skirt and top", state: "the skirt pulled up over her hips, the seat clear, the top on", rear: "the skirt pulled up over her hips, the seat clear" },
    { id: "shorts-top", label: "Shorts and top", state: "the shorts to the thigh, the top on", rear: "the shorts to the thigh" },
    { id: "coord-set", label: "Co-ord set", state: "the top to the waist, the shorts to the thigh", rear: "the shorts to the thigh" },
    { id: "sports-set", label: "Sports set", state: "the shorts to the thigh, the sports top on", rear: "the shorts to the thigh" },
    { id: "nightie", label: "Nightie", state: "the nightie pulled up over her hips, the seat clear", rear: "the nightie pulled up over her hips, the seat clear" },
    { id: "nightdress", label: "Short nightdress", state: "the nightdress pulled up over her hips, the seat clear", rear: "the nightdress pulled up over her hips, the seat clear" },
  { id: "anarkali", label: "Anarkali", state: "the anarkali to the calf" },
    { id: "lehenga", label: "Lehenga", state: "the lehenga skirt pulled up over her hips, the seat clear" },
    { id: "saree-belt", label: "Saree with belt", state: "wrapped to the hip, the pallu across it, a belt at the waist" },
    { id: "bodycon", label: "Bodycon dress", state: "the dress to the thigh, the line of it tight" },
    { id: "wrap-dress", label: "Wrap dress", state: "the dress to the knee, the tie loose" },
    { id: "slip-dress", label: "Slip dress", state: "the slip to the thigh, thin straps" },
    { id: "shirt-skirt", label: "Shirt and skirt", state: "the skirt pulled up over her hips, the seat clear" },
    { id: "tunic-leggings", label: "Long tunic and leggings", state: "the tunic to the thigh" },
    { id: "palazzo-kurti", label: "Kurti and palazzo", state: "the kurti to the thigh" },
    { id: "office-kurti", label: "Office kurti", state: "the kurti to the knee" },
  ],
  woman: [
    { id: "kasavu-saree", label: "Kasavu saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "silk-saree", label: "Silk saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "kanjeevaram", label: "Kanjeevaram saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "cotton-saree", label: "Cotton saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "chiffon-saree", label: "Chiffon saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "night-saree", label: "Cotton night saree", state: "wrapped to the hip, the pallu across it", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "saree-jacket", label: "Saree with jacket", state: "wrapped to the hip, the pallu across it, a fitted jacket over", rear: "the saree pulled up over her hips and tucked in at the waist, the seat clear" },
    { id: "churidar", label: "Churidar", state: "the kurta to the hip", rear: "the kurta pulled up over her hips, the seat clear in the churidar" },
    { id: "salwar", label: "Salwar kameez", state: "the kameez to the thigh", rear: "the kameez pulled up over her hips, the seat clear in the salwar" },
    { id: "salwar-dupatta", label: "Salwar with dupatta", state: "the kameez to the thigh, the dupatta across", rear: "the kameez pulled up over her hips, the seat clear in the salwar" },
    { id: "kurti-leggings", label: "Kurti and leggings", state: "the kurti to the thigh", rear: "the kurti pulled up over her hips, the seat clear in the leggings" },
    { id: "nightie", label: "Nightie", state: "the nightie pulled up over her hips, the seat clear", rear: "the nightie pulled up over her hips, the seat clear" },
    { id: "nightdress", label: "Short nightdress", state: "the nightdress pulled up over her hips, the seat clear", rear: "the nightdress pulled up over her hips, the seat clear" },
    { id: "jeans-top", label: "Jeans and top", state: "the jeans at the hip, the top on", rear: "the jeans at the hip" },
    { id: "shirt-jeans", label: "Shirt and jeans", state: "the jeans at the hip, the shirt on", rear: "the jeans at the hip" },
    { id: "shirt-trousers", label: "Shirt and trousers", state: "the trousers at the waist, the shirt on", rear: "the trousers at the waist" },
    { id: "skirt-blouse", label: "Skirt and blouse", state: "the skirt pulled up over her hips, the seat clear, the blouse on", rear: "the skirt pulled up over her hips, the seat clear" },
  { id: "anarkali", label: "Anarkali", state: "the anarkali to the calf" },
    { id: "lehenga", label: "Lehenga", state: "the lehenga skirt pulled up over her hips, the seat clear" },
    { id: "saree-belt", label: "Saree with belt", state: "wrapped to the hip, the pallu across it, a belt at the waist" },
    { id: "bodycon", label: "Bodycon dress", state: "the dress to the thigh, the line of it tight" },
    { id: "wrap-dress", label: "Wrap dress", state: "the dress to the knee, the tie loose" },
    { id: "slip-dress", label: "Slip dress", state: "the slip to the thigh, thin straps" },
    { id: "shirt-skirt", label: "Shirt and skirt", state: "the skirt pulled up over her hips, the seat clear" },
    { id: "tunic-leggings", label: "Long tunic and leggings", state: "the tunic to the thigh" },
    { id: "gown", label: "Evening gown", state: "the gown to the ankle, the back low" },
    { id: "office-kurti", label: "Office kurti", state: "the kurti to the knee" },
  ],
};

export const MALE_DRESS: Record<MaleBand, DressDef[]> = {
  boy: [
    { id: "shorts-shirt", label: "Shorts and shirt", state: "the shorts to the knee, the shirt on" },
    { id: "tshirt-shorts", label: "T-shirt and shorts", state: "the shorts to the knee, the t-shirt on" },
    { id: "school-uniform", label: "School uniform", state: "the shorts to the knee, the shirt tucked" },
    { id: "mundu-shirt", label: "Mundu and shirt", state: "the mundu to the ankle, the shirt on" },
    { id: "track-pants", label: "Track pants and tee", state: "the track pants to the ankle, the tee on" },
    { id: "kurta", label: "Kurta", state: "the kurta to the knee" },
  ],
  teenboy: [
    { id: "shirt-jeans", label: "Shirt and jeans", state: "the jeans at the hip, the shirt on" },
    { id: "tshirt-jeans", label: "T-shirt and jeans", state: "the jeans at the hip, the t-shirt on" },
    { id: "hoodie-jeans", label: "Hoodie and jeans", state: "the jeans at the hip, the hoodie on" },
    { id: "shorts-shirt", label: "Shorts and shirt", state: "the shorts to the knee, the shirt on" },
    { id: "mundu-shirt", label: "Mundu and shirt", state: "the mundu to the ankle, the shirt on" },
    { id: "kurta", label: "Kurta", state: "the kurta to the knee" },
    { id: "track-pants", label: "Track pants and tee", state: "the track pants to the ankle, the tee on" },
    { id: "formal-shirt", label: "Formal shirt and trousers", state: "the trousers at the waist, the shirt on" },
  ],
  youngman: [
    { id: "shirt-jeans", label: "Shirt and jeans", state: "the jeans at the hip, the shirt on" },
    { id: "shirt-trousers", label: "Shirt and trousers", state: "the trousers at the waist, the shirt on" },
    { id: "tshirt-jeans", label: "T-shirt and jeans", state: "the jeans at the hip, the t-shirt on" },
    { id: "polo-jeans", label: "Polo and jeans", state: "the jeans at the hip, the polo on" },
    { id: "hoodie-jeans", label: "Hoodie and jeans", state: "the jeans at the hip, the hoodie on" },
    { id: "shirt-shorts", label: "Shirt and shorts", state: "the shorts to the knee, the shirt on" },
    { id: "track-pants", label: "Track pants and tee", state: "the track pants to the ankle, the tee on" },
    { id: "mundu-shirt", label: "Mundu and shirt", state: "the mundu to the ankle, the shirt on" },
    { id: "veshti-shirt", label: "Veshti and shirt", state: "the veshti to the ankle, the shirt on" },
    { id: "kurta-pyjama", label: "Kurta pyjama", state: "the kurta to the knee" },
    { id: "jubba", label: "Jubba", state: "the jubba to the knee" },
    { id: "formal-shirt", label: "Formal shirt and trousers", state: "the trousers at the waist, the shirt on" },
  ],
  man: [
    { id: "shirt-mundu", label: "Shirt and mundu", state: "the mundu to the ankle, the shirt on" },
    { id: "shirt-trousers", label: "Shirt and trousers", state: "the trousers at the waist, the shirt on" },
    { id: "shirt-jeans", label: "Shirt and jeans", state: "the jeans at the hip, the shirt on" },
    { id: "polo-jeans", label: "Polo and jeans", state: "the jeans at the hip, the polo on" },
    { id: "formal-shirt", label: "Formal shirt and trousers", state: "the trousers at the waist, the shirt on" },
    { id: "mundu-shirt", label: "Mundu and shirt", state: "the mundu to the ankle, the shirt on" },
    { id: "veshti-angavastram", label: "Veshti and angavastram", state: "the veshti to the ankle, the angavastram over one shoulder" },
    { id: "kurta", label: "Kurta", state: "the kurta to the knee" },
    { id: "kurta-pyjama", label: "Kurta pyjama", state: "the kurta to the knee" },
    { id: "jubba", label: "Jubba", state: "the jubba to the knee" },
  ],
  midage: [
    { id: "shirt-mundu", label: "Shirt and mundu", state: "the mundu to the ankle, the shirt on" },
    { id: "shirt-trousers", label: "Shirt and trousers", state: "the trousers at the waist, the shirt on" },
    { id: "shirt-jeans", label: "Shirt and jeans", state: "the jeans at the hip, the shirt on" },
    { id: "formal-shirt", label: "Formal shirt and trousers", state: "the trousers at the waist, the shirt on" },
    { id: "kurta", label: "Kurta", state: "the kurta to the knee" },
    { id: "jubba", label: "Jubba", state: "the jubba to the knee" },
    { id: "veshti-shirt", label: "Veshti and shirt", state: "the veshti to the ankle, the shirt on" },
    { id: "mundu-shawl", label: "Mundu, shirt and shawl", state: "the mundu to the ankle, a shawl over the shoulders" },
  ],
  old: [
    { id: "mundu-shirt", label: "Mundu and shirt", state: "the mundu to the ankle, the shirt on" },
    { id: "mundu-shawl", label: "Mundu, shirt and shawl", state: "the mundu to the ankle, a shawl over the shoulders" },
    { id: "veshti-shirt", label: "Veshti and shirt", state: "the veshti to the ankle, the shirt on" },
    { id: "shirt-trousers", label: "Shirt and trousers", state: "the trousers at the waist, the shirt on" },
    { id: "kurta", label: "Kurta", state: "the kurta to the knee" },
    { id: "jubba", label: "Jubba", state: "the jubba to the knee" },
    { id: "dhoti-shirt", label: "Dhoti and shirt", state: "the dhoti to the ankle, the shirt on" },
  ],
};

export const FEMALE_HAIR: Record<FemaleBand, DressDef[]> = {
  preteen: [
    { id: "two-plaits-ribbon", label: "Two tight plaits, ribbons", state: "her thick hair in two tight plaits with ribbons" },
    { id: "two-plaits-loose", label: "Two loose plaits", state: "her thick hair in two loose plaits" },
    { id: "single-plait", label: "Single plait", state: "her thick hair in one plait down her back" },
    { id: "single-plait-jasmine", label: "Plait with jasmine", state: "her thick hair in one plait with jasmine wound into it" },
    { id: "high-ponytail", label: "High ponytail", state: "her thick hair in a high ponytail" },
    { id: "low-ponytail", label: "Low ponytail", state: "her thick hair in a low ponytail" },
    { id: "half-tied-clips", label: "Half tied, clips", state: "her thick hair half tied back with clips" },
    { id: "twin-buns", label: "Twin buns", state: "her thick hair in two buns" },
    { id: "braided-crown", label: "Braided crown", state: "her thick hair braided in a crown around her head" },
    { id: "side-braid", label: "Side braid", state: "her thick hair in a braid over one shoulder" },
    { id: "loose", label: "Loose", state: "her thick hair loose, past her shoulders" },
  ],
  teen: [
    { id: "single-plait", label: "Single thick plait", state: "her thick hair in one heavy plait down her back" },
    { id: "single-plait-jasmine", label: "Plait with jasmine", state: "her thick hair in one heavy plait with jasmine wound into it" },
    { id: "two-plaits", label: "Two plaits", state: "her thick hair in two long plaits" },
    { id: "loose", label: "Loose", state: "her thick hair loose, past her waist" },
    { id: "loose-flowers", label: "Loose with flowers", state: "her thick hair loose with small flowers pinned through it" },
    { id: "loose-jasmine", label: "Loose with jasmine", state: "her thick hair loose with jasmine strands through it" },
    { id: "half-tied", label: "Half tied", state: "her thick hair half tied back" },
    { id: "high-ponytail", label: "High ponytail", state: "her thick hair in a high ponytail" },
    { id: "low-ponytail", label: "Low ponytail", state: "her thick hair in a low ponytail over one shoulder" },
    { id: "low-bun", label: "Low bun", state: "her thick hair in a low bun" },
    { id: "low-bun-jasmine", label: "Low bun with jasmine", state: "her thick hair in a low bun with jasmine in it" },
    { id: "crown-braid", label: "Crown braid", state: "her thick hair braided in a crown around her head" },
    { id: "side-braid", label: "Side braid", state: "her thick hair in a long braid over one shoulder" },
    { id: "pinned-half", label: "Pinned half up", state: "her thick hair pinned half up, the rest falling" },
  ],
  young: [
    { id: "loose", label: "Loose", state: "her thick hair loose, past her waist" },
    { id: "loose-jasmine", label: "Loose with jasmine", state: "her thick hair loose with jasmine strands through it" },
    { id: "low-bun-jasmine", label: "Low bun with jasmine", state: "her thick hair in a low bun with jasmine in it" },
    { id: "high-bun", label: "High bun", state: "her thick hair in a high bun, a few strands loose" },
    { id: "side-braid", label: "Side braid", state: "her thick hair in one loose braid over her shoulder" },
    { id: "half-up", label: "Half up", state: "her thick hair half pinned up, the rest loose" },
    { id: "half-up-clips", label: "Half up with clips", state: "her thick hair half pinned with clips, the rest falling past her waist" },
    { id: "single-plait", label: "Single plait", state: "her thick hair in one plait down her back" },
    { id: "single-plait-jasmine", label: "Plait with jasmine", state: "her thick hair in one plait with jasmine wound into it" },
    { id: "low-ponytail", label: "Low ponytail", state: "her thick hair in a low ponytail" },
    { id: "over-one-shoulder", label: "Over one shoulder", state: "her thick hair drawn over one shoulder" },
    { id: "pinned-loosely", label: "Pinned up loosely", state: "her thick hair pinned up loosely, strands escaping" },
    { id: "braid-down-back", label: "Braid down the back", state: "her thick hair in a long braid down her back" },
  ],
  woman: [
    { id: "low-bun", label: "Low bun", state: "her thick hair in a low bun" },
    { id: "low-bun-jasmine", label: "Low bun with jasmine", state: "her thick hair in a low bun with jasmine in it" },
    { id: "loose", label: "Loose", state: "her thick hair loose, past her waist" },
    { id: "loose-jasmine", label: "Loose with jasmine", state: "her thick hair loose with jasmine strands through it" },
    { id: "pinned", label: "Pinned up", state: "her thick hair pinned up off her neck" },
    { id: "braid", label: "Braid", state: "her thick hair in one braid down her back" },
    { id: "braid-jasmine", label: "Braid with jasmine", state: "her thick hair in one braid with jasmine wound into it" },
    { id: "half-up", label: "Half up", state: "her thick hair half pinned up, the rest falling" },
    { id: "side-swept", label: "Side swept", state: "her thick hair swept over one shoulder" },
    { id: "single-plait", label: "Single plait", state: "her thick hair in one plait" },
    { id: "top-bun", label: "Top bun", state: "her thick hair in a loose bun on top, strands down" },
  ],
};

export const MALE_HAIR: Record<MaleBand, DressDef[]> = {
  boy: [
    { id: "short-crop", label: "Short crop", state: "his hair in a short crop" },
    { id: "side-part", label: "Short side part", state: "his hair short and side parted" },
    { id: "short-fringe", label: "Short with fringe", state: "his hair short with a fringe" },
    { id: "curly-short", label: "Short curly", state: "his hair short and curly" },
    { id: "shaved-sides", label: "Shaved sides, short top", state: "his hair shaved at the sides, short on top" },
  ],
  teenboy: [
    { id: "side-part", label: "Short side part", state: "his hair short and side parted" },
    { id: "textured", label: "Textured short", state: "his hair short and textured" },
    { id: "short-fringe", label: "Short with fringe", state: "his hair short with a fringe over the brow" },
    { id: "curly-short", label: "Short curly", state: "his hair short and curly" },
    { id: "fade", label: "Short fade", state: "his hair faded at the sides, short on top" },
    { id: "buzz", label: "Buzz cut", state: "his hair buzzed short" },
    { id: "medium-top", label: "Short sides, medium top", state: "his hair short at the sides and longer on top" },
    { id: "slicked", label: "Slicked back", state: "his short hair slicked back" },
  ],
  youngman: [
    { id: "side-part", label: "Short side part", state: "his hair short and side parted" },
    { id: "short-back-sides", label: "Short back and sides", state: "his hair short at the back and sides" },
    { id: "medium-top", label: "Short sides, medium top", state: "his hair short at the sides and longer on top" },
    { id: "textured-crop", label: "Textured crop", state: "his hair in a short textured crop" },
    { id: "fade", label: "Short fade", state: "his hair faded at the sides, short on top" },
    { id: "buzz", label: "Buzz cut", state: "his hair buzzed short" },
    { id: "slicked", label: "Slicked back", state: "his short hair slicked back" },
    { id: "curly-short", label: "Short curly", state: "his hair short and curly" },
    { id: "short-fringe", label: "Short with fringe", state: "his hair short with a fringe" },
    { id: "man-bun", label: "Small bun", state: "his hair tied in a small bun at the back" },
  ],
  man: [
    { id: "side-part", label: "Short side part", state: "his hair short and side parted" },
    { id: "short-back-sides", label: "Short back and sides", state: "his hair short at the back and sides" },
    { id: "fade", label: "Short fade", state: "his hair faded at the sides, short on top" },
    { id: "receding", label: "Receding", state: "his hair thinning at the temples" },
    { id: "thinning-crown", label: "Thinning crown", state: "his hair thin at the crown" },
    { id: "salt-pepper", label: "Salt and pepper", state: "his short hair salt and pepper" },
  ],
  midage: [
    { id: "half-bald", label: "Half bald", state: "his hair receded to a half bald head" },
    { id: "half-bald-grey", label: "Half bald, greying", state: "his hair half bald, grey at the sides" },
    { id: "salt-pepper", label: "Salt and pepper", state: "his short hair salt and pepper" },
    { id: "short-grey", label: "Short grey", state: "his short hair grey" },
    { id: "receding-grey", label: "Receding, grey", state: "his hair receding and grey at the temples" },
    { id: "thin-all-over", label: "Thin all over", state: "his hair thin all over" },
  ],
  old: [
    { id: "full-grey", label: "Full grey", state: "his hair fully grey" },
    { id: "white", label: "White", state: "his hair white" },
    { id: "salt-pepper", label: "Salt and pepper", state: "his short hair salt and pepper" },
    { id: "thin-white", label: "Thin white", state: "his white hair thin and wispy" },
    { id: "bald-crown-grey", label: "Bald crown, grey sides", state: "his hair bald on the crown, grey at the sides" },
  ],
};

export function femaleDresses(age: number): DressDef[] {
  return FEMALE_DRESS[femaleBand(age)];
}

export function maleDresses(age: number): DressDef[] {
  return MALE_DRESS[maleBand(age)];
}

export function femaleHairStyles(age: number): DressDef[] {
  return FEMALE_HAIR[femaleBand(age)];
}

export function maleHairStyles(age: number): DressDef[] {
  return MALE_HAIR[maleBand(age)];
}

export function findDress(
  age: number,
  id: string,
  female: boolean,
): DressDef | undefined {
  const list = female ? femaleDresses(age) : maleDresses(age);
  return list.find((d) => d.id === id) ?? list[0];
}

export function findHair(
  age: number,
  id: string,
  female: boolean,
): DressDef | undefined {
  const list = female ? femaleHairStyles(age) : maleHairStyles(age);
  return list.find((d) => d.id === id) ?? list[0];
}

/** The exact point her hand must reach, named for the garment he is wearing. */
export function frontPhrase(id: string): string {
  if (id.includes("shorts")) return "the front of his shorts";
  if (id.includes("jeans")) return "the front of his jeans";
  if (id.includes("trousers") || id.includes("formal")) return "the front of his trousers";
  if (id.includes("track")) return "the front of his track pants";
  if (id.includes("hoodie")) return "the front of his hoodie";
  if (id.includes("polo")) return "the front of his polo";
  if (id.includes("mundu")) return "the fold at the front of his mundu";
  if (id.includes("veshti")) return "the fold at the front of his veshti";
  if (id.includes("dhoti")) return "the fold at the front of his dhoti";
  if (id.includes("angavastram")) return "the end of his angavastram";
  if (id.includes("shawl")) return "the edge of his shawl";
  if (id.includes("kurta")) return "the front of his kurta";
  if (id.includes("jubba")) return "the front of his jubba";
  if (id.includes("shirt")) return "the front of his shirt";
  return "the front of his clothing";
}

/** The same point, with the garment open. Hand-in-cloth actions only. */
export function frontOpenPhrase(id: string): string {
  if (id.includes("shorts")) return "the open front of his shorts";
  if (id.includes("trousers") || id.includes("formal")) return "his open fly";
  if (id.includes("track")) return "the open front of his track pants";
  if (id.includes("mundu")) return "the fold of his mundu lifted aside";
  if (id.includes("veshti")) return "the fold of his veshti lifted aside";
  if (id.includes("dhoti")) return "the fold of his dhoti lifted aside";
  if (id.includes("kurta")) return "the front of his kurta lifted";
  if (id.includes("jubba")) return "the front of his jubba lifted";
  return "his open fly";
}