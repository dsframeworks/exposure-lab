import { useEffect, useId, useRef, useState } from "react";
import {
  Aperture,
  AudioLines,
  Layers2,
  ScanLine,
  Sun,
  Timer,
} from "lucide-react";
import {
  APERTURES,
  SHUTTERS,
  ISOS,
  incomingLight,
  clamp,
  motionBlur,
  type Settings,
  type ModuleId,
  type StopDirection,
} from "../lib/lab";

function useTween(target: number) {
  const [v, setV] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    const start = current.current;
    if (start === target) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frame = 0;
    const till = performance.now();
    const tick = (time: number) => {
      const p = reduced ? 1 : Math.min(1, (time - till) / 420);
      current.current = start + (target - start) * (1 - (1 - p) ** 3);
      setV(current.current);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return v;
}
function Screw({ x, y, r = 3 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r}
        fill="#171e2b"
        stroke="#66717e"
        strokeWidth="1"
      />
      <path
        d={`m${x - r * 0.5} ${y + r * 0.5} ${r} ${-r}`}
        stroke="#677381"
        strokeWidth="1"
      />
    </g>
  );
}
function CameraCutaway({ s }: { s: Settings }) {
  const id = useId().replace(/:/g, "");
  const gap = useTween(7 + 27 * (1.4 / APERTURES[s.aperture]) ** 0.65);
  const flux = incomingLight(s);
  const outerFlux = s.light / 100;
  const innerFlux = clamp(Math.sqrt(flux) * 0.65, 0, 1);
  return (
    <svg
      className="diagram-svg cutaway-svg"
      viewBox="0 0 650 278"
      role="img"
      aria-label="Camera cutaway with incoming light, moving aperture blades, shutter and sensor"
    >
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="0.8" y2="1">
          <stop stopColor="#657186" />
          <stop offset=".45" stopColor="#495568" />
          <stop offset="1" stopColor="#374253" />
        </linearGradient>
        <linearGradient id={`${id}metal`}>
          <stop stopColor="#707b8b" />
          <stop offset=".32" stopColor="#515e71" />
          <stop offset=".66" stopColor="#657184" />
          <stop offset="1" stopColor="#3d4859" />
        </linearGradient>
        <linearGradient id={`${id}glass`}>
          <stop stopColor="#90c0cb" />
          <stop offset=".42" stopColor="#ccd7ba" />
          <stop offset=".7" stopColor="#7dabb4" />
          <stop offset="1" stopColor="#5f919c" />
        </linearGradient>
        <linearGradient id={`${id}beam`}>
          <stop stopColor="#efc768" stopOpacity=".02" />
          <stop offset=".5" stopColor="#eacf7b" stopOpacity=".16" />
          <stop offset="1" stopColor="#f8dc91" stopOpacity=".38" />
        </linearGradient>
        <pattern
          id={`${id}grip`}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r=".84" fill="#8792a0" opacity=".55" />
        </pattern>
        <pattern
          id={`${id}sensor`}
          width="4"
          height="5"
          patternUnits="userSpaceOnUse"
        >
          <rect width="4" height="5" fill="#b9c89b" />
          <rect width="1" height="4" fill="#788d6e" />
          <path d="M0 0h4" stroke="#e9d591" />
        </pattern>
      </defs>
      <ellipse cx="353" cy="230" rx="211" ry="9" fill="#101420" opacity=".4" />
      <g className="camera-body">
        <path
          d="M299 77h53l16-25q4-6 13-6h57q7 0 10 8l9 17h48q17 0 18 16l9 125q1 12-13 14H300q-11 0-11-12V90q0-12 10-13Z"
          fill={`url(#${id}body)`}
          stroke="#151c29"
          strokeWidth="4"
        />
        <path
          d="M300 79h53l18-25q3-4 10-4h55q6 0 8 7l8 18h52"
          fill="none"
          stroke="#8893a1"
          strokeWidth="2"
          opacity=".7"
        />
        <path
          d="m374 57 8-3h30l-6 15h-42Z"
          fill="#2d384a"
          stroke="#707c8d"
          strokeWidth="1.5"
        />
        <path d="M457 70v-7h34q5 0 6 7Z" fill="#202737" />
        <rect
          x="463"
          y="55"
          width="28"
          height="12"
          rx="4"
          fill="#697485"
          stroke="#1c2432"
          strokeWidth="2"
        />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`m${466 + i * 4} 57 0 6`}
            stroke="#3a4658"
            strokeWidth="1.7"
          />
        ))}
        <path
          d="M311 79v-7q0-4 5-4h16q4 0 4 4v7Z"
          fill="#808b99"
          stroke="#19212f"
          strokeWidth="2"
        />
        <path d="M495 87q19-4 21 13l9 105q1 10-8 12h-19Z" fill="#344051" />
        <path d="M501 93q9-2 10 10l8 103-14 3Z" fill={`url(#${id}grip)`} />
        <path
          d="M303 97h39l13-14h105q11 0 12 11l4 107q0 8-9 8H302Z"
          fill="#252d3c"
          stroke="#788294"
          strokeWidth="2"
        />
        <path d="M313 104h38l12-13h96l4 110H312Z" fill="#1b2230" />
        <path d="M478 103h9v80h-8Z" fill="#1a2231" />
        <path d="m480 107 4 0m-4 5h4m-4 5h4" stroke="#5f6b79" />
        <path d="M347 204h121" stroke="#3d4a5a" strokeWidth="4" />
        <Screw x={306} y={88} />
        <Screw x={515} y={216} />
        <Screw x={308} y={217} />
        <Screw x={483} y={87} />
      </g>
      <g className="lens-body">
        <rect
          x="270"
          y="91"
          width="40"
          height="118"
          rx="6"
          fill="#576174"
          stroke="#151c29"
          strokeWidth="3"
        />
        <rect
          x="185"
          y="98"
          width="99"
          height="104"
          rx="9"
          fill={`url(#${id}metal)`}
          stroke="#151c29"
          strokeWidth="3"
        />
        <rect
          x="150"
          y="104"
          width="73"
          height="92"
          rx="7"
          fill="#647084"
          stroke="#151c29"
          strokeWidth="3"
        />
        <rect
          x="143"
          y="108"
          width="17"
          height="84"
          rx="6"
          fill="#5b687a"
          stroke="#202938"
          strokeWidth="2.5"
        />
        <path
          d="M153 117h150v66H153Z"
          fill="#262f3f"
          stroke="#161e2c"
          strokeWidth="2"
        />
        <path d="M160 119h131v6H160Zm0 57h131v6H160Z" fill="#414d60" />
        {[165, 172, 179, 186, 193, 200, 207, 214].map((x) => (
          <g key={x}>
            <path
              d={`M${x} 102v12m0 73v12`}
              stroke="#323d50"
              strokeWidth="3.8"
            />
            <path
              d={`M${x + 2} 102v11m0 75v10`}
              stroke="#8a94a1"
              strokeWidth="1.1"
            />
          </g>
        ))}
        {[231, 240, 249, 258].map((x) => (
          <g key={x}>
            <path d={`M${x} 99v16m0 71v15`} stroke="#394457" strokeWidth="5" />
            <path
              d={`M${x + 2} 100v14m0 73v12`}
              stroke="#84909e"
              strokeWidth="1.3"
            />
          </g>
        ))}
        <path d="M285 93h7v23h-7Zm0 92h7v22h-7Z" fill="#a9a0c2" />
        <path
          d="M154 115q-17 34 0 71 12-34 0-71Z"
          fill={`url(#${id}glass)`}
          stroke="#8dabb3"
          strokeWidth="1.5"
        />
        <path d="M204 118q18 32 0 65 6-36 0-65Z" fill="#85a8ad" opacity=".9" />
        <path
          d="M296 117q-10 33 0 67 12-35 0-67Z"
          fill="#8daeb7"
          opacity=".8"
        />
      </g>
      <g
        data-incoming-light={flux.toFixed(4)}
        data-room-light={s.light}
        className="incoming-rays"
      >
        <path
          d="m0 112 154 3v73L0 186Z"
          fill={`url(#${id}beam)`}
          opacity={outerFlux}
        />
        <path
          d={`M155 117 261 ${150 - gap} 454 123v57L261 ${150 + gap} 155 184Z`}
          fill="#f3ce78"
          opacity={innerFlux * 0.26}
        />
        {[-1, -0.5, 0, 0.5, 1].map((n, i) => (
          <g key={n} fill="none">
            <path
              d={`M${12 + (i % 2) * 13} ${150 + n * 30}H155`}
              stroke="#e5c478"
              strokeWidth={n === 0 ? 2 : 1.5}
              opacity={s.light === 0 ? 0 : 0.18 + outerFlux * 0.8}
            />
            <path
              d={`M155 ${150 + n * 30} 261 ${150 + n * gap * 0.9} 454 ${150 + n * 23}`}
              stroke="#f7db8a"
              strokeWidth={n === 0 ? 1.8 : 1.3}
              opacity={innerFlux}
            />
            <path
              className="ray-travel"
              d={`M16 ${150 + n * 30}H151`}
              stroke="#ffe3a0"
              strokeWidth="2.2"
              strokeDasharray="9 94"
              opacity={outerFlux * 0.85}
              style={{ animationDelay: `${-i * 0.43}s` }}
            />
          </g>
        ))}
      </g>
      <g className="cross-section-blades" data-opening={gap.toFixed(2)}>
        <path
          d={`M249 117h18v${33 - gap}l-9 2Z`}
          fill="#a092c6"
          stroke="#c9b9e5"
          strokeWidth="1.5"
        />
        <path
          d={`M250 184h17v${-34 + gap}l-9-2Z`}
          fill="#8e80b1"
          stroke="#bcabd9"
          strokeWidth="1.5"
        />
        <circle cx="258" cy="121" r="3" fill="#6e6387" />
        <circle cx="258" cy="179" r="3" fill="#6e6387" />
      </g>
      <g className="shutter-slat">
        <path
          d="M401 96h11v30l-5 10-6-11Z"
          fill="#83a7c8"
          stroke="#a7bfd4"
          strokeWidth="1.2"
        />
        <path
          d="M401 197h11v-27l-5-9-6 10Z"
          fill="#6e93b4"
          stroke="#94b2cb"
          strokeWidth="1.2"
        />
        <path d="M406 99v25m0 48v23" stroke="#4b6e94" strokeWidth="2" />
      </g>
      <g>
        <rect x="460" y="110" width="8" height="82" rx="2" fill="#568278" />
        <rect
          x="451"
          y="115"
          width="9"
          height="70"
          rx="1.5"
          fill={`url(#${id}sensor)`}
          stroke="#e0c990"
          strokeWidth="1.3"
        />
        <rect
          x="447"
          y="119"
          width="4"
          height="62"
          rx="1"
          fill="#f6c76e"
          opacity={clamp(0.2 + innerFlux * 0.8, 0.2, 1)}
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M468 ${119 + i * 15}h6`}
            stroke="#819e8d"
            strokeWidth="2"
          />
        ))}
      </g>
      <g
        className="diagram-annotation"
        fontSize="13"
        fontFamily="'DM Sans Variable', sans-serif"
        fontWeight="500"
      >
        <g fill="none" strokeWidth="1.2">
          <path d="M258 110V53l-14-13h-32" stroke="#a89aba" />
          <path d="M406 91V41l15-16h24" stroke="#8ba4be" />
          <path d="M466 146h63l22-21h25" stroke="#9bad99" />
          <path d="M95 180v24l-16 14H48" stroke="#bba675" />
        </g>
        <circle cx="258" cy="110" r="3" fill="#c0a6e4" />
        <circle cx="406" cy="91" r="3" fill="#9abedc" />
        <circle cx="466" cy="146" r="3" fill="#b9d49f" />
        <text x="156" y="43" fill="#d6c6ef">
          Aperture
        </text>
        <text x="447" y="29" fill="#bad3e9">
          Shutter
        </text>
        <text x="553" y="119" fill="#c4d9b4">
          Sensor
        </text>
        <text x="24" y="237" fill="#e5ce91">
          Scene light
        </text>
        <g
          transform="translate(25 211)"
          stroke="#e7c67d"
          fill="none"
          strokeWidth="1.5"
        >
          <circle cx="4" cy="6" r="4" />
          <path d="M4-2v2m0 12v2m-8-8h2m12 0h2m-14-6 2 2m8 8 2 2m0-12-2 2m-8 8-2 2" />
        </g>
      </g>
    </svg>
  );
}
function ApertureArt({ s }: { s: Settings }) {
  const openness = useTween((1.4 / APERTURES[s.aperture]) ** 0.71);
  const hole = 8 + 47 * openness;
  const cx = 321,
    cy = 140,
    R = 87,
    n = 8;
  const point = (radius: number, a: number) =>
    `${(cx + Math.cos(a) * radius).toFixed(2)} ${(cy + Math.sin(a) * radius).toFixed(2)}`;
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className="diagram-svg"
      viewBox="0 0 650 278"
      role="img"
      aria-label={`Eight moving iris blades form the opening at f/${APERTURES[s.aperture]}`}
    >
      <defs>
        <radialGradient id={`${id}opening`}>
          <stop stopColor="#fff4c0" />
          <stop offset=".65" stopColor="#ebcb84" />
          <stop offset="1" stopColor="#9c9472" />
        </radialGradient>
      </defs>
      <ellipse cx="321" cy="261" rx="110" ry="7" fill="#121723" opacity=".4" />
      <circle
        cx={cx}
        cy={cy}
        r="118"
        fill="#232b39"
        stroke="#111824"
        strokeWidth="4"
      />
      <circle
        cx={cx}
        cy={cy}
        r="112"
        fill="#465164"
        stroke="#73808e"
        strokeWidth="2"
      />
      {Array.from({ length: 60 }, (_, i) => (
        <path
          key={i}
          d="M321 29v7"
          stroke={i % 5 === 0 ? "#adb6c2" : "#283140"}
          strokeWidth={i % 5 === 0 ? 2.7 : 2}
          transform={`rotate(${i * 6} ${cx} ${cy})`}
        />
      ))}
      <circle
        cx={cx}
        cy={cy}
        r="98"
        fill="#2c3546"
        stroke="#1b2331"
        strokeWidth="3"
      />
      <circle cx={cx} cy={cy} r="90" fill={`url(#${id}opening)`} />
      {Array.from({ length: n }, (_, i) => {
        const a = (i * 2 * Math.PI) / n - Math.PI / 2,
          step = (2 * Math.PI) / n;
        const inner = a - 0.2 + openness * 0.65,
          outer = a + 1.02 + openness * 0.2;
        const path = `M${point(hole, inner)} L${point(hole, inner + step)} Q${point(R * 0.78, outer + step - 0.12)} ${point(R, outer + step)} A${R} ${R} 0 0 0 ${point(R, outer)} Q${point(R * 0.78, outer - 0.12)} ${point(hole, inner)}Z`;
        return (
          <g key={i} className="individual-blade" data-blade={i}>
            <path
              d={path}
              fill={
                [
                  "#738096",
                  "#66748b",
                  "#5a687e",
                  "#738198",
                  "#5d6b80",
                  "#7a879b",
                  "#606e83",
                  "#7b889e",
                ][i]
              }
              stroke="#333e50"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d={`M${point(hole + 2, inner + 0.02)} ${point(hole + 2, inner + step - 0.02)}`}
              fill="none"
              stroke="#9ca9b7"
              strokeWidth="1"
            />
          </g>
        );
      })}
      {[45, 135, 225, 315].map((a) => (
        <Screw
          key={a}
          x={cx + Math.cos((a * Math.PI) / 180) * 95}
          y={cy + Math.sin((a * Math.PI) / 180) * 95}
          r={3.4}
        />
      ))}
      <g className="diagram-annotation" fontSize="13" fill="#c8c5d7">
        <path
          d={`M${cx - hole * 0.4} ${cy}H214l-28-32h-38`}
          stroke="#bca9d8"
          fill="none"
        />
        <circle cx={cx - hole * 0.4} cy={cy} r="3" fill="#c5abd9" />
        <text x="74" y="101">
          Lens opening
        </text>
        <path d="M373 103h58l27-26h34" stroke="#a8b2c6" fill="none" />
        <circle cx="373" cy="103" r="3" fill="#c5d1e0" />
        <text x="456" y="68">
          Moving blades
        </text>
        <text x="457" y="201" fontSize="26" fontWeight="600" fill="#d9c8f5">
          f/{APERTURES[s.aperture]}
        </text>
        <text x="458" y="222" fontSize="11" fill="#a9adbb">
          APERTURE
        </text>
      </g>
    </svg>
  );
}
function ShutterArt({ s, paused }: { s: Settings; paused: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const fraction = s.fps / SHUTTERS[s.shutter];
  const ramp = Math.min(3, (fraction * 100) / 3, ((1 - fraction) * 100) / 3);
  const curtainFrames =
    fraction >= 1
      ? "0%,100%{transform:translateY(-108px)}"
      : `0%,100%{transform:translateY(0)}${ramp}%,${fraction * 100}%{transform:translateY(-108px)}${fraction * 100 + ramp}%{transform:translateY(0)}`;
  return (
    <svg
      className={`diagram-svg ${paused ? "scene-paused" : ""}`}
      viewBox="0 0 650 278"
      role="img"
      aria-label="Slowed-down shutter exposure with a sensor and a constantly moving ball"
    >
      <defs>
        <pattern
          id={`${id}cells`}
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <rect width="12" height="12" fill="#789c90" />
          <rect x="1" y="1" width="4.6" height="4.6" rx=".7" fill="#b1c6a1" />
          <rect x="7" y="1" width="4" height="5" fill="#d1ba8d" />
          <rect x="1" y="7" width="4.6" height="4" fill="#97a8c3" />
        </pattern>
        <clipPath id={`${id}frame`}>
          <rect x="146" y="72" width="117" height="104" rx="3" />
        </clipPath>
        <filter id={`${id}blur`} x="-70%" width="240%">
          <feGaussianBlur
            stdDeviation={`${motionBlur(SHUTTERS[s.shutter])} .15`}
          />
        </filter>
      </defs>
      <g>
        <rect
          x="127"
          y="50"
          width="156"
          height="145"
          rx="15"
          fill="#657387"
          stroke="#15202b"
          strokeWidth="3"
        />
        <rect x="138" y="63" width="134" height="122" rx="8" fill="#2a3748" />
        <rect
          x="146"
          y="72"
          width="117"
          height="104"
          fill={`url(#${id}cells)`}
        />
        <g clipPath={`url(#${id}frame)`}>
          <g
            className="shutter-curtain"
            style={{
              animation: `${id}curtain 3.2s linear infinite`,
              animationPlayState: paused ? "paused" : undefined,
            }}
          >
            <rect x="145" y="71" width="120" height="108" fill="#344153" />
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                d={`m144 ${75 + i * 14} 123 9`}
                stroke="#59677a"
                strokeWidth="2"
              />
            ))}
          </g>
        </g>
        <style>{`@keyframes ${id}curtain{${curtainFrames}}`}</style>
        <Screw x={136} y={60} />
        <Screw x={275} y={186} />
      </g>
      <path
        d="M337 159h187"
        stroke="#667083"
        strokeWidth="1.6"
        strokeDasharray="5 8"
      />
      <g className="demo-moving-ball" filter={`url(#${id}blur)`}>
        <circle cx="428" cy="127" r="30" fill="#e69a69" />
        <path d="M405 111q19-15 37-5-13-17-32-4Z" fill="#f1b789" />
        <path
          d="m401 115 54 22m-37-39 17 58m-37-31q23 7 36-26m-11 55q2-25 33-34"
          fill="none"
          stroke="#ab6a50"
          strokeWidth="2.6"
        />
      </g>
      <g
        className="diagram-annotation"
        fill="#cad1dd"
        textAnchor="middle"
        fontSize="14"
      >
        <text x="205" y="219">
          Sensor & shutter
        </text>
        <text x="428" y="187">
          Moving subject
        </text>
        <text x="428" y="207" fontSize="11" fill="#99a5b5">
          Same ball speed
        </text>
        <text x="325" y="257" fontSize="11" fill="#9ca7b7">
          ONE FRAME · SLOWED DOWN FOR LEARNING
        </text>
      </g>
    </svg>
  );
}
function IsoArt({ s }: { s: Settings }) {
  const level = useTween(s.iso);
  return (
    <svg
      className="diagram-svg"
      viewBox="0 0 650 278"
      role="img"
      aria-label="Constant incoming light reaches the sensor before ISO processing changes output brightness"
    >
      <g
        data-incoming-light={incomingLight(s).toFixed(4)}
        opacity={clamp(Math.sqrt(incomingLight(s)) * 0.76, 0, 1)}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <path
              d={`M25 ${95 + i * 13}h86`}
              stroke="#e7c97b"
              strokeWidth="2"
            />
            <path
              className="ray-travel"
              d={`M24 ${95 + i * 13}h84`}
              stroke="#ffedb0"
              strokeWidth="3"
              strokeDasharray="6 72"
            />
          </g>
        ))}
      </g>
      <rect
        x="114"
        y="69"
        width="48"
        height="111"
        rx="6"
        fill="#627f73"
        stroke="#96ac92"
        strokeWidth="2"
      />
      <rect x="122" y="78" width="30" height="91" rx="2" fill="#b9bd8d" />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M123 ${84 + i * 11}h28`}
          stroke="#8b9d7a"
          strokeWidth="3"
        />
      ))}
      <path
        d="M164 123h76l-8-6m8 6-8 6"
        fill="none"
        stroke="#94a6b9"
        strokeWidth="2"
      />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} stroke="#8c9aac" strokeWidth="4">
          <path d={`M${276 + i * 15} 78v-13m0 108v13`} />
          <path d={`M261 ${90 + i * 13}h-13m119 0h13`} />
        </g>
      ))}
      <rect
        x="262"
        y="76"
        width="104"
        height="100"
        rx="12"
        fill="#5d576f"
        stroke="#a494bd"
        strokeWidth="2.5"
      />
      <rect x="273" y="87" width="82" height="78" rx="7" fill="#39374a" />
      <g className="diagram-annotation" textAnchor="middle">
        <text x="314" y="113" fill="#b8a4d4" fontSize="12" letterSpacing="3">
          ISO
        </text>
        <text x="314" y="144" fill="#e4d5f5" fontSize="26" fontWeight="600">
          {ISOS[s.iso]}
        </text>
      </g>
      <path
        d="M383 124h49l-7-6m7 6-7 6"
        fill="none"
        stroke="#b9a7cb"
        strokeWidth="2"
      />
      {Array.from({ length: 6 }, (_, i) => {
        const h = (i + 1) * (6 + level * 1.6);
        return (
          <rect
            key={i}
            x={452 + i * 18}
            y={166 - h}
            width="12"
            height={h}
            rx="3"
            fill={i < 3 ? "#af9ace" : "#d1b6e3"}
          />
        );
      })}
      <g
        className="diagram-annotation"
        fill="#cbd2dc"
        fontSize="14"
        textAnchor="middle"
      >
        <text x="125" y="212">
          Light captured
        </text>
        <text x="314" y="212">
          Signal processing
        </text>
        <text x="501" y="212">
          Image brightness
        </text>
        <text x="325" y="253" fill="#9fa6b5" fontSize="11">
          LIGHT FIRST. SIGNAL PROCESSING AFTER.
        </text>
      </g>
    </svg>
  );
}
function LightArt({ s }: { s: Settings }) {
  const level = useTween(s.light / 100);
  return (
    <svg
      className="diagram-svg"
      viewBox="0 0 650 278"
      role="img"
      aria-label={`A room lamp at ${s.light} percent sends light toward the sensor`}
    >
      <path d="M167 0v43" stroke="#8995a3" strokeWidth="4" />
      <rect x="155" y="41" width="24" height="21" rx="5" fill="#a5adb5" />
      <path
        d="M153 53q13-9 29 0l47 54q-62 14-125 0Z"
        fill="#7794a0"
        stroke="#344650"
        strokeWidth="3"
      />
      <path d="M108 107q55-11 116 0-58 16-116 0Z" fill="#d4bd8b" />
      <circle
        cx="166"
        cy="106"
        r="13"
        fill="#ffe19d"
        opacity={0.2 + level * 0.8}
      />
      <g opacity={level} data-incoming-light={incomingLight(s).toFixed(4)}>
        <path d="m113 113 109 0 266 110H51Z" fill="#e9ca7b" opacity=".10" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`m${132 + i * 16} 118 ${145 + i * 29} ${67 + i * 2}`}
            stroke="#ecd390"
            strokeWidth="1.7"
            opacity={0.45 + i * 0.09}
          />
        ))}
      </g>
      <path
        d="m410 173 89-16 9 61-91 14Z"
        fill="#52665b"
        stroke="#8d9b88"
        strokeWidth="2"
      />
      <path
        d="m420 180 70-12 6 40-71 14Z"
        fill={level > 0.45 ? "#c2c18d" : "#829680"}
      />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`m${425 + i * 12} ${181 - i * 2} 4 37`}
          stroke="#889d7b"
          strokeWidth="2"
        />
      ))}
      <g className="diagram-annotation" fontSize="13" fill="#d4d8db">
        <text x="118" y="251">
          Room light
        </text>
        <text x="432" y="251">
          Sensor
        </text>
        <text x="376" y="74" fontSize="30" fill="#d4e6c4" fontWeight="600">
          {s.light}%
        </text>
        <text x="378" y="97" fill="#aab4b6" fontSize="11">
          SCENE LIGHT
        </text>
      </g>
    </svg>
  );
}
function StopsArt({
  direction,
  step,
}: {
  direction: StopDirection;
  step: number;
}) {
  const up = direction === "up";
  const outputUnits = up ? 1 + step : 2 - step;
  const animatedUnits = useTween(outputUnits);
  const units = (x: number, count: number, active: boolean) => (
    <g opacity={active ? 1 : 0.46}>
      {[0, 1].map((i) => (
        <g
          key={i}
          opacity={i === 0 ? 1 : count - 1}
          transform={`translate(${x + (i - 0.5) * 46 * (count - 1)} 121)`}
        >
          <circle r="26" fill="#e3bd65" opacity=".13" />
          <circle r="17" fill="#ebc875" />
          <circle cx="-4" cy="-5" r="7" fill="#f6db9c" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path
              key={a}
              d="M0-22v-5"
              stroke="#d7ba76"
              strokeWidth="2"
              transform={`rotate(${a})`}
            />
          ))}
        </g>
      ))}
    </g>
  );
  return (
    <svg
      className="diagram-svg"
      viewBox="0 0 650 278"
      role="img"
      aria-label={up ? "+1 stop = double light" : "−1 stop = half light"}
    >
      <rect
        x="87"
        y="59"
        width="171"
        height="136"
        rx="14"
        fill="#2d3543"
        stroke={step === 0 ? "#ccb477" : "#48505d"}
        strokeWidth="1.5"
      />
      <rect
        x="390"
        y="59"
        width="171"
        height="136"
        rx="14"
        fill="#2d3543"
        stroke={step === 1 ? "#ccb477" : "#48505d"}
        strokeWidth="1.5"
      />
      {units(173, up ? 1 : 2, step === 0)}
      {units(475, animatedUnits, step === 1)}
      <path
        d="M288 121h70l-12-11m12 11-12 11"
        fill="none"
        stroke="#a2a6b6"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g
        className="diagram-annotation"
        fontSize="14"
        fill="#dedccf"
        textAnchor="middle"
      >
        <text x="173" y="175">
          {up ? "1 light unit" : "2 light units"}
        </text>
        <text x="475" y="175">
          {outputUnits === 2 ? "2 light units" : "1 light unit"}
        </text>
        <text x="324" y="98" fontSize="12" fill="#ddcb99">
          {up ? "+1 STOP" : "−1 STOP"}
        </text>
        <text x="324" y="239" fontSize="20" fontWeight="550">
          {up ? "+1 stop = double light" : "−1 stop = half light"}
        </text>
      </g>
    </svg>
  );
}
export default function IllustrationPanel({
  module,
  settings: s,
  challenge = 0,
  direction = "up",
  stopStep = 1,
  paused = false,
  clean = false,
}: {
  module: ModuleId;
  settings: Settings;
  challenge?: number;
  direction?: StopDirection;
  stopStep?: number;
  paused?: boolean;
  clean?: boolean;
}) {
  const kind =
    module === "challenges"
      ? ["overview", "shutter", "aperture"][challenge]
      : module;
  const title =
    kind === "aperture"
      ? "Aperture assembly"
      : kind === "shutter"
        ? "Shutter timing"
        : kind === "iso"
          ? "Signal processing"
          : kind === "light"
            ? "Room lighting"
            : kind === "stops"
              ? "Light units"
              : "Camera cutaway";
  const tag =
    kind === "aperture"
      ? "Front view"
      : kind === "shutter"
        ? `${s.fps} fps capture example`
        : kind === "iso"
          ? "Signal view"
          : kind === "light"
            ? "Scene view"
            : kind === "stops"
              ? "25 fps capture example"
              : "Side view";
  return (
    <section
      className={`diagram-panel ${paused ? "scene-paused" : ""}`}
      aria-label={title}
    >
      {!clean && (
        <div className="panel-header diagram-header">
          <div className="panel-eyebrow">
            <span className="diagram-dot" />
            {title.toUpperCase()}
          </div>
          <span className="view-badge">
            <Layers2 size={12} />
            {tag}
          </span>
        </div>
      )}
      <div className="diagram-art">
        {kind === "aperture" ? (
          <ApertureArt s={s} />
        ) : kind === "shutter" ? (
          <ShutterArt s={s} paused={paused} />
        ) : kind === "iso" ? (
          <IsoArt s={s} />
        ) : kind === "light" ? (
          <LightArt s={s} />
        ) : kind === "stops" ? (
          <StopsArt direction={direction} step={stopStep} />
        ) : (
          <CameraCutaway s={s} />
        )}
      </div>
      {!clean && (
        <div className="diagram-foot">
          {kind === "overview" || kind === "compare" ? (
            <>
              <div className="diagram-stat">
                <Timer size={14} />
                <span>Exposure time</span>
                <div className="time-mini">
                  <i
                    style={{
                      width: `${Math.max(9, (s.fps / SHUTTERS[s.shutter]) * 100)}%`,
                    }}
                  />
                </div>
                <b>1/{SHUTTERS[s.shutter]} s</b>
              </div>
              <div className="diagram-stat iso-stat">
                <AudioLines size={14} />
                <span>ISO signal</span>
                <div className="signal-mini">
                  {Array.from({ length: 7 }, (_, i) => (
                    <i
                      key={i}
                      style={{
                        height: `${5 + i * 1.5}px`,
                        background: i <= s.iso ? "#c7b17b" : "#53535a",
                      }}
                    />
                  ))}
                </div>
              </div>
            </>
          ) : kind === "aperture" ? (
            <>
              <div className="diagram-stat">
                <Aperture size={15} />
                <span>Lens opening</span>
                <b>f/{APERTURES[s.aperture]}</b>
              </div>
              <span className="foot-detail">8 moving blades</span>
            </>
          ) : kind === "shutter" ? (
            <>
              <div className="diagram-stat">
                <Timer size={14} />
                <span>Exposure time</span>
                <b>1/{SHUTTERS[s.shutter]} s</b>
              </div>
              <div className="frame-time-bar">
                <i
                  style={{ width: `${(s.fps / SHUTTERS[s.shutter]) * 100}%` }}
                />
              </div>
            </>
          ) : kind === "iso" ? (
            <>
              <div className="diagram-stat">
                <ScanLine size={15} />
                <span>Sensor → ISO → image</span>
              </div>
              <span className="foot-detail">ISO {ISOS[s.iso]}</span>
            </>
          ) : kind === "light" ? (
            <>
              <div className="diagram-stat">
                <Sun size={15} />
                <span>Actual scene light</span>
              </div>
              <span className="foot-detail">{s.light}% power</span>
            </>
          ) : (
            <>
              <div className="diagram-stat">
                <Timer size={15} />
                <span>
                  {direction === "up" ? "1/100 s → 1/50 s" : "1/50 s → 1/100 s"}
                </span>
              </div>
              <span className="foot-detail">Same scene & aperture</span>
            </>
          )}
        </div>
      )}
    </section>
  );
}
