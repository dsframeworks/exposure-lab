import { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  BookOpen,
  Check,
  CheckCircle2,
  CircleHelp,
  Eye,
  EyeOff,
  Flag,
  FlaskConical,
  Fullscreen,
  Info,
  Keyboard,
  Lightbulb,
  LockKeyhole,
  Menu,
  Minimize,
  Monitor,
  Pause,
  Play,
  Presentation,
  RotateCcw,
  Save,
  Sparkles,
  X,
} from "lucide-react";
import Sidebar, { Brand } from "./components/Sidebar";
import IllustrationPanel from "./components/Illustrations";
import { PreviewPanel, SceneArt, SettingsStrip } from "./components/Scene";
import Controls from "./components/Controls";
import {
  CHALLENGES,
  DEFAULTS,
  MODULES,
  MODULE_NOTES,
  checkChallenge,
  guideFor,
  initialSettings,
  validSettings,
  type ControlKey,
  type GuideStep,
  type ModuleId,
  type Settings,
  type StopDirection,
} from "./lib/lab";
import "./App.css";

type Guide = {
  steps: GuideStep[];
  index: number;
  paused: boolean;
  done: boolean;
};
type SlideLayout = "both" | "illustration" | "preview";
type Snapshots = { A: Settings | null; B: Settings | null };

function App() {
  const [module, setModule] = useState<ModuleId>("overview");
  const [settings, setSettings] = useState<Settings>(initialSettings);
  const [activeControl, setActiveControl] = useState<ControlKey | null>(null);
  const [paused, setPaused] = useState(false);
  const [guide, setGuide] = useState<Guide | null>(null);
  const [slide, setSlide] = useState(false);
  const [slideLayout, setSlideLayout] = useState<SlideLayout>("both");
  const [slideBg, setSlideBg] = useState("light");
  const [hidden, setHidden] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [help, setHelp] = useState(false);
  const [snapshots, setSnapshots] = useState<Snapshots>(() => {
    try {
      const v = JSON.parse(
        localStorage.getItem("filmskool-versions-v1") || "null",
      );
      if (
        v &&
        ["A", "B"].every(
          (k) =>
            v[k] === null ||
            (v[k] &&
              Object.keys(DEFAULTS).every((p) => Number.isFinite(v[k][p])) &&
              [24, 25, 30, 50, 60].includes(v[k].fps)),
        )
      )
        return {
          A: v.A ? validSettings(v.A) : null,
          B: v.B ? validSettings(v.B) : null,
        };
    } catch {
      /* Keep local-only saving optional. */
    }
    return { A: null, B: null };
  });
  const [challenge, setChallenge] = useState(0);
  const [hint, setHint] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const [direction, setDirection] = useState<StopDirection>("up");
  const [stopStep, setStopStep] = useState(1);
  const [toast, setToast] = useState("");
  const stateRef = useRef(settings);
  const slideExitButton = useRef<HTMLButtonElement>(null);
  const helpCloseButton = useRef<HTMLButtonElement>(null);
  const moduleIndex = MODULES.findIndex((m) => m.id === module);
  const current = MODULES[moduleIndex];
  const currentStep = guide?.steps[guide.index];
  const stopDenominator =
    module === "stops"
      ? (direction === "up" ? stopStep === 0 : stopStep === 1)
        ? 100
        : 50
      : undefined;
  const stageSettings =
    module === "stops" ? { ...settings, fps: 25 } : settings;
  const note = MODULE_NOTES[module];
  useEffect(() => {
    stateRef.current = settings;
    try {
      localStorage.setItem("filmskool-exposure-v1", JSON.stringify(settings));
    } catch {
      /* Private mode. */
    }
  }, [settings]);
  useEffect(() => {
    try {
      localStorage.setItem("filmskool-versions-v1", JSON.stringify(snapshots));
    } catch {
      /* Private mode. */
    }
  }, [snapshots]);
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => {
    const onChange = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  useEffect(() => {
    if (slide || help || mobileOpen) {
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
  }, [slide, help, mobileOpen]);
  useEffect(() => {
    if (help) helpCloseButton.current?.focus();
    else if (slide) slideExitButton.current?.focus();
  }, [help, slide]);
  const update = (next: Settings) => {
    const valid = validSettings(next);
    stateRef.current = valid;
    setSettings(valid);
  };
  const change = (key: ControlKey, value: number) => {
    setGuide(null);
    setResult(null);
    setActiveControl(key);
    update({ ...stateRef.current, [key]: value });
  };
  const applyGuideStep = useCallback((step: GuideStep) => {
    const next = validSettings({ ...stateRef.current, ...step.patch });
    stateRef.current = next;
    setSettings(next);
    if (["aperture", "shutter", "iso", "light"].includes(step.focus))
      setActiveControl(step.focus as ControlKey);
    if (step.save)
      setSnapshots((old) => ({ ...old, [step.save!]: { ...next } }));
    if (step.stop) {
      setDirection(step.stop[0]);
      setStopStep(step.stop[1]);
    }
  }, []);
  const beginGuide = () => {
    const steps = guideFor(module, challenge, stateRef.current);
    setPaused(false);
    setResult(null);
    applyGuideStep(steps[0]);
    setGuide({ steps, index: 0, paused: false, done: false });
  };
  useEffect(() => {
    if (!guide || guide.paused || guide.done) return;
    const timer = setTimeout(() => {
      const n = guide.index + 1;
      if (n >= guide.steps.length) {
        setGuide({ ...guide, done: true });
        return;
      }
      applyGuideStep(guide.steps[n]);
      setGuide({ ...guide, index: n });
    }, guide.steps[guide.index].ms || 2250);
    return () => clearTimeout(timer);
  }, [guide, applyGuideStep]);
  const startChallenge = (n: number) => {
    setChallenge(n);
    setResult(null);
    setHint(false);
    setGuide(null);
    setActiveControl(null);
    update({ ...CHALLENGES[n].initial });
  };
  const navigate = (id: ModuleId) => {
    setGuide(null);
    setModule(id);
    setMobileOpen(false);
    setActiveControl(null);
    if (id === "challenges" && module !== "challenges")
      startChallenge(challenge);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const reset = () => {
    setGuide(null);
    setActiveControl(null);
    setResult(null);
    if (module === "challenges") update({ ...CHALLENGES[challenge].initial });
    else if (module === "stops") {
      setDirection("up");
      setStopStep(1);
    } else if (
      module === "aperture" ||
      module === "shutter" ||
      module === "iso" ||
      module === "light"
    )
      update({
        ...stateRef.current,
        [module]: DEFAULTS[module],
        ...(module === "shutter" ? { fps: 25 } : {}),
      });
    else update({ ...DEFAULTS });
    setToast("Controls reset to their starting values");
  };
  const changeStop = (d: StopDirection, n: number) => {
    setGuide(null);
    setDirection(d);
    setStopStep(n);
  };
  const enterSlide = useCallback((layout: SlideLayout = "both") => {
    setSlideLayout(layout);
    setSlide(true);
    setHidden(false);
    setMobileOpen(false);
    setHelp(false);
  }, []);
  const leaveSlide = useCallback(() => {
    setSlide(false);
    setHidden(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }, []);
  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen)
        await document.documentElement.requestFullscreen();
      else
        setToast(
          "Fullscreen is unavailable. Use your browser’s fullscreen control.",
        );
    } catch {
      setToast(
        "Fullscreen is unavailable here. Open the app in its own browser window.",
      );
    }
  }, []);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === "Escape") {
        if (help) setHelp(false);
        else if (mobileOpen) setMobileOpen(false);
        else if (slide) leaveSlide();
        else setGuide(null);
        return;
      }
      const typing =
        el.tagName === "TEXTAREA" ||
        (el instanceof HTMLInputElement && el.type !== "range") ||
        el.isContentEditable;
      if (typing || help) return;
      if (
        el.tagName === "SELECT" &&
        !(slide && ["h", "f"].includes(e.key.toLowerCase()))
      )
        return;
      if (e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (slide) leaveSlide();
        else enterSlide();
      }
      if (slide && e.key.toLowerCase() === "h") {
        e.preventDefault();
        setHidden((v) => !v);
      }
      if (slide && e.key.toLowerCase() === "f") {
        e.preventDefault();
        void toggleFullscreen();
      }
      if (e.key === "?") {
        e.preventDefault();
        setHelp(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [slide, help, mobileOpen, enterSlide, leaveSlide, toggleFullscreen]);
  const saveVersion = (key: "A" | "B") => {
    setGuide(null);
    setSnapshots((old) => ({ ...old, [key]: { ...stateRef.current } }));
    setToast(`Version ${key} saved`);
  };
  const comparePanels = (clean = false) => (
    <div className="compare-grid">
      {(["A", "B"] as const).map((k) => (
        <section
          className={`compare-panel version-${k} ${guide && !guide.done && (!snapshots[k] || currentStep?.save === k) ? "guided-comparison" : ""}`}
          key={k}
          aria-label={`Version ${k}`}
        >
          {!clean && (
            <div className="compare-head">
              <span className="version-letter">{k}</span>
              <h2>Version {k}</h2>
              <span className={`saved-state ${snapshots[k] ? "saved" : ""}`}>
                {snapshots[k] ? <LockKeyhole size={11} /> : <i />}
                {snapshots[k] ? "Saved" : "Live settings"}
              </span>
            </div>
          )}
          <SceneArt
            settings={snapshots[k] || settings}
            paused={paused || !!guide?.paused}
          />
          {!clean && (
            <>
              <SettingsStrip settings={snapshots[k] || settings} />
              <div className="compare-actions">
                <button onClick={() => saveVersion(k)} className="save-version">
                  <Save size={13} />
                  Save version {k}
                </button>
                <button
                  className="reset-button"
                  disabled={!snapshots[k]}
                  onClick={() => {
                    setGuide(null);
                    setSnapshots((old) => ({ ...old, [k]: null }));
                    setToast(`Version ${k} is showing live settings`);
                  }}
                  aria-label={`Reset version ${k}`}
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
              </div>
            </>
          )}
        </section>
      ))}
    </div>
  );
  const guideBanner = () =>
    guide && (
      <div className={`guide-banner ${guide.done ? "guide-complete" : ""}`}>
        <div className="guide-icon">
          {guide.done ? (
            <Check size={17} />
          ) : (
            <Play size={15} fill="currentColor" />
          )}
        </div>
        <div className="guide-caption">
          <span>
            {guide.done
              ? "DEMO COMPLETE"
              : guide.paused
                ? "DEMO PAUSED"
                : "GUIDED DEMO"}{" "}
            <b>
              · {guide.index + 1} / {guide.steps.length}
            </b>
          </span>
          <p aria-live="polite">{currentStep?.caption}</p>
        </div>
        <div className="guide-actions">
          {!guide.done && (
            <button
              onClick={() => setGuide({ ...guide, paused: !guide.paused })}
              title={guide.paused ? "Resume demo" : "Pause demo"}
            >
              {guide.paused ? <Play size={13} /> : <Pause size={13} />}
              <span>{guide.paused ? "Resume" : "Pause"}</span>
            </button>
          )}
          <button onClick={beginGuide} title="Replay demo">
            <RotateCcw size={13} />
            <span>Replay</span>
          </button>
          <button
            onClick={() => setGuide(null)}
            title="Exit demo"
            aria-label="Exit demo"
          >
            <X size={15} />
          </button>
        </div>
      </div>
    );
  const changeFps = (fps: number) => {
    setGuide(null);
    update({ ...settings, fps });
  };
  const controlPanel = (compact = false) => (
    <Controls
      module={module}
      settings={stageSettings}
      change={change}
      reset={reset}
      focus={guide && !guide.done ? currentStep?.focus : undefined}
      compact={compact}
      fpsChange={changeFps}
      direction={direction}
      stopStep={stopStep}
      onStop={changeStop}
    />
  );
  const visualPanels = (
    layout: SlideLayout = "both",
    clean = false,
    inSlide = false,
  ) =>
    module === "compare" && layout !== "preview" ? (
      comparePanels(clean)
    ) : (
      <div className={`visual-grid layout-${layout}`}>
        {layout !== "preview" && (
          <IllustrationPanel
            module={module}
            settings={stageSettings}
            challenge={challenge}
            direction={direction}
            stopStep={stopStep}
            paused={paused || !!guide?.paused}
            clean={clean}
          />
        )}
        {layout !== "illustration" && (
          <PreviewPanel
            settings={stageSettings}
            paused={paused || !!guide?.paused}
            onPause={() => {
              if (guide?.paused) {
                setGuide({ ...guide, paused: false });
                setPaused(false);
              } else setPaused((v) => !v);
            }}
            expand={inSlide ? undefined : () => enterSlide("preview")}
            denominator={stopDenominator}
            highlighted={!!guide && !guide.done}
            clean={clean}
          />
        )}
      </div>
    );
  const titleBlock = (
    <div className="lesson-heading">
      <div className="lesson-copy">
        <div className="lesson-kicker">
          <span className="lab-label">
            <FlaskConical size={12} /> INTERACTIVE LAB
          </span>
          <i />
          <span>MODULE {String(moduleIndex + 1).padStart(2, "0")} / 08</span>
        </div>
        <h1>{current.title}</h1>
        <p>{current.description}</p>
      </div>
      <button className="show-me" onClick={beginGuide}>
        <span>
          <Play size={12} fill="currentColor" />
        </span>
        Show me
      </button>
    </div>
  );
  return (
    <>
      <div
        className="app-shell"
        hidden={slide}
        inert={slide || help ? true : undefined}
      >
        <header className="topbar">
          <div className="brand-area">
            <button
              className="mobile-menu icon-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open learning modules"
            >
              <Menu size={21} />
            </button>
            <Brand />
          </div>
          <div className="app-wordmark">
            Exposure Lab<span className="wordmark-dot">.</span>
          </div>
          <div className="episode-context">
            <span className="episode-tag">EPISODE 03</span>
            <span>Understanding the Exposure Triangle</span>
          </div>
          <button
            className="help-button"
            title="Lab guide and keyboard shortcuts"
            aria-label="Open lab guide"
            onClick={() => setHelp(true)}
          >
            <CircleHelp size={19} />
          </button>
        </header>
        <div className="app-body">
          <Sidebar
            module={module}
            navigate={navigate}
            slide={() => enterSlide()}
            active={activeControl}
            mobileOpen={mobileOpen}
            close={() => setMobileOpen(false)}
          />
          <main className="workspace" id="main-content">
            {titleBlock}
            {guideBanner()}
            {module === "challenges" && (
              <div className="challenge-zone">
                <div className="challenge-tabs">
                  {CHALLENGES.map((c, i) => (
                    <button
                      key={c.name}
                      aria-pressed={challenge === i}
                      className={challenge === i ? "active" : ""}
                      onClick={() => startChallenge(i)}
                    >
                      <span>0{i + 1}</span>
                      {c.name}
                    </button>
                  ))}
                </div>
                <div className="challenge-prompt">
                  <div>
                    <Flag size={17} />
                    <strong>{CHALLENGES[challenge].question}</strong>
                  </div>
                  <button onClick={() => setHint((v) => !v)}>
                    {hint ? "Hide hint" : "Get a hint"}
                    <Lightbulb size={13} />
                  </button>
                </div>
                {hint && (
                  <p className="challenge-hint">{CHALLENGES[challenge].hint}</p>
                )}
              </div>
            )}
            {visualPanels()}
            {controlPanel()}
            {module === "challenges" && (
              <div className="challenge-check">
                <button
                  className="check-button"
                  onClick={() => {
                    setGuide(null);
                    setResult(checkChallenge(challenge, settings));
                  }}
                >
                  <CheckCircle2 size={15} />
                  Check my settings
                </button>
                {result && (
                  <div
                    className={`challenge-result ${result.ok ? "success" : ""}`}
                    role="status"
                  >
                    {result.ok ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <Lightbulb size={16} />
                    )}
                    <p>
                      <b>
                        {result.ok ? "You did it! " : "Keep experimenting. "}
                      </b>
                      {result.text}
                    </p>
                  </div>
                )}
              </div>
            )}
            <div className="learning-note">
              <div className="note-icon">
                <Lightbulb size={20} strokeWidth={1.7} />
              </div>
              <div>
                <h3>{note.title}</h3>
                <p>
                  {note.text}
                  {note.extra && (
                    <>
                      <br />
                      {note.extra}
                    </>
                  )}
                </p>
              </div>
            </div>
            <footer className="module-footer">
              <div className="module-progress">
                <BookOpen size={14} />
                <span>
                  Module {String(moduleIndex + 1).padStart(2, "0")} of 08
                </span>
                <div>
                  {MODULES.map((m, i) => (
                    <i
                      key={m.id}
                      className={i <= moduleIndex ? "filled" : ""}
                    />
                  ))}
                </div>
              </div>
              <button
                onClick={() =>
                  navigate(MODULES[(moduleIndex + 1) % MODULES.length].id)
                }
              >
                {moduleIndex === 7
                  ? "Back to overview"
                  : `Next: ${MODULES[moduleIndex + 1].label}`}
                <ArrowRight size={15} />
              </button>
            </footer>
          </main>
        </div>
      </div>
      {slide && (
        <div
          className={`slide-stage ${hidden ? "stage-hidden" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Slide Mode"
          onKeyDown={(e) => {
            if (e.key === "Tab") {
              const els = Array.from(
                e.currentTarget.querySelectorAll<HTMLElement>(
                  "button:not(:disabled), select, input",
                ),
              ).filter((x) => x.offsetParent !== null);
              if (
                els.length &&
                ((e.shiftKey && document.activeElement === els[0]) ||
                  (!e.shiftKey &&
                    document.activeElement === els[els.length - 1]))
              ) {
                e.preventDefault();
                els[e.shiftKey ? els.length - 1 : 0].focus();
              }
            }
          }}
        >
          {!hidden && (
            <div className="slide-toolbar">
              <button
                ref={slideExitButton}
                onClick={leaveSlide}
                className="exit-slide"
              >
                <ArrowLeft size={15} />
                Exit Slide Mode
              </button>
              <span className="slide-ratio">
                <Presentation size={14} />
                16:9
              </span>
              <div className="slide-toolbar-options">
                <div
                  className="background-switch"
                  aria-label="Canvas background"
                >
                  <span>Canvas</span>
                  {["light", "dark", "green"].map((bg) => (
                    <button
                      key={bg}
                      className={`bg-swatch swatch-${bg} ${slideBg === bg ? "active" : ""}`}
                      aria-label={`${bg === "green" ? "Solid green" : bg === "dark" ? "Dark" : "Light"} background`}
                      aria-pressed={slideBg === bg}
                      onClick={() => setSlideBg(bg)}
                    >
                      {slideBg === bg && <Check size={12} />}
                    </button>
                  ))}
                </div>
                <select
                  value={slideLayout}
                  aria-label="Slide layout"
                  onChange={(e) =>
                    setSlideLayout(e.target.value as SlideLayout)
                  }
                >
                  <option value="both">Illustration + Preview</option>
                  <option value="illustration">Illustration Only</option>
                  <option value="preview">Preview Only</option>
                </select>
                <button
                  className="toolbar-icon"
                  aria-label="Reset slide settings"
                  title="Reset"
                  onClick={reset}
                >
                  <RotateCcw size={16} />
                </button>
                <button
                  className="toolbar-icon"
                  title="Hide controls and labels (H)"
                  aria-label="Hide controls and labels"
                  onClick={() => setHidden(true)}
                >
                  <EyeOff size={16} />
                </button>
                <button
                  className="toolbar-icon"
                  onClick={() => void toggleFullscreen()}
                  title="Fullscreen (F)"
                  aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
                >
                  {fullscreen ? (
                    <Minimize size={16} />
                  ) : (
                    <Fullscreen size={16} />
                  )}
                </button>
              </div>
            </div>
          )}
          <div className="slide-viewport">
            <div
              className={`slide-canvas canvas-${slideBg} ${hidden ? "slide-clean" : ""}`}
              data-layout={slideLayout}
            >
              {!hidden && (
                <div className="slide-title">
                  <div>
                    <div className="slide-module-number">
                      MODULE {String(moduleIndex + 1).padStart(2, "0")}
                    </div>
                    <h2>{current.title}</h2>
                  </div>
                  <button className="slide-demo" onClick={beginGuide}>
                    <Play size={12} fill="currentColor" />
                    Show me
                  </button>
                </div>
              )}
              {!hidden && guideBanner()}
              {visualPanels(slideLayout, hidden, true)}
              {!hidden && controlPanel(true)}
            </div>
          </div>
          {hidden && (
            <button
              className="reveal-controls"
              onClick={() => setHidden(false)}
              aria-label="Reveal controls and labels"
              title="Reveal controls and labels (H)"
            >
              <Eye size={15} />
              <span>Show controls</span>
              <kbd>H</kbd>
            </button>
          )}
          {!hidden && (
            <div className="slide-hint">
              <Keyboard size={13} />
              <kbd>H</kbd> hide controls & labels <i /> <kbd>F</kbd> fullscreen{" "}
              <i /> <kbd>Esc</kbd> exit
            </div>
          )}
        </div>
      )}
      {help && (
        <div className="modal-backdrop" onClick={() => setHelp(false)}>
          <section
            className="help-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-title"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === "Tab") {
                e.preventDefault();
                helpCloseButton.current?.focus();
              }
            }}
          >
            <button
              ref={helpCloseButton}
              className="modal-close icon-btn"
              onClick={() => setHelp(false)}
              aria-label="Close lab guide"
            >
              <X size={19} />
            </button>
            <div className="help-symbol">
              <FlaskConical size={26} />
            </div>
            <div className="help-eyebrow">FILM SKOOL · EPISODE 03</div>
            <h2 id="help-title">Welcome to Exposure Lab.</h2>
            <p>Learn what your camera does, one setting at a time.</p>
            <div className="help-steps">
              <div>
                <AudioLines />
                <span>
                  <b>Try a slider</b>Watch the camera and the live scene change
                  together.
                </span>
              </div>
              <div>
                <Sparkles />
                <span>
                  <b>Follow a guided demo</b>Choose “Show me.” Move any slider
                  to take over.
                </span>
              </div>
              <div>
                <Monitor />
                <span>
                  <b>Teach in Slide Mode</b>A clean, scalable 16:9 canvas for
                  external screen recording. No video is recorded by the lab.
                </span>
              </div>
            </div>
            <h3>
              <Keyboard size={15} />
              Keyboard shortcuts
            </h3>
            <dl>
              <div>
                <dt>Enter or exit Slide Mode</dt>
                <dd>
                  <kbd>S</kbd>
                </dd>
              </div>
              <div>
                <dt>Hide / reveal slide controls and labels</dt>
                <dd>
                  <kbd>H</kbd>
                </dd>
              </div>
              <div>
                <dt>Fullscreen in Slide Mode</dt>
                <dd>
                  <kbd>F</kbd>
                </dd>
              </div>
              <div>
                <dt>Adjust a focused slider</dt>
                <dd>
                  <kbd>←</kbd> <kbd>→</kbd>
                </dd>
              </div>
              <div>
                <dt>Exit a demo, dialog or slide</dt>
                <dd>
                  <kbd>Esc</kbd>
                </dd>
              </div>
            </dl>
            <div className="help-disclaimer">
              <Info size={14} />
              Illustrative simulation, not a camera measurement tool.
            </div>
          </section>
        </div>
      )}
      {toast && !(slide && hidden) && (
        <div className="toast" role="status">
          <Check size={15} />
          {toast}
        </div>
      )}
    </>
  );
}
export default App;
