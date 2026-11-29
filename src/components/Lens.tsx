"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { assemblePrompt } from "@/lib/assemble";
import { CONTACT, CONTACT_TAGS, type ContactAction } from "@/lib/contacts";
import { POSE_CAMERA, type PoseTag } from "@/lib/camera";
import { femaleDresses } from "@/lib/wardrobe";
import { VANTAGES, vantagePool } from "@/lib/vantages";
import { SPOTS, SPOT_GROUPS, TIER_LABEL, spotById } from "@/lib/spots";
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
  type Settings,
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

const human = (t: string) =>
  t.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

interface Frame {
  key: number;
  label: string;
  prompt: string;
  negative: string;
  kept: boolean;
}

export function Lens() {
  const [s, setS] = useState<Settings>(DEFAULTS);
  const [spotId, setSpotId] = useState("home-bedroom");
  const [spotOpen, setSpotOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [dial, setDial] = useState(false);
  const [action, setAction] = useState<string>("");
  const [lightPin, setLightPin] = useState<string>("");
  const [dressPin, setDressPin] = useState<string>("");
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
  const previewV =
    pinned ?? vantagePool(s.pov, spot.tier, spot.vantages)[0] ?? VANTAGES[0]!;
  const previewLight = (lightPin || spot.lights[0] || s.light) as Light;

  const makeFrame = (kept: boolean): Frame => {
    const v = pinned ?? pick(vantagePool(s.pov, spot.tier, spot.vantages), VANTAGES[0]!);
    const p = pick(POSES, "standing-front" as PoseTag);
    const c = action ? (action as ContactAction) : pick(ACTIONS, undefined as never);
    const l = (lightPin || pick(spot.lights, s.light)) as Light;
    const d = dressPin || pick(femaleDresses(s.femaleAge).map((x) => x.id), s.femaleDress);
    const a = assemblePrompt({ ...s, light: l, femaleDress: d, vantage: v.id }, p, c, [], spot);
    return {
      key: keyRef.current++,
      label: `${v.label} · ${human(p)} · ${human(c)}`,
      prompt: a.prompt,
      negative: a.negative,
      kept,
    };
  };

  const shutter = () => {
    const fresh = Array.from({ length: 9 }, () => makeFrame(false));
    setDeck((d) => [...d.filter((x) => x.kept), ...fresh]);
    flash("9 frames");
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

  const visible = SPOTS.filter(
    (x) =>
      !query.trim() ||
      x.label.toLowerCase().includes(query.toLowerCase()) ||
      x.group.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#0a0c0f] pb-28 text-[#e7ecf2]">
      <div className="mx-auto flex w-full max-w-[540px] flex-col gap-3 px-4 pt-5">

        <header className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold tracking-[0.22em]">LENS</span>
            <span className="text-[10px] text-[#5f6b78]">{spot.group}</span>
          </div>
          <div className="flex gap-2 text-[10px]">
            <button
              type="button"
              onClick={saveRoll}
              className="rounded-full border border-[#232b35] px-2.5 py-1 text-[#8d9aa8]"
            >
              save roll
            </button>
            <button
              type="button"
              onClick={() => setDial(true)}
              className="rounded-full border border-[#232b35] px-2.5 py-1 text-[#8d9aa8]"
            >
              dial
            </button>
          </div>
        </header>

        {Object.keys(rolls).length ? (
          <div className="no-bar flex gap-1.5 overflow-x-auto text-[10px]">
            {Object.keys(rolls).map((n) => (
              <span
                key={n}
                className="flex shrink-0 items-center gap-1 rounded-full border border-[#232b35] px-2 py-1"
              >
                <button type="button" onClick={() => loadRoll(n)}>
                  {n}
                </button>
                <button
                  type="button"
                  className="text-[#5f6b78]"
                  onClick={() => {
                    deletePreset(n);
                    const spots = { ...loadRollSpots() };
                    delete spots[n];
                    localStorage.setItem(ROLL_SPOT_KEY, JSON.stringify(spots));
                    setRollSpots(spots);
                    setRolls(loadPresets());
                  }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        ) : null}

        {/* viewfinder */}
        <div className="relative overflow-hidden rounded-2xl border border-[#232b35] bg-[#0e1216] p-4">
          <span className="absolute left-2 top-2 h-4 w-4 border-l border-t border-[#7ff0d8]/40" />
          <span className="absolute right-2 top-2 h-4 w-4 border-r border-t border-[#7ff0d8]/40" />
          <span className="absolute bottom-2 left-2 h-4 w-4 border-b border-l border-[#7ff0d8]/40" />
          <span className="absolute bottom-2 right-2 h-4 w-4 border-b border-r border-[#7ff0d8]/40" />

          <button
            type="button"
            onClick={() => setSpotOpen(true)}
            className="w-full text-left"
          >
            <div className="flex items-center gap-2">
              <span className="text-[17px] font-medium leading-tight">{spot.label}</span>
              <span className="text-[10px] text-[#5f6b78]">▾</span>
            </div>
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

          <p className="mt-3 text-[12px] leading-relaxed text-[#a9b5c2]">
            {previewV.prompt}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#1b222a] pt-2.5 text-[10px] text-[#7d8a98]">
            <span className="rounded border border-[#232b35] px-1.5 py-0.5">
              {LIGHT_LABEL[previewLight].split(",")[0]}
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
        <div className="no-bar -mx-4 flex gap-1.5 overflow-x-auto px-4">
          <button
            type="button"
            onClick={() => patch((p) => ({ ...p, vantage: "" }))}
            className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-[11px] ${
              s.vantage === ""
                ? "border-[#7ff0d8] text-[#7ff0d8]"
                : "border-[#232b35] text-[#8d9aa8]"
            }`}
          >
            auto
          </button>
          {VANTAGES.filter((v) => v.modes.includes(s.pov)).map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => patch((p) => ({ ...p, vantage: v.id }))}
              className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-[11px] ${
                s.vantage === v.id
                  ? "border-[#7ff0d8] text-[#7ff0d8]"
                  : "border-[#232b35] text-[#8d9aa8]"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        {/* shutter */}
        <div className="flex items-center justify-center gap-6 py-1">
          <button
            type="button"
            onClick={() => patch((p) => ({ ...p, pov: p.pov === "voyeur" ? "real" : "voyeur", vantage: "" }))}
            className="w-[74px] text-left text-[10px] leading-tight text-[#7d8a98]"
          >
            <span className="block text-[13px] text-[#e7ecf2]">
              {s.pov === "voyeur" ? "Hidden" : "Direct"}
            </span>
            tap to switch
          </button>

          <button
            type="button"
            onClick={shutter}
            aria-label="Shoot nine frames"
            className="flex h-[68px] w-[68px] items-center justify-center rounded-full border-[3px] border-[#7ff0d8] bg-[#7ff0d8]/10 active:bg-[#7ff0d8]/25"
          >
            <span className="h-[46px] w-[46px] rounded-full bg-[#7ff0d8]" />
          </button>

          <button
            type="button"
            onClick={() => copy(deck.filter((f) => f.kept).map((f) => f.prompt).join("\n\n"))}
            className="w-[74px] text-right text-[10px] leading-tight text-[#7d8a98]"
          >
            <span className="block text-[13px] text-[#e7ecf2]">
              {deck.filter((f) => f.kept).length}
            </span>
            copy kept
          </button>
        </div>

        {/* filmstrip */}
        {deck.length ? (
          <div className="flex flex-col gap-2">
            {deck.map((f, i) => (
              <div
                key={f.key}
                className={`flex overflow-hidden rounded-lg border ${
                  f.kept ? "border-[#7ff0d8]/50 bg-[#0f1a17]" : "border-[#1b222a] bg-[#0e1216]"
                }`}
              >
                <div className="sprocket w-3 shrink-0 bg-[#12171d]" />
                <div className="min-w-0 flex-1 p-2.5">
                  <div className="flex items-center justify-between text-[9.5px] text-[#5f6b78]">
                    <span className="truncate">
                      {String(i + 1).padStart(2, "0")} · {f.label}
                    </span>
                    <span className="flex shrink-0 gap-2.5 pl-2">
                      <button
                        type="button"
                        onClick={() =>
                          setDeck((d) =>
                            d.map((x) => (x.key === f.key ? { ...x, kept: !x.kept } : x)),
                          )
                        }
                        className={f.kept ? "text-[#7ff0d8]" : ""}
                      >
                        {f.kept ? "kept" : "keep"}
                      </button>
                      <button type="button" onClick={() => reroll(f.key)}>
                        ↻
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeck((d) => d.filter((x) => x.key !== f.key))}
                      >
                        ×
                      </button>
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#c3cdd8]">
                    {f.prompt}
                  </p>
                  <div className="mt-1.5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => copy(f.prompt)}
                      className="rounded border border-[#2a323c] px-2 py-0.5 text-[10px] text-[#a9b5c2]"
                    >
                      copy
                    </button>
                  </div>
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
            <p className="mt-1 select-all text-[11px] text-[#8d9aa8]">{deck[0]?.negative}</p>
          </details>
        ) : null}
      </div>

      {toast ? (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-[#7ff0d8] px-3 py-1.5 text-[11px] font-medium text-[#0a0c0f]">
          {toast}
        </div>
      ) : null}

      {/* spot picker */}
      {spotOpen ? (
        <div className="fixed inset-0 z-20 flex flex-col bg-[#0a0c0f]">
          <div className="flex items-center gap-2 border-b border-[#1b222a] px-4 py-3">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a spot"
              className="flex-1 rounded-lg border border-[#232b35] bg-[#0e1216] px-3 py-2 text-[13px] outline-none placeholder:text-[#4e5a67]"
            />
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
          <div className="flex-1 overflow-y-auto px-4 py-3">
            {SPOT_GROUPS.map((g) => {
              const list = visible.filter((x) => x.group === g);
              if (!list.length) return null;
              return (
                <div key={g} className="mb-4">
                  <p className="mb-1.5 text-[10px] uppercase tracking-[0.16em] text-[#4e5a67]">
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
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-[12.5px] ${
                          x.id === spotId
                            ? "border-[#7ff0d8] bg-[#0f1a17]"
                            : "border-[#1b222a]"
                        }`}
                      >
                        <span className="flex-1">{x.label}</span>
                        <span className="flex gap-[2px]">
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
      ) : null}

      {/* dial sheet */}
      {dial ? (
        <div className="fixed inset-0 z-20 flex flex-col justify-end bg-black/60" onClick={() => setDial(false)}>
          <div
            className="max-h-[86vh] overflow-y-auto rounded-t-2xl border-t border-[#232b35] bg-[#0e1216] px-4 pb-8 pt-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#2a323c]" />

            <div className="grid grid-cols-2 gap-3 text-[11px]">
              <label className="flex flex-col gap-1">
                Her age <span className="text-[#7ff0d8]">{s.femaleAge}</span>
                <input
                  type="range"
                  min={10}
                  max={30}
                  value={s.femaleAge}
                  onChange={(e) => patch((p) => ({ ...p, femaleAge: clampAge(+e.target.value) }))}
                />
              </label>
              <label className="flex flex-col gap-1">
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

            <p className="mb-1 mt-4 text-[10px] uppercase tracking-wider text-[#4e5a67]">cast</p>
            <div className="no-bar flex gap-1.5 overflow-x-auto pb-1">
              {MIXES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => patch((p) => ({ ...p, genderMix: m }))}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] ${
                    s.genderMix === m ? "border-[#7ff0d8] text-[#7ff0d8]" : "border-[#232b35] text-[#8d9aa8]"
                  }`}
                >
                  {MIX_LABEL[m]}
                </button>
              ))}
            </div>

            <p className="mb-1 mt-4 text-[10px] uppercase tracking-wider text-[#4e5a67]">skin</p>
            <div className="flex gap-1.5">
              {(Object.keys(ETH_LABEL) as Ethnicity[]).map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => patch((p) => ({ ...p, ethnicity: e }))}
                  className={`rounded-full border px-2.5 py-1 text-[11px] ${
                    s.ethnicity === e ? "border-[#7ff0d8] text-[#7ff0d8]" : "border-[#232b35] text-[#8d9aa8]"
                  }`}
                >
                  {ETH_LABEL[e]}
                </button>
              ))}
            </div>

            <p className="mb-1 mt-4 text-[10px] uppercase tracking-wider text-[#4e5a67]">action</p>
            <div className="no-bar flex gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setAction("")}
                className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] ${
                  action === "" ? "border-[#7ff0d8] text-[#7ff0d8]" : "border-[#232b35] text-[#8d9aa8]"
                }`}
              >
                shuffle
              </button>
              {ACTIONS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAction(a)}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] ${
                    action === a ? "border-[#7ff0d8] text-[#7ff0d8]" : "border-[#232b35] text-[#8d9aa8]"
                  }`}
                >
                  {CONTACT[a].label}
                </button>
              ))}
            </div>

            <p className="mb-1 mt-4 text-[10px] uppercase tracking-wider text-[#4e5a67]">light</p>
            <div className="no-bar flex gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setLightPin("")}
                className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] ${
                  lightPin === "" ? "border-[#7ff0d8] text-[#7ff0d8]" : "border-[#232b35] text-[#8d9aa8]"
                }`}
              >
                spot default
              </button>
              {LIGHTS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLightPin(l)}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] ${
                    lightPin === l ? "border-[#7ff0d8] text-[#7ff0d8]" : "border-[#232b35] text-[#8d9aa8]"
                  }`}
                >
                  {human(l)}
                </button>
              ))}
            </div>

            <p className="mb-1 mt-4 text-[10px] uppercase tracking-wider text-[#4e5a67]">dress</p>
            <div className="no-bar flex gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setDressPin("")}
                className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] ${
                  dressPin === "" ? "border-[#7ff0d8] text-[#7ff0d8]" : "border-[#232b35] text-[#8d9aa8]"
                }`}
              >
                shuffle
              </button>
              {femaleDresses(s.femaleAge).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDressPin(d.id)}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] ${
                    dressPin === d.id ? "border-[#7ff0d8] text-[#7ff0d8]" : "border-[#232b35] text-[#8d9aa8]"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <p className="mb-1 mt-4 text-[10px] uppercase tracking-wider text-[#4e5a67]">cover</p>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(COVER_LABEL) as Covering[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => patch((p) => ({ ...p, covering: c }))}
                  className={`rounded-full border px-2.5 py-1 text-[11px] ${
                    s.covering === c ? "border-[#7ff0d8] text-[#7ff0d8]" : "border-[#232b35] text-[#8d9aa8]"
                  }`}
                >
                  {COVER_LABEL[c]}
                </button>
              ))}
            </div>

            <p className="mb-1 mt-4 text-[10px] uppercase tracking-wider text-[#4e5a67]">frame</p>
            <div className="flex flex-wrap gap-1.5">
              {RATIOS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => patch((p) => ({ ...p, ratio: r }))}
                  className={`rounded-full border px-2.5 py-1 text-[11px] ${
                    s.ratio === r ? "border-[#7ff0d8] text-[#7ff0d8]" : "border-[#232b35] text-[#8d9aa8]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-[#1b222a] pt-3 text-[11.5px]">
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
                  checked={s.gemini}
                  onChange={(e) => patch((p) => ({ ...p, gemini: e.target.checked }))}
                />
                Gemini-safe
              </label>
            </div>

            <button
              type="button"
              onClick={() => setDial(false)}
              className="mt-4 w-full rounded-lg bg-[#7ff0d8] py-2 text-[12px] font-medium text-[#0a0c0f]"
            >
              done
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}