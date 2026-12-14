import { useId, type CSSProperties } from "react";
import { Maximize2, Pause, Play, Scan } from "lucide-react";
import {
  brightness,
  backgroundBlur,
  motionBlur,
  exposureEV,
  clamp,
  ISOS,
  SHUTTERS,
  type Settings,
} from "../lib/lab";

function RoomCharacter() {
  return (
    <g className="room-character">
      <ellipse cx="340" cy="264" rx="53" ry="8" fill="#bfa990" opacity=".38" />
      <path
        d="m315 178 46 1 2 38-5 33-19-1-3-43-7 25-5 18-18-4 6-38Z"
        fill="#525a78"
      />
      <path d="m343 194 2 49 12 1 5-37-1-19Z" fill="#414966" />
      <path d="m312 241 15 3-3 12-15-3Zm31 4 14 1 1 11-16 1Z" fill="#bb7e56" />
      <path d="m308 249 18 3-1 9-24 2c-8-1-8-7 0-9Z" fill="#f1efdd" />
      <path d="m299 258 26-1v5l-24 2q-8 0-6-5Z" fill="#374344" />
      <path d="m341 251 15-1 12 7q5 5-1 7l-28-3Z" fill="#f3f0df" />
      <path d="m339 258 32 3q1 5-6 5l-27-3Z" fill="#374344" />
      <path
        d="m307 254 7 3m31-1 6 2m-36-2 3-2m31 3 3-2"
        fill="none"
        stroke="#b3b4a5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="m309 128-12 14-4 28q-2 10 3 14 5 2 7-7l1-9 11-25Z"
        fill="#c98d62"
      />
      <path d="m294 168-2 9q-2 6 2 8 3 3 6 0l4-11-1-6Z" fill="#d89c72" />
      <path
        d="m294 180 1-6m2 9 2-9"
        stroke="#b77653"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <g className="waving-arm">
        <path
          d="m357 124 16 9 10-23 9 3-7 32q-3 8-11 5l-24-11Z"
          fill="#d59a6f"
        />
        <path
          d="m383 114-3-11q-1-5 2-5l4 5 1-13q1-5 4-1l1 13 3-13q2-4 4 0l-2 14 5-10q3-3 4 0l-6 15q-3 9-12 12Z"
          fill="#dca47c"
        />
        <path
          d="m387 108 4 4m2-7 3 2"
          fill="none"
          stroke="#bb805c"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
      <path
        d="m319 117 9-6 19 1 13 7 11 14-12 15-5-4 6 38q-22 8-51-1l4-37-8 6-10-14q8-13 24-19Z"
        fill="#efb74d"
      />
      <path
        d="m310 154 2-13 2-3-1 37 15 4-18-2Zm42-23 8 7-5 7Z"
        fill="#dca13e"
      />
      <path d="m318 119 7-5q9 15 22 0l8 4q-15 23-37 1Z" fill="#d19737" />
      <path d="m328 101 18 1v14q-5 10-15 3l-4-4Z" fill="#c38a63" />
      <path d="m329 106 16-5v9q-7 6-16 4Z" fill="#af7554" />
      <path d="m344 140 10-1-1 10-5 3-5-4Z" fill="#dd9f39" />
      <path d="m344 142 9-1" stroke="#f6cc77" strokeWidth="1.5" />
      <path
        d="m316 71q11-16 33-7 14 7 12 25-2 19-13 24-16 8-29-5-12-14-3-37Z"
        fill="#dba57c"
      />
      <path d="m318 88q-9-8-11 0-1 10 10 13Z" fill="#cf946e" />
      <path
        d="m312 89 5 6"
        stroke="#b77c5c"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M315 91q-11-10-10-21-7-7 0-15-2-10 11-11 6-13 19-7 13-7 22 3 12 1 12 12 7 9-3 18-6 6-17-2-6 7-15 2-2 11-13 10l-1 12Z"
        fill="#323637"
      />
      <path
        d="M308 58q6-6 12-2m1-13q6-4 13 1m2 10q6-6 13-2m3-7q5 0 7 5m-45 18q7 1 10-3"
        fill="none"
        stroke="#454746"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="m327 82 6-2m15 0 7 2"
        stroke="#614333"
        strokeWidth="2.7"
        strokeLinecap="round"
      />
      <ellipse cx="332" cy="88" rx="2.3" ry="3.8" fill="#3d3532" />
      <ellipse cx="352" cy="87" rx="2.3" ry="3.7" fill="#3d3532" />
      <circle cx="332.6" cy="86.6" r=".9" fill="white" />
      <circle cx="352.6" cy="85.8" r=".9" fill="white" />
      <path
        d="m343 88-1 6q2 2 5 0"
        fill="none"
        stroke="#b67c58"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="325" cy="95" rx="4.8" ry="2.5" fill="#d58e75" />
      <ellipse cx="355" cy="94" rx="3.7" ry="2.2" fill="#d58e75" />
      <path d="M331 100q9 3 18-2-3 13-12 10-4-2-6-8Z" fill="#754b3c" />
      <path d="m334 101 13-2q-4 5-11 5Z" fill="#ffedda" />
    </g>
  );
}
function Plant() {
  return (
    <g>
      <ellipse cx="68" cy="266" rx="39" ry="7" fill="#ad8e75" opacity=".35" />
      <path
        d="M66 225q-2-39-15-69m17 71q12-55 23-79m-24 65q-13-22-34-33m35 43 1-69"
        stroke="#496d53"
        strokeWidth="3.4"
        fill="none"
      />
      <path d="M56 181q-21-10-19-41 22 4 19 41Z" fill="#638e68" />
      <path d="M67 180q-16-19-6-46 18 15 6 46Z" fill="#7d9f71" />
      <path d="M78 178q-2-30 23-44 4 23-23 44Z" fill="#49785a" />
      <path d="M75 192q10-28 39-28-5 23-39 28Z" fill="#7a9d6c" />
      <path d="M54 202q-26-2-33-26 22-3 33 26Z" fill="#5c8761" />
      <path d="M67 212q6-24 28-22-4 15-28 22Z" fill="#4c7c5b" />
      <path d="m44 223 46 1-6 35q-17 10-34-1Z" fill="#bd7655" />
      <path d="m48 228 9 1 4 31-11-3Z" fill="#d48b64" />
      <path d="m42 219 50 1-1 10-48-1Z" fill="#d7926b" />
      <path d="m44 227 46 1" stroke="#a5634a" strokeWidth="2" />
    </g>
  );
}
export function SceneArt({
  settings,
  paused = false,
  denominator,
  className = "",
}: {
  settings: Settings;
  paused?: boolean;
  denominator?: number;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const d = denominator || SHUTTERS[settings.shutter];
  const b = brightness(settings, d);
  const noise = Math.max(0, Math.log2(ISOS[settings.iso] / 400)) * 0.034;
  return (
    <div
      className={`scene-art ${paused ? "scene-paused" : ""} ${className}`}
      data-brightness={b.toFixed(4)}
      data-motion-blur={motionBlur(d).toFixed(3)}
      data-background-blur={backgroundBlur(settings).toFixed(3)}
      data-noise={noise.toFixed(3)}
    >
      <svg
        viewBox="0 0 500 290"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="A smiling student waves beside a sunny window, a leafy plant and a rolling orange ball"
        style={{ filter: `brightness(${b})` }}
      >
        <defs>
          <clipPath id={`${id}window`}>
            <rect x="26" y="-5" width="246" height="174" rx="1" />
          </clipPath>
          <filter id={`${id}bg`} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation={backgroundBlur(settings)} />
          </filter>
          <filter id={`${id}ball`} x="-80%" y="-40%" width="260%" height="180%">
            <feGaussianBlur stdDeviation={`${motionBlur(d)} 0.16`} />
          </filter>
          <filter id={`${id}grain`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".88"
              numOctaves="2"
              stitchTiles="stitch"
            />
          </filter>
          <linearGradient id={`${id}wall`}>
            <stop stopColor="#e4d9bb" />
            <stop offset=".68" stopColor="#f3e8d0" />
            <stop offset="1" stopColor="#e9ddc5" />
          </linearGradient>
          <linearGradient id={`${id}sky`} x2="0" y2="1">
            <stop stopColor="#9bc9d9" />
            <stop offset="1" stopColor="#cfe3d8" />
          </linearGradient>
        </defs>
        <rect width="500" height="290" fill={`url(#${id}wall)`} />
        <path d="M0 202h500v88H0Z" fill="#d4aa86" />
        <path d="M0 201h500v7H0Z" fill="#b89f80" />
        <path
          d="m0 229 500-3m-500 36 500-10m-324-46-22 82m251-83 60 85m-379-58-63 55m263-57 10 26"
          fill="none"
          stroke="#c59878"
          strokeWidth="1.5"
        />
        <g filter={`url(#${id}bg)`}>
          <rect x="11" y="-12" width="277" height="194" rx="3" fill="#c4b497" />
          <rect x="17" y="-10" width="265" height="184" fill="#f8f0d8" />
          <g
            clipPath={`url(#${id}window)`}
            style={{ filter: `brightness(${0.64 + settings.light / 166.67})` }}
          >
            <rect
              x="24"
              y="-6"
              width="252"
              height="176"
              fill={`url(#${id}sky)`}
            />
            <path
              d="M2 51q2-12 17-12 7-20 27-12 11-8 18 5 15 0 17 11H2Zm163-24q3-10 16-9 7-16 21-9 14-7 21 9 14-2 19 10Z"
              fill="#e9f1e9"
            />
            <path
              d="M2 139q50-54 90-28 54-72 110-25 32-18 76 6v88H2Z"
              fill="#94b99e"
            />
            <path
              d="M0 149q49-29 88-8 62-36 118-13 39-28 83-12v64H0Z"
              fill="#8faa7a"
            />
            <path d="m40 118 31-23 34 24v33H43Z" fill="#f4e5c8" />
            <path d="m33 119 37-31 41 29-7 4-33-23-32 26Z" fill="#b78069" />
            <path d="M54 125h12v12H54Zm24-3h10v26H78Z" fill="#87a4a2" />
            <path d="m211 155 1-65 8 3 7 65Z" fill="#8e8063" />
            <path
              d="m215 120-22-23m26 6 20-24"
              fill="none"
              stroke="#8e8063"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M184 109q-23 0-20-20-13-15 2-30-1-20 23-22 13-21 34-10 24-3 30 17 23 4 19 24 12 16-6 29-6 16-26 12-20 14-36 0Z"
              fill="#86a77e"
            />
            <path
              d="M164 76q10 16 25 10 16 13 31 2 24 7 31-12 14-1 19-11 11 18-4 32-7 16-26 12-21 13-37 0-24 10-36-6-12-10-3-27Z"
              fill="#729771"
            />
            <path d="M28 153q50-17 86-2 78-23 171-4v33H25Z" fill="#a7bc86" />
          </g>
          <path d="M127-10h8v181h-8Z" fill="#f8f1dc" />
          <path d="M18 77h264v7H18Z" fill="#f8f1dc" />
          <path
            d="M135-5h2v168h-2ZM24 84h249v2H24Z"
            fill="#bcbca6"
            opacity=".8"
          />
          <path d="M9 169h280v10H9Z" fill="#fff5dc" />
          <path d="M10 180h278v5H10Z" fill="#bcaa8e" />
          <path d="m9 0 23 0q1 76-15 102l-1 65-22 1Z" fill="#a5b7ad" />
          <path
            d="M9 0q8 58 1 97m11-97q5 60-5 90"
            fill="none"
            stroke="#8caaa0"
            strokeWidth="3"
          />
          <path d="m0 96 18 2-1 6-19-2Z" fill="#c4b99b" />
          <g transform="translate(426 39) rotate(3)">
            <rect x="2" y="3" width="45" height="59" rx="1" fill="#c6b79c" />
            <rect width="45" height="59" rx="2" fill="#a98d6f" />
            <rect x="4" y="4" width="37" height="51" fill="#f6ecd5" />
            <circle cx="29" cy="20" r="7" fill="#e6bb70" />
            <path d="m8 45 13-18 7 11 7-8v18H8Z" fill="#9aae9a" />
          </g>
        </g>
        <g opacity={0.13 + settings.light / 240}>
          <path d="m23 184 103 0 94 44-106 16Z" fill="#fff4c3" />
          <path d="m138 184 123 0 106 30-125 13Z" fill="#fff4c3" />
          <path d="m122 249 108-17 88 44-111 14Z" fill="#fff0ba" />
          <path d="m251 232 122-14 107 36-142 18Z" fill="#fff0ba" />
        </g>
        <path d="m278 250 118-6 53 22-127 14-65-19Z" fill="#a4b9ad" />
        <path
          d="m280 255 114-8m-107 11 117-9m-107 13 119-11"
          fill="none"
          stroke="#c2cdbf"
          strokeWidth="2"
        />
        <RoomCharacter />
        <Plant />
        <g className="rolling-ball" data-animation-duration="3.2s">
          <ellipse
            cx="218"
            cy="253"
            rx="21"
            ry="5"
            fill="#a38368"
            opacity=".38"
          />
          <g filter={`url(#${id}ball)`}>
            <g className="ball-spin">
              <circle cx="215" cy="233" r="20" fill="#df8555" />
              <path d="M198 222q5-13 20-9-12 4-14 17Z" fill="#edaa76" />
              <path
                d="M200 244q22 9 32-15 6 19-13 24-11 2-19-9Z"
                fill="#c7724e"
              />
              <g fill="none" stroke="#9f624b" strokeWidth="1.8">
                <path d="m197 224 36 16m-26-25 13 37m-24-18q16 1 25-19m-8 36q-1-15 19-25" />
              </g>
            </g>
          </g>
        </g>
        {noise > 0 && (
          <g opacity={noise} style={{ mixBlendMode: "multiply" }}>
            <rect width="500" height="290" filter={`url(#${id}grain)`} />
            <path d="m306 181 55 1-5 62-46-3Z" filter={`url(#${id}grain)`} />
          </g>
        )}
      </svg>
    </div>
  );
}
export function ExposureMeter({
  settings,
  denominator,
}: {
  settings: Settings;
  denominator?: number;
}) {
  const ev = exposureEV(settings, denominator);
  const status = ev < -0.6 ? "Darker" : ev > 0.6 ? "Brighter" : "Balanced";
  return (
    <div className="exposure-meter">
      <div className="meter-top">
        <span>EXPOSURE METER</span>
        <b className={`exposure-badge ${status.toLowerCase()}`}>
          <i />
          {status}
        </b>
      </div>
      <div
        className="meter-scale"
        aria-label={`Exposure meter: ${ev.toFixed(1)} stops, ${status}`}
      >
        <span>−3</span>
        <div className="meter-track">
          <div className="meter-zero" />
          <div
            className="meter-pointer"
            style={{ left: `${((clamp(ev, -3, 3) + 3) / 6) * 100}%` }}
          />
        </div>
        <span>+3</span>
      </div>
    </div>
  );
}
export function PreviewPanel({
  settings,
  paused,
  onPause,
  expand,
  denominator,
  highlighted = false,
  clean = false,
}: {
  settings: Settings;
  paused: boolean;
  onPause: () => void;
  expand?: () => void;
  denominator?: number;
  highlighted?: boolean;
  clean?: boolean;
}) {
  return (
    <section
      className={`preview-panel ${highlighted ? "preview-highlight" : ""}`}
      aria-label="Live scene preview"
    >
      {!clean && (
        <div className="panel-header preview-header">
          <div className="panel-eyebrow">
            <span className="status-dot" /> LIVE PREVIEW
          </div>
          {expand && (
            <button
              className="panel-icon"
              title="Expand preview in Slide Mode"
              aria-label="Expand live preview"
              onClick={expand}
            >
              <Maximize2 size={15} />
            </button>
          )}
        </div>
      )}
      <div className="scene-window">
        <SceneArt
          settings={settings}
          paused={paused}
          denominator={denominator}
        />
        {!clean && (
          <>
            <div className="viewfinder-corners">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="scene-capture">
              <Scan size={12} />
              {settings.fps} FPS
            </div>
            <button
              className="scene-pause"
              onClick={onPause}
              title={paused ? "Play scene animation" : "Pause scene animation"}
              aria-label={
                paused ? "Play scene animation" : "Pause scene animation"
              }
            >
              {paused ? (
                <Play size={12} fill="currentColor" />
              ) : (
                <Pause size={12} fill="currentColor" />
              )}
            </button>
          </>
        )}
      </div>
      {!clean && (
        <ExposureMeter settings={settings} denominator={denominator} />
      )}
    </section>
  );
}
export function SettingsStrip({ settings }: { settings: Settings }) {
  return (
    <div className="settings-strip">
      {(["aperture", "shutter", "iso", "light"] as const).map((k, i) => (
        <div
          key={k}
          style={
            {
              "--strip-color": ["#8c77bf", "#5b84b1", "#a68035", "#418b73"][i],
            } as CSSProperties
          }
        >
          <span>{["Aperture", "Shutter", "ISO", "Room light"][i]}</span>
          <b>
            {k === "aperture"
              ? `f/${[1.4, 2, 2.8, 4, 5.6, 8, 11, 16][settings.aperture]}`
              : k === "shutter"
                ? `1/${SHUTTERS[settings.shutter]} s`
                : k === "iso"
                  ? ISOS[settings.iso]
                  : `${settings.light}%`}
          </b>
        </div>
      ))}
    </div>
  );
}
