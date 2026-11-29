"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { assemblePrompt } from "@/lib/assemble";
import { CONTACT, CONTACT_TAGS, type ContactAction } from "@/lib/contacts";
import { CAMERA_ANGLES, FRAMINGS, POSE_CAMERA, type CameraAngle, type PoseTag } from "@/lib/camera";
import { TOUCH } from "@/lib/touches";
import { BODY, FACES, TONES } from "@/lib/faces";
import { femaleDresses, femaleHairStyles, maleDresses, maleHairStyles, type DressDef } from "@/lib/wardrobe";
import { VANTAGES, vantagePool } from "@/lib/vantages";
import { SPOTS, SPOT_GROUPS, TIER_LABEL, spotById } from "@/lib/spots";
import { ARRANGE } from "@/lib/arrangements";
import {
  DEFAULTS,
  clampAge,
  clampMaleAge,
  loadSettings,
  saveSettings,
  loadPresets,
  savePreset,
  deletePreset,
  MIX_LABEL,
  ETH_LABEL,
  COVER_LABEL,
  LIGHT_LABEL,
  DIM_LIGHTS,
  CLASS_LABEL,
  type Klass,
  COLOURS,
  MCOLOURS,
  type Settings,
  type Mode,
  type GenderMix,
  type Ethnicity,
  type Covering,
  type Ratio,
  type Light,
} from "@/lib/settings";

const SPOT_KEY = "pg_spot_v1";
const ROLL_SPOT_KEY = "pg_roll_spots_v1";

function loadRollSpots(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(ROLL_SPOT_KEY) || "{}");
  } catch {
    return {};
  }
}

const POSES = (Object.keys(POSE_CAMERA) as PoseTag[]).filter(
  (p) => !CONTACT_TAGS.includes(p),
);
const ACTIONS = Object.keys(CONTACT) as ContactAction[];
const LIGHTS = Object.keys(LIGHT_LABEL) as Light[];
const MIXES = Object.keys(MIX_LABEL) as GenderMix[];
const RATIOS: Ratio[] = ["1:1", "4:5", "9:16"];

const pick = <T,>(a: T[], f: T): T =>
  a.length ? a[Math.floor(Math.random() * a.length)]! : f;

const shuffle = <T,>(a: T[]): T[] => {
  const c = [...a];
  for (let i = c.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j]!, c[i]!];
  }
  return c;
};

const human = (t: string) =>
  t.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const chip = (on: boolean) =>
  `whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
    on
      ? "border-[#7ff0d8] text-[#7ff0d8]"
      : "border-[#232b35] text-[#8d9aa8] hover:border-[#3a4552]"
  }`;

interface Slot {
  dress: DressDef;
  hair: DressDef;
  face: string;
  body: string;
  colour: string;
  maleColour: string;
  region?: Ethnicity;
  age?: number;
  tone?: string;
}

interface Seed {
  vantage: string;
  pose: PoseTag;
  action?: ContactAction;
  light: Light;
  dress: string;
  colour: string;
  maleColour: string;
  cam?: CameraAngle;
}

interface Frame {
  key: number;
  label: string;
  prompt: string;
  negative: string;
  kept: boolean;
  light: Light;
  seed: Seed;
}

export function Lens() {
  const [s, setS] = useState<Settings>(DEFAULTS);
  const [spotId, setSpotId] = useState("home-bedroom");
  const [spotOpen, setSpotOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [dial, setDial] = useState(false);
  const [action, setAction] = useState<string>("");
  const [sub, setSub] = useState<string>("");
  const [opt, setOpt] = useState({ region: "", age: "", tone: "", hair: "" });
  const [lightPin, setLightPin] = useState<string>("");
  const [dressPin, setDressPin] = useState<string>("");
  const [hairPin, setHairPin] = useState<string>("");
  const [deck, setDeck] = useState<Frame[]>([]);
  const [rolls, setRolls] = useState<Record<string, Settings>>({});
  const [rollSpots, setRollSpots] = useState<Record<string, string>>({});
  const [toast, setToast] = useState("");
  const keyRef = useRef(1);

  useEffect(() => {
    setS(loadSettings());
    setRolls(loadPresets());
    setRollSpots(loadRollSpots());
    const stored = localStorage.getItem(SPOT_KEY);
    if (stored && SPOTS.some((x) => x.id === stored)) setSpotId(stored);
  }, []);
  useEffect(() => saveSettings(s), [s]);
  useEffect(() => {
    localStorage.setItem(SPOT_KEY, spotId);
    setDeck([]);
  }, [spotId]);

  const patch = useCallback(
    (fn: (prev: Settings) => Settings) => setS((prev) => fn(prev)),
    [],
  );

  const flash = (m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(""), 1300);
  };

  const spot = spotById(spotId);
  const pinned = s.vantage
    ? VANTAGES.find((v) => v.id === s.vantage && v.modes.includes(s.pov))
    : undefined;
  

  const compose = (kept: boolean, seed: Seed, slot: Slot): Frame => {
    const a = assemblePrompt(
      {
        ...s,
        light: seed.light,
        femaleDress: seed.dress,
        femaleHair: slot.hair.id,
        femaleColour: seed.colour,
        maleColour: seed.maleColour,
        ethnicity: slot.region ?? s.ethnicity,
        femaleAge: slot.age ?? s.femaleAge,
        bodyNote: `beautiful, ${slot.face}, ${slot.body}, ${slot.tone ?? "wheatish"} skin`,
        vantage: seed.vantage,
      },
      seed.pose,
      seed.action,
      [],
      spot,
      seed.cam,
    );
    return {
      key: keyRef.current++,
      label: `${seed.vantage} · ${human(seed.pose)} · ${human(seed.action ?? "")} · ${slot.dress.label}`,
      prompt: a.prompt,
      negative: a.negative,
      kept,
      light: seed.light,
      seed,
    };
  };

  const randSlot = (): Slot => {
    const age = opt.age ? +opt.age : pick([17, 18, 19, 20, 21, 22, 24, 26, 28, 30], s.femaleAge);
    const hairs = femaleHairStyles(age);
    const dresses = femaleDresses(age);
    return {
      dress: pick(dresses, dresses[0]!),
      hair: opt.hair && hairs.some((h) => h.id === opt.hair) ? hairs.find((h) => h.id === opt.hair)! : pick(hairs, hairs[0]!),
      face: pick(FACES, FACES[0]!),
      body: pick(BODY, BODY[0]!),
      colour: pick([...COLOURS], "ivory white"),
      maleColour: pick([...MCOLOURS], "navy blue"),
      region: (opt.region || pick(["kerala", "tamil"], "tamil")) as Ethnicity,
      age,
      tone: opt.tone || pick([...TONES], "wheatish"),
    };
  };

  const makeFrame = (kept: boolean, slot?: Slot): Frame => {
    const v = pinned ?? pick(vantagePool(s.pov, spot.tier, spot.vantages), VANTAGES[0]!);
    const c = action ? (action as ContactAction) : pick(ACTIONS, undefined as never);

    // A chosen arrangement wins outright. Otherwise the place narrows the
    // action's own poses, and the action wins over the place.
    const arranged = ARRANGE.find((x) => x.id === sub);
    const allowed = spot.poses;
    const actionPoses = c
      ? CONTACT[c].poses.filter((x) => !allowed || allowed.includes(x))
      : [];
    const p = arranged
      ? arranged.pose
      : actionPoses.length
        ? pick(actionPoses, "standing-front" as PoseTag)
        : c
          ? pick(CONTACT[c].poses, "standing-front" as PoseTag)
          : pick(allowed ?? POSES, "standing-front" as PoseTag);

    const lights = s.noDim
      ? spot.lights.filter((x) => !DIM_LIGHTS.includes(x))
      : spot.lights;
    const l = (lightPin || pick(lights.length ? lights : spot.lights, s.light)) as Light;
    const dresses = femaleDresses(s.femaleAge);
    const d = dresses.find((x) => x.id === dressPin) ?? slot?.dress ?? dresses[0]!;
    const fc =
      s.femaleColour === "plain"
        ? ""
        : s.femaleColour || slot?.colour || pick([...COLOURS], "ivory white");
    const mc =
      s.maleColour === "plain"
        ? ""
        : s.maleColour || slot?.maleColour || pick([...MCOLOURS], "navy blue");

    const seed: Seed = {
      vantage: v.id,
      pose: p,
      action: c,
      light: l,
      dress: d.id,
      colour: fc,
      maleColour: mc,
      cam: arranged?.camera,
    };
    return compose(kept, seed, slot ?? randSlot());
  };

  const shufflePeople = () => {
    setDeck((d) => d.map((f) => compose(f.kept, f.seed, randSlot())));
    flash("people shuffled");
  };

  const previewKey = [
    spotId, s.pov, s.vantage, action, dressPin, hairPin, lightPin,
    s.covering, s.genderMix, s.femaleAge, s.maleAge, s.maleDress,
    s.femaleColour, s.maleColour, s.touch, s.cameraOverride, s.ratio,
    s.expressions, s.gemini, s.noDim, s.mode, s.length, sub, s.klass,
  ].join("|");

  // The viewfinder is a live sample frame, rebuilt whenever anything changes.
  const preview = useMemo(() => {
    const dresses = femaleDresses(s.femaleAge);
    const hairs = femaleHairStyles(s.femaleAge);
    return makeFrame(false, {
      dress: dresses[0]!,
      hair: hairs[0]!,
      face: FACES[0]!,
      body: BODY[0]!,
      colour: "ivory white",
      maleColour: "navy blue",
      region: s.ethnicity,
      age: s.femaleAge,
      tone: TONES[2],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previewKey]);

  const shutter = () => {
    // Shuffled bags, so ten frames never repeat a face, build, garment or hairstyle.
    const dresses = shuffle(femaleDresses(s.femaleAge));
    const hairs = shuffle(femaleHairStyles(s.femaleAge));
    const faces = shuffle(FACES);
    const bodies = shuffle(BODY);
    const colours = shuffle([...COLOURS]);
    const mcols = shuffle([...MCOLOURS]);
    const fresh = Array.from({ length: 10 }, (_, i) =>
      makeFrame(false, {
        dress: dresses[i % dresses.length]!,
        hair: hairs[i % hairs.length]!,
        face: faces[i % faces.length]!,
        body: bodies[i % bodies.length]!,
        colour: colours[i % colours.length]!,
        maleColour: mcols[i % mcols.length]!,
      }),
    );
    setDeck((d) => [...d.filter((x) => x.kept), ...fresh]);
    flash("10 frames");
    if (navigator.vibrate) navigator.vibrate(12);
  };

  const reroll = (key: number) =>
    setDeck((d) => d.map((f) => (f.key === key ? makeFrame(f.kept) : f)));

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      flash("copied");
    } catch {
      flash("copy failed");
    }
  };

  const togglePov = () =>
    patch((p) => ({ ...p, pov: p.pov === "voyeur" ? "real" : "voyeur", vantage: "" }));

  const cycleVantage = (dir: number) => {
    const ids = ["", ...VANTAGES.filter((v) => v.modes.includes(s.pov)).map((v) => v.id)];
    const at = Math.max(0, ids.indexOf(s.vantage));
    const next = ids[(at + dir + ids.length) % ids.length]!;
    patch((p) => ({ ...p, vantage: next }));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.code === "Space") {
        e.preventDefault();
        shutter();
      } else if (e.key === "v") {
        togglePov();
      } else if (e.key === "ArrowRight") {
        cycleVantage(1);
      } else if (e.key === "ArrowLeft") {
        cycleVantage(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const saveRoll = () => {
    const name = window.prompt("Name this roll");
    if (!name?.trim()) return;
    savePreset(name, s);
    const spots = { ...loadRollSpots(), [name.trim().toLowerCase()]: spotId };
    localStorage.setItem(ROLL_SPOT_KEY, JSON.stringify(spots));
    setRollSpots(spots);
    setRolls(loadPresets());
    flash("roll saved");
  };

  const loadRoll = (name: string) => {
    const r = rolls[name];
    if (!r) return;
    setS({ ...DEFAULTS, ...r });
    const target = rollSpots[name];
    if (target) setSpotId(target);
    setDeck([]);
    flash(`loaded ${name}`);
  };

  const dropRoll = (name: string) => {
    deletePreset(name);
    const spots = { ...loadRollSpots() };
    delete spots[name];
    localStorage.setItem(ROLL_SPOT_KEY, JSON.stringify(spots));
    setRollSpots(spots);
    setRolls(loadPresets());
  };

  const visible = SPOTS.filter(
    (x) =>
      !query.trim() ||
      x.label.toLowerCase().includes(query.toLowerCase()) ||
      x.group.toLowerCase().includes(query.toLowerCase()),
  );

  const spotList = (
    <div className="flex min-h-0 flex-1 flex-col">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search a spot"
        className="w-full rounded-lg border border-[#232b35] bg-[#0e1216] px-3 py-2 text-[13px] outline-none placeholder:text-[#4e5a67] focus:border-[#3a4552]"
      />
      <div className="no-bar mt-2 flex-1 overflow-y-auto pr-0.5">
        {SPOT_GROUPS.map((g) => {
          const list = visible.filter((x) => x.group === g);
          if (!list.length) return null;
          return (
            <div key={g} className="mb-3">
              <p className="mb-1 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">
                {g}
              </p>
              <div className="flex flex-col gap-1">
                {list.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    onClick={() => {
                      setSpotId(x.id);
                      setSpotOpen(false);
                      setQuery("");
                    }}
                    className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[12px] transition-colors ${
                      x.id === spotId
                        ? "border-[#7ff0d8] bg-[#0f1a17] text-[#e7ecf2]"
                        : "border-[#1b222a] text-[#a9b5c2] hover:border-[#3a4552]"
                    }`}
                  >
                    <span className="min-w-0 flex-1 truncate">{x.label}</span>
                    <span className="flex shrink-0 gap-[2px]">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          className={`h-2 w-[2px] ${
                            n <= x.tier ? "bg-[#7ff0d8]/70" : "bg-[#2a323c]"
                          }`}
                        />
                      ))}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const dialBody = (
    <>
      <div className="grid grid-cols-2 gap-3 text-[11px]">
        <label className="flex flex-col gap-1 text-[#8d9aa8]">
          Her age <span className="text-[#7ff0d8]">{s.femaleAge}</span>
          <input
            type="range"
            min={10}
            max={30}
            value={s.femaleAge}
            onChange={(e) => patch((p) => ({ ...p, femaleAge: clampAge(+e.target.value) }))}
          />
        </label>
        <label className="flex flex-col gap-1 text-[#8d9aa8]">
          His age <span className="text-[#7ff0d8]">{s.maleAge}</span>
          <input
            type="range"
            min={18}
            max={70}
            value={s.maleAge}
            onChange={(e) => patch((p) => ({ ...p, maleAge: clampMaleAge(+e.target.value) }))}
          />
        </label>
      </div>

      <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">cast</p>
      <div className="flex flex-wrap gap-1.5">
        {MIXES.map((m) => (
          <button key={m} type="button" onClick={() => patch((p) => ({ ...p, genderMix: m }))} className={chip(s.genderMix === m)}>
            {MIX_LABEL[m]}
          </button>
        ))}
      </div>

      <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">skin</p>
      <div className="flex gap-1.5">
        {(Object.keys(ETH_LABEL) as Ethnicity[]).map((e) => (
          <button key={e} type="button" onClick={() => patch((p) => ({ ...p, ethnicity: e }))} className={chip(s.ethnicity === e)}>
            {ETH_LABEL[e]}
          </button>
        ))}
      </div>

      <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">action</p>
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setAction("")} className={chip(action === "")}>
          shuffle
        </button>
        {ACTIONS.map((a) => (
          <button key={a} type="button" onClick={() => setAction(a)} className={chip(action === a)}>
            {CONTACT[a].label}
          </button>
        ))}
      </div>

      <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">arrangement</p>
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setSub("")} className={chip(sub === "")}>
          auto
        </button>
        {ARRANGE.map((x) => (
          <button key={x.id} type="button" onClick={() => setSub(x.id)} className={chip(sub === x.id)}>
            {x.label}
          </button>
        ))}
      </div>

      <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">light</p>
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setLightPin("")} className={chip(lightPin === "")}>
          spot default
        </button>
        {LIGHTS.map((l) => (
          <button key={l} type="button" onClick={() => setLightPin(l)} className={chip(lightPin === l)}>
            {human(l)}
          </button>
        ))}
      </div>

      <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">dress</p>
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setDressPin("")} className={chip(dressPin === "")}>
          shuffle
        </button>
        {femaleDresses(s.femaleAge).map((d) => (
          <button key={d.id} type="button" onClick={() => setDressPin(d.id)} className={chip(dressPin === d.id)}>
            {d.label}
          </button>
        ))}
      </div>

      <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">finish</p>
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => patch((p) => ({ ...p, klass: "" }))} className={chip(s.klass === "")}>
          auto
        </button>
        {(Object.keys(CLASS_LABEL) as Klass[]).map((k) => (
          <button key={k} type="button" onClick={() => patch((p) => ({ ...p, klass: k }))} className={chip(s.klass === k)}>
            {CLASS_LABEL[k]}
          </button>
        ))}
      </div>

      <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">cover</p>
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(COVER_LABEL) as Covering[]).map((c) => (
          <button key={c} type="button" onClick={() => patch((p) => ({ ...p, covering: c }))} className={chip(s.covering === c)}>
            {COVER_LABEL[c]}
          </button>
        ))}
      </div>

      <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">frame</p>
      <div className="flex flex-wrap gap-1.5">
        {RATIOS.map((r) => (
          <button key={r} type="button" onClick={() => patch((p) => ({ ...p, ratio: r }))} className={chip(s.ratio === r)}>
            {r}
          </button>
        ))}
      </div>

      <details className="mt-3 rounded-lg border border-[#1b222a] p-2.5">
        <summary className="cursor-pointer text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">
          more detail
        </summary>

        <p className="mb-1 mt-2 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">her hair</p>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setHairPin("")} className={chip(hairPin === "")}>
            shuffle
          </button>
          {femaleHairStyles(s.femaleAge).map((h) => (
            <button key={h.id} type="button" onClick={() => setHairPin(h.id)} className={chip(hairPin === h.id)}>
              {h.label}
            </button>
          ))}
        </div>

        <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">his hair</p>
        <div className="flex flex-wrap gap-1.5">
          {maleHairStyles(s.maleAge).map((h) => (
            <button key={h.id} type="button" onClick={() => patch((p) => ({ ...p, maleHair: h.id }))} className={chip(s.maleHair === h.id)}>
              {h.label}
            </button>
          ))}
        </div>

        <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">his dress</p>
        <div className="flex flex-wrap gap-1.5">
          {maleDresses(s.maleAge).map((d) => (
            <button key={d.id} type="button" onClick={() => patch((p) => ({ ...p, maleDress: d.id }))} className={chip(s.maleDress === d.id)}>
              {d.label}
            </button>
          ))}
        </div>

        <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">her colour</p>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => patch((p) => ({ ...p, femaleColour: "" }))} className={chip(s.femaleColour === "")}>
            shuffle
          </button>
          <button type="button" onClick={() => patch((p) => ({ ...p, femaleColour: "plain" }))} className={chip(s.femaleColour === "plain")}>
            no colour
          </button>
          {COLOURS.map((c) => (
            <button key={c} type="button" onClick={() => patch((p) => ({ ...p, femaleColour: c }))} className={chip(s.femaleColour === c)}>
              {c}
            </button>
          ))}
        </div>

        <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">his colour</p>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => patch((p) => ({ ...p, maleColour: "" }))} className={chip(s.maleColour === "")}>
            shuffle
          </button>
          <button type="button" onClick={() => patch((p) => ({ ...p, maleColour: "plain" }))} className={chip(s.maleColour === "plain")}>
            no colour
          </button>
          {COLOURS.map((c) => (
            <button key={c} type="button" onClick={() => patch((p) => ({ ...p, maleColour: c }))} className={chip(s.maleColour === c)}>
              {c}
            </button>
          ))}
        </div>

        <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">touch</p>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => patch((p) => ({ ...p, touch: "" }))} className={chip(s.touch === "")}>
            none
          </button>
          {Object.keys(TOUCH).map((t) => (
            <button key={t} type="button" onClick={() => patch((p) => ({ ...p, touch: t }))} className={chip(s.touch === t)}>
              {TOUCH[t]!.label}
            </button>
          ))}
        </div>

        <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">camera</p>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => patch((p) => ({ ...p, camera: "auto", cameraOverride: "" }))} className={chip(s.camera === "auto")}>
            auto
          </button>
          {CAMERA_ANGLES.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() =>
                patch((p) => ({
                  ...p,
                  camera: "manual",
                  cameraOverride: `${a.prompt}, ${FRAMINGS.find((f) => f.id === "half-body")!.prompt}`,
                }))
              }
              className={chip(s.cameraOverride.startsWith(a.prompt))}
            >
              {a.label}
            </button>
          ))}
        </div>

        <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">length</p>
        <div className="flex flex-wrap gap-1.5">
          {(["normal", "short"] as const).map((l) => (
            <button key={l} type="button" onClick={() => patch((p) => ({ ...p, length: l }))} className={chip(s.length === l)}>
              {l}
            </button>
          ))}
        </div>

        <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">mode</p>
        <div className="flex flex-wrap gap-1.5">
          {([["A", "fresh"], ["B", "from reference"]] as const).map(([m, label]) => (
            <button key={m} type="button" onClick={() => patch((p) => ({ ...p, mode: m as Mode }))} className={chip(s.mode === m)}>
              {label}
            </button>
          ))}
        </div>
      </details>

      <div className="mt-3 flex flex-col gap-1.5 border-t border-[#1b222a] pt-2.5 text-[11.5px] text-[#a9b5c2]">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={s.expressions}
            onChange={(e) => patch((p) => ({ ...p, expressions: e.target.checked }))}
          />
          face reactions
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={s.noDim}
            onChange={(e) => patch((p) => ({ ...p, noDim: e.target.checked }))}
          />
          no dim lights
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={s.gemini}
            onChange={(e) => patch((p) => ({ ...p, gemini: e.target.checked }))}
          />
          Gemini-safe
        </label>
      </div>

      <button
        type="button"
        onClick={() => setDial(false)}
        className="mt-3 w-full rounded-lg bg-[#7ff0d8] py-2 text-[12px] font-medium text-[#0a0c0f] md:hidden"
      >
        done
      </button>
    </>
  );

  const shutterBar = (
    <div className="flex items-center justify-center gap-6">
      <button
        type="button"
        onClick={togglePov}
        className="w-[74px] text-left text-[10px] leading-tight text-[#7d8a98] md:w-[88px]"
      >
        <span className="block text-[13px] text-[#e7ecf2]">
          {s.pov === "voyeur" ? "Hidden" : "Direct"}
        </span>
        {s.pov === "voyeur" ? "tap for direct" : "tap for hidden"}
      </button>

      <button
        type="button"
        onClick={shutter}
        aria-label="Shoot ten frames"
        className="flex h-[68px] w-[68px] items-center justify-center rounded-full border-[3px] border-[#7ff0d8] bg-[#7ff0d8]/10 transition-colors hover:bg-[#7ff0d8]/20 active:bg-[#7ff0d8]/30 md:h-[76px] md:w-[76px]"
      >
        <span className="h-[46px] w-[46px] rounded-full bg-[#7ff0d8] md:h-[52px] md:w-[52px]" />
      </button>

      <button
        type="button"
        onClick={() => copy(deck.filter((f) => f.kept).map((f) => f.prompt).join("\n\n"))}
        className="w-[74px] text-right text-[10px] leading-tight text-[#7d8a98] md:w-[88px]"
      >
        <span className="block text-[13px] text-[#e7ecf2]">
          {deck.filter((f) => f.kept).length}
        </span>
        copy kept
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0c0f] pb-32 text-[#e7ecf2] md:pb-8">
      <div className="mx-auto flex w-full max-w-[540px] flex-col gap-3 px-4 pt-5 md:max-w-[1260px] md:px-6 md:pt-6">

        <header className="flex items-center justify-between border-b border-[#1b222a] pb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold tracking-[0.24em]">LENS</span>
            <span className="text-[10px] text-[#5f6b78]">
              {SPOTS.length} spots
            </span>
          </div>
          <div className="flex gap-2 text-[10px]">
            <button
              type="button"
              onClick={saveRoll}
              className="rounded-full border border-[#232b35] px-2.5 py-1 text-[#8d9aa8] transition-colors hover:border-[#3a4552]"
            >
              save roll
            </button>
            <button
              type="button"
              onClick={() => setDial(true)}
              className="rounded-full border border-[#232b35] px-2.5 py-1 text-[#8d9aa8] md:hidden"
            >
              dial
            </button>
          </div>
        </header>

        <div className="flex flex-col gap-3 md:grid md:grid-cols-[264px_minmax(0,1fr)_312px] md:items-start md:gap-5">

          {/* left rail — desktop only */}
          <aside className="hidden md:sticky md:top-6 md:flex md:max-h-[calc(100vh-3rem)] md:flex-col md:overflow-hidden md:rounded-xl md:border md:border-[#1b222a] md:bg-[#0c1014] md:p-2.5">
            {spotList}
          </aside>

          {/* centre */}
          <main className="flex min-w-0 flex-col gap-3">
            {Object.keys(rolls).length ? (
              <div className="flex flex-wrap gap-1.5 text-[10px]">
                {Object.keys(rolls).map((n) => (
                  <span
                    key={n}
                    className="flex shrink-0 items-center gap-1 rounded-full border border-[#232b35] px-2 py-1"
                  >
                    <button type="button" onClick={() => loadRoll(n)}>
                      {n}
                    </button>
                    <button type="button" className="text-[#5f6b78]" onClick={() => dropRoll(n)}>
                      ×
                    </button>
                  </span>
                ))}
              </div>
            ) : null}

            {/* viewfinder */}
            <div className="relative overflow-hidden rounded-2xl border border-[#232b35] bg-[#0e1216] p-4 md:p-5">
              <span className="absolute left-2 top-2 h-4 w-4 border-l border-t border-[#7ff0d8]/40" />
              <span className="absolute right-2 top-2 h-4 w-4 border-r border-t border-[#7ff0d8]/40" />
              <span className="absolute bottom-2 left-2 h-4 w-4 border-b border-l border-[#7ff0d8]/40" />
              <span className="absolute bottom-2 right-2 h-4 w-4 border-b border-r border-[#7ff0d8]/40" />

              <button
                type="button"
                onClick={() => setSpotOpen(true)}
                className="flex w-full items-center gap-2 text-left md:pointer-events-none"
              >
                <span className="text-[17px] font-medium leading-tight md:text-[21px]">
                  {spot.label}
                </span>
                <span className="text-[10px] text-[#5f6b78] md:hidden">▾</span>
                <span className="ml-auto hidden text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67] md:block">
                  {spot.group}
                </span>
              </button>

              <div className="mt-2 flex items-center gap-2">
                <span className="flex gap-[3px]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className={`h-2.5 w-[3px] rounded-sm ${
                        n <= spot.tier ? "bg-[#7ff0d8]" : "bg-[#2a323c]"
                      }`}
                    />
                  ))}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[#5f6b78]">
                  {TIER_LABEL[spot.tier]}
                </span>
                <span className="ml-auto text-[10px] text-[#5f6b78]">
                  {s.pov === "voyeur" ? "hidden" : "direct"}
                </span>
              </div>

              <p className="mt-3 min-h-[54px] text-[12px] leading-relaxed text-[#a9b5c2] md:min-h-[76px] md:text-[14.5px]">
                {preview.prompt}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#1b222a] pt-2.5 text-[10px] text-[#7d8a98]">
                <span className="rounded border border-[#232b35] px-1.5 py-0.5">
                  {LIGHT_LABEL[preview.light].split(",")[0]}
                </span>
                <span className="rounded border border-[#232b35] px-1.5 py-0.5">
                  {MIX_LABEL[s.genderMix]} {s.femaleAge}
                </span>
                <span className="rounded border border-[#232b35] px-1.5 py-0.5">
                  {COVER_LABEL[s.covering]}
                </span>
              </div>
            </div>

            {/* vantage strip */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => patch((p) => ({ ...p, vantage: "" }))}
                className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-[11px] transition-colors ${
                  s.vantage === ""
                    ? "border-[#7ff0d8] text-[#7ff0d8]"
                    : "border-[#232b35] text-[#8d9aa8] hover:border-[#3a4552]"
                }`}
              >
                auto
              </button>
              {VANTAGES.filter((v) => v.modes.includes(s.pov)).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => patch((p) => ({ ...p, vantage: v.id }))}
                  className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-[11px] transition-colors ${
                    s.vantage === v.id
                      ? "border-[#7ff0d8] text-[#7ff0d8]"
                      : "border-[#232b35] text-[#8d9aa8] hover:border-[#3a4552]"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>

            {/* shutter — desktop in flow */}
            <div className="hidden py-1 md:block">
              {shutterBar}
              <p className="mt-2 text-center text-[9.5px] text-[#3f4a56]">
                space shoots · ← → vantage · v flips
              </p>
            </div>

            {/* shuffle people */}
            {deck.length ? (
              <details className="rounded-xl border border-[#1b222a] bg-[#0c1014] p-2.5">
                <summary className="cursor-pointer text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">
                  shuffle people
                </summary>

                <p className="mb-1 mt-2 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">region</p>
                <div className="flex flex-wrap gap-1.5">
                  {["", "kerala", "tamil"].map((r) => (
                    <button key={r || "any"} type="button" onClick={() => setOpt((o) => ({ ...o, region: r }))} className={chip(opt.region === r)}>
                      {r || "random"}
                    </button>
                  ))}
                </div>

                <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">age</p>
                <div className="flex flex-wrap gap-1.5">
                  {["", "17", "18", "19", "20", "21", "22", "24", "26", "28"].map((a) => (
                    <button key={a || "any"} type="button" onClick={() => setOpt((o) => ({ ...o, age: a }))} className={chip(opt.age === a)}>
                      {a || "random"}
                    </button>
                  ))}
                </div>

                <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">skin tone</p>
                <div className="flex flex-wrap gap-1.5">
                  <button type="button" onClick={() => setOpt((o) => ({ ...o, tone: "" }))} className={chip(opt.tone === "")}>
                    random
                  </button>
                  {TONES.map((t) => (
                    <button key={t} type="button" onClick={() => setOpt((o) => ({ ...o, tone: t }))} className={chip(opt.tone === t)}>
                      {t}
                    </button>
                  ))}
                </div>

                <p className="mb-1 mt-3 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">hairstyle</p>
                <div className="flex flex-wrap gap-1.5">
                  <button type="button" onClick={() => setOpt((o) => ({ ...o, hair: "" }))} className={chip(opt.hair === "")}>
                    random
                  </button>
                  {femaleHairStyles(opt.age ? +opt.age : s.femaleAge).map((h) => (
                    <button key={h.id} type="button" onClick={() => setOpt((o) => ({ ...o, hair: h.id }))} className={chip(opt.hair === h.id)}>
                      {h.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={shufflePeople}
                  className="mt-3 w-full rounded-lg bg-[#7ff0d8] py-2 text-[12px] font-medium text-[#0a0c0f]"
                >
                  shuffle people
                </button>
              </details>
            ) : null}

            {/* copy grid */}
            {deck.length ? (
              <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
                {deck.map((f, i) => (
                  <div
                    key={f.key}
                    className={`rounded-lg border p-1.5 ${
                      f.kept ? "border-[#7ff0d8]/60 bg-[#0f1a17]" : "border-[#1b222a] bg-[#0e1216]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => copy(f.prompt)}
                      className="w-full rounded-md border border-[#2a323c] py-2 text-[11px] text-[#c3cdd8] transition-colors hover:border-[#7ff0d8] hover:text-[#7ff0d8]"
                    >
                      copy {String(i + 1).padStart(2, "0")}
                    </button>
                    <div className="mt-1 flex items-center justify-between px-0.5 text-[9px] text-[#5f6b78]">
                      <button
                        type="button"
                        onClick={() => setDeck((d) => d.map((x) => (x.key === f.key ? { ...x, kept: !x.kept } : x)))}
                        className={f.kept ? "text-[#7ff0d8]" : "hover:text-[#c3cdd8]"}
                      >
                        {f.kept ? "kept" : "keep"}
                      </button>
                      <button type="button" onClick={() => reroll(f.key)} className="hover:text-[#c3cdd8]">
                        ↻
                      </button>
                      <button type="button" onClick={() => setDeck((d) => d.filter((x) => x.key !== f.key))} className="hover:text-[#c3cdd8]">
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-6 text-center text-[11px] text-[#4e5a67]">
                press the shutter
              </p>
            )}

            {!s.gemini && deck.length ? (
              <details className="text-[10px] text-[#5f6b78]">
                <summary className="cursor-pointer">negative</summary>
                <p className="mt-1 select-all text-[11px] text-[#8d9aa8]">
                  {deck[0]?.negative}
                </p>
              </details>
            ) : null}
          </main>

          {/* right rail — desktop only */}
          <aside className="hidden md:sticky md:top-6 md:block md:max-h-[calc(100vh-3rem)] md:overflow-y-auto md:rounded-xl md:border md:border-[#1b222a] md:bg-[#0c1014] md:p-3">
            <p className="mb-2 text-[9.5px] uppercase tracking-[0.16em] text-[#4e5a67]">
              controls
            </p>
            {dialBody}
          </aside>
        </div>
      </div>

      {/* mobile shutter bar */}
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-[#1b222a] bg-[#0a0c0f]/95 px-4 py-3 backdrop-blur md:hidden">
        {shutterBar}
      </div>

      {toast ? (
        <div className="fixed bottom-28 left-1/2 z-30 -translate-x-1/2 rounded-full bg-[#7ff0d8] px-3 py-1.5 text-[11px] font-medium text-[#0a0c0f] md:bottom-6">
          {toast}
        </div>
      ) : null}

      {/* mobile spot sheet */}
      {spotOpen ? (
        <div className="fixed inset-0 z-20 flex flex-col bg-[#0a0c0f] px-4 pb-4 pt-3 md:hidden">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#4e5a67]">spots</p>
            <button
              type="button"
              onClick={() => {
                setSpotOpen(false);
                setQuery("");
              }}
              className="text-[12px] text-[#8d9aa8]"
            >
              done
            </button>
          </div>
          {spotList}
        </div>
      ) : null}

      {/* mobile dial sheet */}
      {dial ? (
        <div
          className="fixed inset-0 z-20 flex flex-col justify-end bg-black/60 md:hidden"
          onClick={() => setDial(false)}
        >
          <div
            className="max-h-[86vh] overflow-y-auto rounded-t-2xl border-t border-[#232b35] bg-[#0e1216] px-4 pb-8 pt-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#2a323c]" />
            {dialBody}
          </div>
        </div>
      ) : null}
    </div>
  );
}