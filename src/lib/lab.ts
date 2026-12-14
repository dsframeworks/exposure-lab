import {
  Aperture,
  ScanLine,
  PanelsTopLeft,
  Sun,
  Columns2,
  Flag,
  Layers3,
  Timer,
  AudioLines,
} from "lucide-react";

export type ModuleId =
  | "overview"
  | "aperture"
  | "shutter"
  | "iso"
  | "light"
  | "compare"
  | "challenges"
  | "stops";
export type ControlKey = "aperture" | "shutter" | "iso" | "light";
export type Settings = {
  aperture: number;
  shutter: number;
  iso: number;
  light: number;
  fps: number;
};
export type StopDirection = "up" | "down";
export const APERTURES = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16];
export const SHUTTERS = [30, 50, 60, 125, 250, 500];
export const ISOS = [100, 200, 400, 800, 1600, 3200, 6400];
export const DEFAULTS: Settings = {
  aperture: 3,
  shutter: 3,
  iso: 2,
  light: 60,
  fps: 25,
};
export const MODULES = [
  {
    id: "overview",
    label: "Exposure Overview",
    title: "Exposure Overview",
    icon: PanelsTopLeft,
    description:
      "Three settings, one image. Explore how the exposure triangle works.",
  },
  {
    id: "aperture",
    label: "Aperture",
    title: "Aperture",
    icon: Aperture,
    description:
      "Open the lens. Let in more light. Watch the background soften.",
  },
  {
    id: "shutter",
    label: "Shutter",
    title: "Shutter",
    icon: Timer,
    description:
      "Explore how exposure time changes brightness and captures motion.",
  },
  {
    id: "iso",
    label: "ISO",
    title: "ISO",
    icon: AudioLines,
    description: "Follow the signal from the sensor to the finished image.",
  },
  {
    id: "light",
    label: "Scene Light",
    title: "Scene Light",
    icon: Sun,
    description:
      "Change the light in the room, not the settings on the camera.",
  },
  {
    id: "compare",
    label: "Compare",
    title: "Compare Versions",
    icon: Columns2,
    description: "Save two looks, then see their differences side by side.",
  },
  {
    id: "challenges",
    label: "Challenges",
    title: "Learning Challenges",
    icon: Flag,
    description:
      "Put your camera skills to work, one small experiment at a time.",
  },
  {
    id: "stops",
    label: "Stops",
    title: "Understanding Stops",
    icon: Layers3,
    description: "Double the light or halve it. That’s a change of one stop.",
  },
] as const;
export const CONTROL_INFO = {
  aperture: {
    label: "Aperture",
    sub: "Opening size",
    icon: Aperture,
    color: "#8871d1",
    tint: "#efebfb",
    min: "f/1.4 · Wide",
    max: "f/16 · Narrow",
    presets: ["Wide open", "Medium", "Narrow"],
    presetValues: [0, 3, 7],
  },
  shutter: {
    label: "Shutter",
    sub: "Time per frame",
    icon: Timer,
    color: "#528bc5",
    tint: "#e8f1fb",
    min: "1/30 · Slow",
    max: "1/500 · Fast",
    presets: ["Slow", "Medium", "Fast"],
    presetValues: [0, 3, 5],
  },
  iso: {
    label: "ISO",
    sub: "Signal brightness",
    icon: AudioLines,
    color: "#c29439",
    tint: "#fbf1d9",
    min: "100 · Low",
    max: "6400 · High",
    presets: ["Low", "Medium", "High"],
    presetValues: [0, 2, 6],
  },
  light: {
    label: "Scene light",
    sub: "Light in the room",
    icon: Sun,
    color: "#439b83",
    tint: "#e2f2ec",
    min: "0% · Dark",
    max: "100% · Bright",
    presets: ["Dim", "Daylight", "Bright"],
    presetValues: [20, 60, 100],
  },
} as const;
export const MODULE_NOTES: Record<
  ModuleId,
  { title: string; text: string; extra?: string }
> = {
  overview: {
    title: "The big idea",
    text: "Aperture and shutter affect light reaching the sensor. ISO can change image brightness, but it does not add light.",
  },
  aperture: {
    title: "Small number, big opening",
    text: "A smaller f-number opens the blades wider, so more light reaches the sensor.",
    extra:
      "Background blur also depends on distance, focal length and other factors.",
  },
  shutter: {
    title: "Time makes a difference",
    text: "A longer exposure gathers more light and records more movement. A shorter exposure can make the ball look sharper.",
  },
  iso: {
    title: "Brightness is not more light",
    text: "ISO can change image brightness, but it does not add light.",
    extra: "Noise and ISO behavior vary by camera and recording mode.",
  },
  light: {
    title: "Start with the light",
    text: "A brighter room sends more light into the camera. Raising ISO changes the image signal, not the light in the room.",
  },
  compare: {
    title: "Same brightness, different look",
    text: "Two images can look equally bright but have different background blur, motion blur or visible noise. Look at the tree, the ball and the shadows.",
  },
  challenges: {
    title: "Explore the trade-offs",
    text: "There isn’t one perfect setting. Decide what matters for your shot: brightness, a soft background or sharp motion.",
  },
  stops: {
    title: "One stop at a time",
    text: "At the same aperture and scene light, changing from 1/100 second to 1/50 second doubles exposure time. The sensor receives approximately double the light.",
  },
};
export const CHALLENGES = [
  {
    name: "Brighten the Scene",
    question: "Can you make the character easier to see?",
    hint: "Try more room light, a wider aperture, a longer exposure or a higher ISO.",
    initial: { ...DEFAULTS, light: 35, iso: 1 },
    icon: Sun,
  },
  {
    name: "Freeze the Ball",
    question: "Can you make the moving ball look sharper?",
    hint: "Try a shorter exposure, such as 1/250 second. With other settings fixed, the image may darken.",
    initial: { ...DEFAULTS, shutter: 0, iso: 0 },
    icon: ScanLine,
  },
  {
    name: "Blurry Background",
    question: "Can you make the background look blurrier?",
    hint: "Open the aperture to f/2.8 or wider. Distance and focal length also affect background blur.",
    initial: { ...DEFAULTS, aperture: 5, iso: 4 },
    icon: Aperture,
  },
] as const;
export const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));
export const incomingLight = (s: Settings) =>
  (s.light / 60) * (4 / APERTURES[s.aperture]) ** 2;
export const exposureEV = (s: Settings, denominator = SHUTTERS[s.shutter]) =>
  Math.log2(
    Math.max(
      0.0001,
      incomingLight(s) * (125 / denominator) * (ISOS[s.iso] / 400),
    ),
  );
export const brightness = (s: Settings, d?: number) =>
  s.light === 0 ? 0.035 : clamp(2 ** (exposureEV(s, d) * 0.285), 0.09, 2.7);
export const backgroundBlur = (s: Settings) =>
  3.8 * ((16 - APERTURES[s.aperture]) / 14.6) ** 9;
export const motionBlur = (denominator: number) => 145 / denominator;
export const valueLabel = (key: ControlKey, s: Settings) =>
  key === "aperture"
    ? `f/${APERTURES[s.aperture]}`
    : key === "shutter"
      ? `1/${SHUTTERS[s.shutter]}`
      : key === "iso"
        ? `${ISOS[s.iso]}`
        : `${s.light}%`;
export function validSettings(s: Settings): Settings {
  const firstAllowed = SHUTTERS.findIndex((v) => v >= s.fps);
  return {
    ...s,
    aperture: clamp(Math.round(s.aperture), 0, 7),
    shutter: clamp(Math.round(s.shutter), firstAllowed, 5),
    iso: clamp(Math.round(s.iso), 0, 6),
    light: clamp(Math.round(s.light), 0, 100),
  };
}
export function initialSettings(): Settings {
  try {
    const raw = JSON.parse(
      localStorage.getItem("filmskool-exposure-v1") || "null",
    );
    if (
      raw &&
      Object.keys(DEFAULTS).every((k) => Number.isFinite(raw[k])) &&
      [24, 25, 30, 50, 60].includes(raw.fps)
    )
      return validSettings(raw);
  } catch {
    /* An unavailable storage area must not interrupt a lesson. */
  }
  return { ...DEFAULTS };
}
export type GuideStep = {
  caption: string;
  focus: ControlKey | "preview" | "stops" | "compare";
  patch?: Partial<Settings>;
  save?: "A" | "B";
  stop?: [StopDirection, number];
  ms?: number;
};
export function guideFor(
  id: ModuleId,
  challenge: number,
  s: Settings,
): GuideStep[] {
  if (id === "aperture")
    return [7, 6, 5, 4, 3, 2, 1, 0].map((v, i) => ({
      focus: "aperture",
      patch: { aperture: v },
      caption:
        i === 0
          ? "Start with a narrow opening at f/16."
          : i < 5
            ? "Watch each blade move as the lens opens wider."
            : "More light reaches the sensor, and the background softens.",
      ms: i === 0 ? 1900 : 950,
    }));
  if (id === "shutter")
    return [0, 1, 2, 3, 4, 5].map((v, i) => ({
      focus: "shutter",
      patch: { fps: 25, shutter: v },
      caption:
        i === 0
          ? "At 1/30 second, the ball moves during the exposure."
          : i < 4
            ? "A shorter exposure captures less of the ball’s movement."
            : "The ball looks sharper, but the shorter exposure gathers less light.",
      ms: 1600,
    }));
  if (id === "iso")
    return [0, 1, 2, 3, 4, 5, 6].map((v, i) => ({
      focus: "iso",
      patch: { iso: v },
      caption:
        i === 0
          ? "Start at ISO 100. Notice the light entering the sensor."
          : i < 4
            ? "The image signal changes, but the incoming light stays the same."
            : "Look closely: noise can become more visible in the shadows.",
      ms: 1500,
    }));
  if (id === "light")
    return [15, 30, 45, 60, 80, 100].map((v, i) => ({
      focus: "light",
      patch: { light: v },
      caption:
        i === 0
          ? "Start in a dim room, keeping camera settings fixed."
          : "Brighter room light sends more real light to the sensor.",
      ms: 1350,
    }));
  if (id === "compare")
    return [
      {
        focus: "compare",
        patch: { ...DEFAULTS },
        save: "A",
        caption: "Version A saves our starting point: f/4 and 1/125 second.",
        ms: 2400,
      },
      {
        focus: "aperture",
        patch: { aperture: 2 },
        caption: "Open to f/2.8 to gather about twice as much light.",
      },
      {
        focus: "shutter",
        patch: { shutter: 4 },
        caption: "Halve the exposure time to balance the brightness.",
      },
      {
        focus: "compare",
        save: "B",
        caption:
          "Compare the saved versions: similar brightness, a softer tree and a sharper ball.",
      },
    ];
  if (id === "stops")
    return [
      {
        focus: "stops",
        stop: ["up", 0],
        caption: "At 1/100 second, imagine collecting one unit of light.",
      },
      {
        focus: "stops",
        stop: ["up", 1],
        caption:
          "At 1/50 second, twice the time means approximately twice the light.",
      },
      {
        focus: "stops",
        stop: ["down", 0],
        caption: "Now start with two units at 1/50 second.",
      },
      {
        focus: "stops",
        stop: ["down", 1],
        caption:
          "Halving exposure time removes one stop: two light units become one.",
      },
    ];
  if (id === "challenges") {
    const base = CHALLENGES[challenge].initial;
    if (challenge === 0)
      return [
        {
          focus: "light",
          patch: { ...base },
          caption: "Our character is in a dim room. Let’s add real light.",
        },
        ...[50, 70, 95].map((v) => ({
          focus: "light" as const,
          patch: { light: v },
          caption: "More room light makes the character easier to see.",
        })),
      ];
    if (challenge === 1)
      return [0, 2, 3, 4, 5].map((v, i) => ({
        focus: "shutter",
        patch: i === 0 ? { ...base } : { shutter: v },
        caption:
          i === 0
            ? "Look at the moving ball’s soft edges."
            : "Shorten the exposure: the ball looks sharper without slowing down.",
        ms: 1600,
      }));
    return [5, 4, 3, 2, 1].map((v, i) => ({
      focus: "aperture",
      patch: i === 0 ? { ...base } : { aperture: v },
      caption:
        i === 0
          ? "Look at the tree through the window."
          : "A wider opening softens the background in this example.",
      ms: 1450,
    }));
  }
  return [
    {
      focus: "aperture",
      patch: { ...s, aperture: 4, shutter: 3, iso: 2, light: 60 },
      caption: "Start with the lens opening. Watch the purple aperture blades.",
    },
    {
      focus: "aperture",
      patch: { aperture: 3 },
      caption: "A wider aperture lets more light reach the sensor.",
    },
    {
      focus: "shutter",
      patch: { shutter: 4 },
      caption:
        "A shorter exposure gathers less light and makes motion sharper.",
    },
    {
      focus: "iso",
      patch: { iso: 3 },
      caption:
        "Higher ISO brightens the image signal without adding any light.",
    },
    {
      focus: "preview",
      caption: "Three settings work together. Now try a slider yourself.",
    },
  ];
}
export function checkChallenge(
  id: number,
  s: Settings,
): { ok: boolean; text: string } {
  const base = CHALLENGES[id].initial;
  if (id === 0) {
    if (exposureEV(s) - exposureEV(base) < 0.65)
      return {
        ok: false,
        text: "A little brighter! Try adding room light, widening the aperture, lengthening exposure or raising ISO.",
      };
    const why = [
      s.light > base.light
        ? "More room light sends more light into the camera."
        : "",
      s.aperture < base.aperture
        ? "A wider aperture lets in more light and can soften the background."
        : "",
      s.shutter < base.shutter
        ? "A longer exposure gathers more light, with more motion blur."
        : "",
      s.iso > base.iso
        ? "A higher ISO brightens the image signal, without adding light."
        : "",
    ].filter(Boolean);
    return {
      ok: true,
      text: `The character is easier to see. ${why.join(" ")}`,
    };
  }
  if (id === 1)
    return SHUTTERS[s.shutter] >= 250
      ? {
          ok: true,
          text: "Sharper motion! A shorter exposure records less movement. It also gathers less light with other settings fixed.",
        }
      : {
          ok: false,
          text: "The ball is still moving during the exposure. Try 1/250 or 1/500 second.",
        };
  return s.aperture <= 2
    ? {
        ok: true,
        text: "The background is softer! A wider aperture helps here. Distance, focal length and other factors matter too.",
      }
    : {
        ok: false,
        text: "Try a wider opening, such as f/2.8. A smaller f-number means a larger opening.",
      };
}
