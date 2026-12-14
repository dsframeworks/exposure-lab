import {
  Aperture,
  AudioLines,
  Presentation,
  Triangle,
  Timer,
  X,
  ArrowUpRight,
} from "lucide-react";
import { MODULES, type ControlKey, type ModuleId } from "../lib/lab";

export function Brand() {
  return (
    <div className="brand" aria-label="Film Skool by Fusion Flix">
      <svg
        className="brand-mark"
        width="45"
        height="43"
        viewBox="0 0 50 45"
        aria-hidden="true"
      >
        <g transform="rotate(-7 25 24)">
          <path d="M5 16h40v21a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z" fill="#252736" />
          <path d="m4 10 37-7 2 9-37 7Z" fill="#262838" />
          <path
            d="m10 9 7-1.4-3 9-7 1.3Zm13-2.5 7-1.4-3 9-7 1.3Zm13-2.4 5-.9 1.7 7.9-8.7 1.7Z"
            fill="#cae894"
          />
          <path d="m22 23 9 5-9 6Z" fill="#d9d2fa" />
          <circle cx="9" cy="21" r="1.5" fill="#9290aa" />
        </g>
      </svg>
      <div>
        <strong>Film Skool</strong>
        <span>BY FUSION FLIX</span>
      </div>
    </div>
  );
}
export function TriangleMap({
  active,
  onNavigate,
}: {
  active: ControlKey | null;
  onNavigate: (id: ModuleId) => void;
}) {
  return (
    <div className="triangle-card">
      <div className="triangle-title">
        <Triangle size={13} /> Exposure triangle
      </div>
      <div className="triangle-map">
        <svg viewBox="0 0 170 100" aria-hidden="true">
          <path
            d="M85 20 33 80h104Z"
            fill="#eae5f5"
            stroke="#b8adcf"
            strokeWidth="1.4"
          />
          <path
            d="m85 20 0 40-52 20m52-20 52 20"
            fill="none"
            stroke="#cec3df"
            strokeDasharray="3 3"
          />
          <circle cx="85" cy="59" r="4" fill="#c5b8dc" />
        </svg>
        <button
          className={`triangle-node node-a ${active === "aperture" ? "lit" : ""}`}
          onClick={() => onNavigate("aperture")}
          title="Aperture: opening size"
        >
          <span>
            <Aperture size={18} />
          </span>
          <b>Aperture</b>
        </button>
        <button
          className={`triangle-node node-s ${active === "shutter" ? "lit" : ""}`}
          onClick={() => onNavigate("shutter")}
          title="Shutter: time per frame"
        >
          <span>
            <Timer size={17} />
          </span>
          <b>Shutter</b>
        </button>
        <button
          className={`triangle-node node-i ${active === "iso" ? "lit" : ""}`}
          onClick={() => onNavigate("iso")}
          title="ISO: signal / image brightness"
        >
          <span>
            <AudioLines size={17} />
          </span>
          <b>ISO</b>
        </button>
      </div>
      <p aria-live="polite">
        {active === "aperture" ? (
          "Aperture: opening size"
        ) : active === "shutter" ? (
          "Shutter: time per frame"
        ) : active === "iso" ? (
          "ISO: signal / image brightness"
        ) : (
          <>
            Tap a corner to explore <ArrowUpRight size={11} />
          </>
        )}
      </p>
    </div>
  );
}
export default function Sidebar({
  module,
  navigate,
  slide,
  active,
  mobileOpen,
  close,
}: {
  module: ModuleId;
  navigate: (id: ModuleId) => void;
  slide: () => void;
  active: ControlKey | null;
  mobileOpen: boolean;
  close: () => void;
}) {
  return (
    <>
      {mobileOpen && (
        <button
          className="drawer-backdrop"
          aria-label="Close navigation"
          onClick={close}
        />
      )}
      <aside className={`sidebar ${mobileOpen ? "drawer-open" : ""}`}>
        <div className="mobile-drawer-head">
          <Brand />
          <button
            className="icon-btn"
            aria-label="Close navigation"
            onClick={close}
          >
            <X size={18} />
          </button>
        </div>
        <button className="slide-mode-button" onClick={slide}>
          <Presentation size={17} />
          <span>Slide Mode</span>
          <kbd>S</kbd>
        </button>
        <nav aria-label="Learning modules">
          <div className="nav-label">LEARNING MODULES</div>
          {MODULES.slice(0, 5).map((m) => (
            <button
              key={m.id}
              onClick={() => navigate(m.id)}
              className={`nav-item nav-${m.id} ${module === m.id ? "selected" : ""}`}
              aria-current={module === m.id ? "page" : undefined}
            >
              <m.icon size={18} />
              <span>{m.label}</span>
              {module === m.id && <i />}
            </button>
          ))}
          <div className="nav-rule" />
          <div className="nav-label practice-label">PUT IT INTO PRACTICE</div>
          {MODULES.slice(5).map((m) => (
            <button
              key={m.id}
              onClick={() => navigate(m.id)}
              className={`nav-item nav-${m.id} ${module === m.id ? "selected" : ""}`}
              aria-current={module === m.id ? "page" : undefined}
            >
              <m.icon size={18} />
              <span>{m.label}</span>
              {module === m.id && <i />}
            </button>
          ))}
        </nav>
        <div className="sidebar-lower">
          <TriangleMap active={active} onNavigate={navigate} />
          <div className="sidebar-foot">
            <span className="status-dot" /> An interactive learning studio
          </div>
        </div>
      </aside>
    </>
  );
}
