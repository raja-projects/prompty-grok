"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { assemblePrompt } from "@/lib/assemble";
import {
  CONTACT,
  CONTACT_TAGS,
  type ContactAction,
} from "@/lib/contacts";
import {
  POSE_CAMERA,
  CAMERA_ANGLES,
  FRAMINGS,
  type PoseTag,
} from "@/lib/camera";
import { TOUCH, type TouchKey } from "@/lib/touches";
import { femaleDresses } from "@/lib/wardrobe";
import { VANTAGES, vantagePool } from "@/lib/vantages";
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
  type Settings,
  type GenderMix,
  type Ethnicity,
  type Covering,
  type Room,
  type Ratio,
  type Pov,
} from "@/lib/settings";

type ChipKey =
  | "cast"
  | "room"
  | "pose"
  | "contact"
  | "touch"
  | "wardrobe"
  | "camera"
  | "pov"
  | "vantage";



const CHIP_LABEL: Record<ChipKey, string> = {
  cast: "Cast",
  room: "Room",
  pose: "Pose",
  contact: "Contact",
  touch: "Touch",
  wardrobe: "Wardrobe",
  camera: "Camera",
  pov: "View",
  vantage: "Vantage",
};

const ROOMS: Room[] = ["bedroom", "kitchen", "bathroom", "balcony"];
const RATIOS: Ratio[] = ["1:1", "4:5", "9:16"];
const MIXES = Object.keys(MIX_LABEL) as GenderMix[];
const COVERS = Object.keys(COVER_LABEL) as Covering[];

const ROOM_BIAS: Record<Room, string[]> = {
  bedroom: ["door-crack", "mirror-edge", "curtain-gap"],
  kitchen: ["door-crack", "curtain-gap"],
  bathroom: ["door-crack", "mirror-edge"],
  balcony: ["balcony-rail", "window-glass"],
};

const human = (t: string) =>
  t.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const POSES = (Object.keys(POSE_CAMERA) as PoseTag[]).filter(
  (p) => !CONTACT_TAGS.includes(p),
);

const pick = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)]!;

interface Card {
  key: number;
  label: string;
  prompt: string;
  negative: string;
  locked: boolean;
}

export function Studio() {
  const [s, setS] = useState<Settings>(DEFAULTS);
  const [pose, setPose] = useState<PoseTag | null>("lying-back");
  const [contact, setContact] = useState<ContactAction | null>("buttock-press");
  const [deck, setDeck] = useState<Card[]>([]);
  const [batch, setBatch] = useState(6);
  const [toast, setToast] = useState("");
  const [controls, setControls] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [presets, setPresets] = useState<Record<string, Settings>>({});
  const [open, setOpen] = useState<ChipKey | null>(null);
  const keyRef = useRef(1);

  useEffect(() => {
    setS(loadSettings());
    setPresets(loadPresets());
  }, []);
  useEffect(() => saveSettings(s), [s]);

  const patch = useCallback(
    (fn: (prev: Settings) => Settings) => setS((prev) => fn(prev)),
    [],
  );

  const flash = (m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(""), 1400);
  };

  const makeCard = (locked: boolean): Card => {
    const pinned = s.vantage
      ? VANTAGES.find((x) => x.id === s.vantage && x.modes.includes(s.pov))
      : undefined;
    const v = pinned ?? pick(vantagePool(s.pov, 5, ROOM_BIAS[s.room]));
    const p = pick(POSES);
    const a = assemblePrompt({ ...s, vantage: v.id }, p, contact ?? undefined, []);
    return {
      key: keyRef.current++,
      label: `${v.label} · ${human(p)}`,
      prompt: a.prompt,
      negative: a.negative,
      locked,
    };
  };

  const generate = () => {
    const fresh = Array.from({ length: batch }, () => makeCard(false));
    setDeck((d) => [...d.filter((c) => c.locked), ...fresh]);
    flash(`${batch} prompts made`);
  };

  const reroll = (key: number) =>
    setDeck((d) => d.map((c) => (c.key === key ? makeCard(c.locked) : c)));

  const copyOne = async (p: string) => {
    try {
      await navigator.clipboard.writeText(p);
      flash("copied");
    } catch {
      flash("copy failed");
    }
  };

  const copyAll = async () => {
    if (!deck.length) return;
    try {
      await navigator.clipboard.writeText(deck.map((c) => c.prompt).join("\n\n"));
      flash(`copied ${deck.length}`);
    } catch {
      flash("copy failed");
    }
  };

  const onSavePreset = () => {
    const name = window.prompt("Preset name");
    if (!name?.trim()) return;
    savePreset(name, s);
    setPresets(loadPresets());
    flash("preset saved");
  };

  const onLoadPreset = (name: string) => {
    const p = presets[name];
    if (!p) return;
    setS({ ...DEFAULTS, ...p });
    flash(`loaded ${name}`);
  };

  const onDeletePreset = (name: string) => {
    deletePreset(name);
    setPresets(loadPresets());
  };

  const value = (k: ChipKey): string => {
    switch (k) {
      case "cast":
        return `${MIX_LABEL[s.genderMix]}, ${s.femaleAge} and ${s.maleAge}, ${ETH_LABEL[s.ethnicity]}`;
      case "room":
        return human(s.room);
      case "pose":
        return pose ? human(pose) : "none";
      case "contact":
        return contact ? CONTACT[contact].label : "none";
      case "touch":
        return s.touch ? TOUCH[s.touch as TouchKey]?.label ?? s.touch : "none";
      case "wardrobe":
        return (
          femaleDresses(s.femaleAge).find((d) => d.id === s.femaleDress)?.label ??
          s.femaleDress
        );
      case "camera":
        return s.camera === "manual" ? "manual" : "auto";
      case "pov":
        return s.pov === "voyeur" ? "Hidden (voyeur)" : "Direct (real)";
      case "vantage":
        return VANTAGES.find((v) => v.id === s.vantage)?.label ?? "auto";
    }
  };

  const optionsFor = (k: ChipKey): { id: string; label: string }[] => {
    switch (k) {
      case "cast":
        return MIXES.map((m) => ({ id: m, label: MIX_LABEL[m] }));
      case "room":
        return ROOMS.map((r) => ({ id: r, label: human(r) }));
      case "pose":
        return POSES.map((p) => ({ id: p, label: human(p) }));
      case "contact":
        return (Object.keys(CONTACT) as ContactAction[]).map((c) => ({
          id: c,
          label: CONTACT[c].label,
        }));
      case "touch":
        return (Object.keys(TOUCH) as TouchKey[]).map((t) => ({
          id: t,
          label: TOUCH[t].label,
        }));
      case "wardrobe":
        return femaleDresses(s.femaleAge).map((d) => ({
          id: d.id,
          label: d.label,
        }));
      case "camera":
        return [
          { id: "auto", label: "Auto (from pose)" },
          ...CAMERA_ANGLES.map((a) => ({ id: `a:${a.id}`, label: a.label })),
        ];
      case "pov":
        return [
          { id: "voyeur", label: "Hidden / voyeur" },
          { id: "real", label: "Direct / real" },
        ];
      case "vantage":
        return [
          { id: "auto", label: "Auto" },
          ...VANTAGES.filter((v) => v.modes.includes(s.pov)).map((v) => ({
            id: v.id,
            label: v.label,
          })),
        ];
    }
  };

  const choose = (k: ChipKey, id: string) => {
    if (k === "cast") patch((p) => ({ ...p, genderMix: id as GenderMix }));
    else if (k === "room") patch((p) => ({ ...p, room: id as Room }));
    else if (k === "pose") setPose(id as PoseTag);
    else if (k === "contact") setContact(id as ContactAction);
    else if (k === "touch") patch((p) => ({ ...p, touch: id }));
    else if (k === "wardrobe") patch((p) => ({ ...p, femaleDress: id }));
    else if (k === "pov") patch((p) => ({ ...p, pov: id as Pov, vantage: "" }));
    else if (k === "vantage")
      patch((p) => ({ ...p, vantage: id === "auto" ? "" : id }));
    else if (k === "camera") {
      if (id === "auto") patch((p) => ({ ...p, camera: "auto", cameraOverride: "" }));
      else {
        const angle = id.slice(2);
        const f = FRAMINGS.find((x) => x.id === "half-body")!;
        patch((p) => ({
          ...p,
          camera: "manual",
          cameraOverride: `${CAMERA_ANGLES.find((a) => a.id === angle)?.prompt ?? ""}, ${f.prompt}`,
        }));
      }
    }
    setOpen(null);
  };

  return (
    <div className="mx-auto flex w-full max-w-[560px] flex-col gap-3 px-4 py-6 text-prompty-ink">
      <header className="flex items-baseline justify-between">
        <h1 className="text-[15px] font-semibold">Shot</h1>
        <div className="flex gap-2 text-[11px]">
          <button
            type="button"
            onClick={() => setSettingsOpen((v) => !v)}
            className="rounded-full border border-prompty-line px-2.5 py-1 text-prompty-muted"
          >
            settings
          </button>
          <button
            type="button"
            onClick={() => setControls((v) => !v)}
            className="rounded-full border border-prompty-line px-2.5 py-1 text-prompty-muted"
          >
            {controls ? "hide controls" : "controls"}
          </button>
        </div>
      </header>

      {settingsOpen ? (
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-prompty-line bg-white p-3 text-[11px]">
          <label className="flex flex-col gap-1">
            Her age
            <input
              type="number"
              value={s.femaleAge}
              onChange={(e) =>
                patch((p) => ({ ...p, femaleAge: clampAge(+e.target.value) }))
              }
              className="rounded border border-prompty-line px-2 py-1"
            />
          </label>
          <label className="flex flex-col gap-1">
            His age
            <input
              type="number"
              value={s.maleAge}
              onChange={(e) =>
                patch((p) => ({ ...p, maleAge: clampMaleAge(+e.target.value) }))
              }
              className="rounded border border-prompty-line px-2 py-1"
            />
          </label>
          <label className="flex flex-col gap-1">
            Ethnicity
            <select
              value={s.ethnicity}
              onChange={(e) =>
                patch((p) => ({ ...p, ethnicity: e.target.value as Ethnicity }))
              }
              className="rounded border border-prompty-line px-2 py-1"
            >
              {(Object.keys(ETH_LABEL) as Ethnicity[]).map((e) => (
                <option key={e} value={e}>
                  {ETH_LABEL[e]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            Ratio
            <select
              value={s.ratio}
              onChange={(e) =>
                patch((p) => ({ ...p, ratio: e.target.value as Ratio }))
              }
              className="rounded border border-prompty-line px-2 py-1"
            >
              {RATIOS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            Cover
            <select
              value={s.covering}
              onChange={(e) =>
                patch((p) => ({ ...p, covering: e.target.value as Covering }))
              }
              className="rounded border border-prompty-line px-2 py-1"
            >
              {COVERS.map((c) => (
                <option key={c} value={c}>
                  {COVER_LABEL[c]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 pt-4">
            <input
              type="checkbox"
              checked={s.expressions}
              onChange={(e) =>
                patch((p) => ({ ...p, expressions: e.target.checked }))
              }
            />
            face reactions
          </label>
          <label className="col-span-2 flex items-center gap-2">
            <input
              type="checkbox"
              checked={s.gemini}
              onChange={(e) => patch((p) => ({ ...p, gemini: e.target.checked }))}
            />
            Gemini-safe (hide negative block, add phone-photo tail)
          </label>
        </div>
      ) : null}

      {controls ? (
        <div className="divide-y divide-prompty-line rounded-xl border border-prompty-line bg-white">
          {(Object.keys(CHIP_LABEL) as ChipKey[]).map((k) => {
            const isOpen = open === k;
            return (
              <div key={k}>
                <div className="flex items-center gap-2 px-3 py-2">
                  <span className="w-[62px] shrink-0 text-[11px] text-prompty-muted">
                    {CHIP_LABEL[k]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : k)}
                    className={`min-w-0 flex-1 truncate rounded-md border px-2 py-1 text-left text-[12px] ${
                      isOpen ? "border-prompty-ink" : "border-prompty-line"
                    }`}
                  >
                    {value(k)}
                  </button>
                </div>
                {isOpen ? (
                  <div className="max-h-[170px] overflow-y-auto border-t border-prompty-line px-3 py-2">
                    <div className="flex flex-wrap gap-1.5">
                      {optionsFor(k).map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => choose(k, o.id)}
                          className="rounded-full border border-prompty-line px-2 py-1 text-[11px] hover:border-prompty-ink"
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={generate}
          className="flex-1 rounded-lg bg-prompty-ink px-3 py-2 text-[12px] font-medium text-white"
        >
          generate {batch}
        </button>
        <select
          value={batch}
          onChange={(e) => setBatch(+e.target.value)}
          className="rounded-lg border border-prompty-line px-2 py-2 text-[11px]"
        >
          {[3, 6, 10, 15].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={copyAll}
          className="rounded-lg border border-prompty-line px-3 py-2 text-[11px]"
        >
          copy all
        </button>
        <button
          type="button"
          onClick={() => setDeck([])}
          className="rounded-lg border border-prompty-line px-2 py-2 text-[11px]"
        >
          clear
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
        <button
          type="button"
          onClick={onSavePreset}
          className="rounded-full border border-prompty-line px-2 py-1 text-prompty-muted"
        >
          + save preset
        </button>
        {Object.keys(presets).map((n) => (
          <span
            key={n}
            className="flex items-center gap-1 rounded-full border border-prompty-line px-2 py-1"
          >
            <button type="button" onClick={() => onLoadPreset(n)}>
              {n}
            </button>
            <button
              type="button"
              onClick={() => onDeletePreset(n)}
              className="text-prompty-muted"
            >
              ×
            </button>
          </span>
        ))}
      </div>

      {deck.length ? (
        <div className="flex flex-col gap-2">
          {deck.map((c, i) => (
            <div
              key={c.key}
              className="rounded-xl border border-prompty-line bg-white p-2.5"
            >
              <div className="mb-1 flex items-center justify-between text-[10px] text-prompty-muted">
                <span className="truncate">
                  {i + 1} · {c.label}
                </span>
                <span className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeck((d) =>
                      d.map((x) => (x.key === c.key ? { ...x, locked: !x.locked } : x))
                    )}
                    className={c.locked ? "text-prompty-ink" : ""}
                  >
                    {c.locked ? "kept" : "keep"}
                  </button>
                  <button type="button" onClick={() => reroll(c.key)}>
                    reroll
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeck((d) => d.filter((x) => x.key !== c.key))}
                  >
                    ×
                  </button>
                </span>
              </div>
              <p className="text-[11px] leading-relaxed">{c.prompt}</p>
              <div className="mt-1.5 flex justify-end">
                <button
                  type="button"
                  onClick={() => copyOne(c.prompt)}
                  className="rounded-md border border-prompty-ink px-2 py-1 text-[11px]"
                >
                  copy
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-prompty-line p-4 text-center text-[11px] text-prompty-muted">
          press generate
        </p>
      )}

      {!s.gemini && deck.length ? (
        <details className="text-[10px] text-prompty-muted">
          <summary className="cursor-pointer">negative (not for Gemini)</summary>
          <p className="mt-1 select-all text-[11px]">{deck[0]?.negative}</p>
          <button
            type="button"
            onClick={() => deck[0] && copyOne(deck[0].negative)}
            className="mt-1 rounded-md border border-prompty-line px-2 py-1 text-[11px]"
          >
            copy negative
          </button>
        </details>
      ) : null}

      {toast ? (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-prompty-ink px-3 py-1.5 text-[11px] text-white">
          {toast}
        </div>
      ) : null}
    </div>
  );
}