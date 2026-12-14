import { useId, type CSSProperties } from "react";
import {
  Minus,
  Plus,
  ArrowRight,
  RotateCcw,
  SlidersHorizontal,
  Camera,
  Lightbulb,
} from "lucide-react";
import {
  APERTURES,
  SHUTTERS,
  ISOS,
  CONTROL_INFO,
  valueLabel,
  type Settings,
  type ControlKey,
  type ModuleId,
  type StopDirection,
} from "../lib/lab";

type ControlProps = {
  kind: ControlKey;
  settings: Settings;
  change: (key: ControlKey, value: number) => void;
  focus?: string;
  compact?: boolean;
  expanded?: boolean;
};
export function ControlCard({
  kind,
  settings,
  change,
  focus,
  compact = false,
  expanded = false,
}: ControlProps) {
  const c = CONTROL_INFO[kind],
    id = useId();
  const first =
    kind === "shutter" ? SHUTTERS.findIndex((v) => v >= settings.fps) : 0;
  const max =
    kind === "aperture"
      ? APERTURES.length - 1
      : kind === "shutter"
        ? SHUTTERS.length - 1
        : kind === "iso"
          ? ISOS.length - 1
          : 100;
  const value = settings[kind];
  const style = {
    "--control-color": c.color,
    "--control-tint": c.tint,
    "--range-progress": `${((value - first) / (max - first)) * 100}%`,
  } as CSSProperties;
  return (
    <div
      className={`control-card control-${kind} ${focus === kind ? "guided-focus" : ""} ${expanded ? "expanded-control" : ""} ${compact ? "compact-control" : ""}`}
      style={style}
    >
      <div className="control-heading">
        <span className="control-symbol">
          <c.icon size={21} strokeWidth={1.7} />
        </span>
        <div className="control-name">
          <label htmlFor={id}>
            {kind === "light" && expanded ? "Change room light" : c.label}
          </label>
          <span>{c.sub}</span>
        </div>
        <output htmlFor={id} className="control-value">
          {valueLabel(kind, settings)}
          {kind === "shutter" && <small> s</small>}
        </output>
      </div>
      <div className="range-wrap">
        <input
          id={id}
          type="range"
          min={first}
          max={max}
          step="1"
          value={value}
          onChange={(e) => change(kind, Number(e.target.value))}
          aria-label={kind === "light" ? "Change room light" : c.label}
          aria-valuetext={`${kind === "iso" ? "ISO " : ""}${valueLabel(kind, settings)}${kind === "shutter" ? " second" : ""}`}
        />
      </div>
      <div className="range-ends">
        <span>
          {kind === "shutter" ? `1/${SHUTTERS[first]} · Slow` : c.min}
        </span>
        <span>{c.max}</span>
      </div>
      {!compact && (
        <div className="control-presets" aria-label={`${c.label} presets`}>
          {c.presets.map((label, i) => {
            const v = Math.max(first, c.presetValues[i]);
            return (
              <button
                key={label}
                className={value === v ? "preset-active" : ""}
                aria-pressed={value === v}
                onClick={() => change(kind, v)}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
export function StopControls({
  direction,
  step,
  change,
}: {
  direction: StopDirection;
  step: number;
  change: (d: StopDirection, step: number) => void;
}) {
  const id = useId(),
    up = direction === "up";
  return (
    <div className="stop-control-panel">
      <div>
        <div className="stop-label">Choose a light change</div>
        <div className="stop-switch">
          <button
            className={up ? "active" : ""}
            onClick={() => change("up", 1)}
          >
            <Plus size={14} />1 stop · double
          </button>
          <button
            className={!up ? "active" : ""}
            onClick={() => change("down", 1)}
          >
            <Minus size={14} />1 stop · half
          </button>
        </div>
      </div>
      <div
        className="stop-range"
        style={
          {
            "--control-color": "#8a73c8",
            "--control-tint": "#eee7fa",
            "--range-progress": `${step * 100}%`,
          } as CSSProperties
        }
      >
        <div className="stop-label">
          <label htmlFor={id}>Exposure step</label>
          <b>{(up ? step === 0 : step === 1) ? "1/100" : "1/50"} s</b>
        </div>
        <input
          type="range"
          id={id}
          min="0"
          max="1"
          step="1"
          value={step}
          onChange={(e) => change(direction, Number(e.target.value))}
          aria-valuetext={step === 0 ? "Before" : "After"}
        />
        <div className="range-ends">
          <span>Before</span>
          <span>After</span>
        </div>
      </div>
    </div>
  );
}
const LESSON_TIPS: Record<string, { title: string; text: string }> = {
  aperture: {
    title: "Watch the tree",
    text: "Move toward “Wide open.” Notice the larger opening, brighter image and softer tree behind the character.",
  },
  shutter: {
    title: "Watch the ball",
    text: "Move toward “Fast.” The ball keeps its speed, but its edges look sharper in a shorter exposure.",
  },
  iso: {
    title: "Watch the shadows",
    text: "Raise ISO. The preview brightens, but the light entering the sensor stays the same. Noise is illustrative.",
  },
  light: {
    title: "Watch the window",
    text: "Brighten the room. The window and light rays change together, without changing the camera’s ISO.",
  },
};
export default function Controls({
  module,
  settings,
  change,
  reset,
  focus,
  compact = false,
  fpsChange,
  direction,
  stopStep,
  onStop,
}: {
  module: ModuleId;
  settings: Settings;
  change: (k: ControlKey, v: number) => void;
  reset: () => void;
  focus?: string;
  compact?: boolean;
  fpsChange: (v: number) => void;
  direction: StopDirection;
  stopStep: number;
  onStop: (d: StopDirection, n: number) => void;
}) {
  const single =
    module === "aperture" ||
    module === "shutter" ||
    module === "iso" ||
    module === "light";
  const keys: ControlKey[] = single
    ? [module]
    : module === "compare" || module === "challenges"
      ? ["aperture", "shutter", "iso", "light"]
      : ["aperture", "shutter", "iso"];
  return (
    <section
      className={`controls-section ${compact ? "slide-controls" : ""} ${focus === "stops" ? "guided-stops" : ""}`}
      aria-label="Exposure controls"
    >
      {!compact && (
        <div className="section-heading">
          <h2>
            <SlidersHorizontal size={18} />
            {module === "stops"
              ? "Stop controls"
              : single
                ? "Try it yourself"
                : "Exposure controls"}
          </h2>
          <button className="reset-button" onClick={reset}>
            <RotateCcw size={13} />
            {single || module === "stops" ? "Reset" : "Reset all"}
          </button>
        </div>
      )}
      {module === "stops" ? (
        <StopControls direction={direction} step={stopStep} change={onStop} />
      ) : (
        <div
          className={`controls-grid ${single ? "single-controls" : ""} ${keys.length === 4 ? "four-controls" : ""}`}
        >
          {keys.map((k) => (
            <ControlCard
              key={k}
              kind={k}
              settings={settings}
              change={change}
              focus={focus}
              compact={compact}
              expanded={single}
            />
          ))}
          {single && !compact && (
            <div className="lesson-tip">
              <div className="tip-kicker">
                <Lightbulb size={14} /> LOOK CLOSER
              </div>
              <h3>{LESSON_TIPS[module].title}</h3>
              <p>{LESSON_TIPS[module].text}</p>
              {module === "shutter" && (
                <label className="fps-select">
                  <Camera size={13} />
                  Capture rate
                  <select
                    value={settings.fps}
                    onChange={(e) => fpsChange(Number(e.target.value))}
                    aria-label="Capture frame rate"
                  >
                    {[24, 25, 30, 50, 60].map((f) => (
                      <option key={f} value={f}>
                        {f} fps
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {module !== "shutter" && (
                <div className="tip-link">
                  <span />
                  Illustration <ArrowRight size={11} /> Preview
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
