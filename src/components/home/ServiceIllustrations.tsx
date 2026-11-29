/* Line illustrations: `svc-draw` strokes are drawn in on scroll, `svc-pop` shapes pop in. */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  pathLength: 1,
} as const;

/** Web: lines of code on the left turn into a finished interface card on the right. */
export function WebIllustration() {
  return (
    <svg viewBox="0 0 200 130" className="h-full w-full">
      <g className="text-slate-300">
        <path
          className="svc-draw"
          d="M22 34H60M30 46H74M30 58H54M38 70H78M30 82H64M22 94H48"
          {...stroke}
        />
        <rect className="svc-draw" x="118" y="22" width="62" height="86" rx="7" {...stroke} />
        <path className="svc-draw" d="M146 37H170M146 45H162" {...stroke} />
        <rect className="svc-draw" x="128" y="56" width="42" height="22" rx="3" {...stroke} />
      </g>
      <g className="text-proxio-accent">
        <rect className="svc-pop" x="58" y="56" width="2" height="5" rx="1" fill="currentColor" />
        <path className="svc-draw" d="M88 65H108M102 59L108 65L102 71" {...stroke} />
        <circle className="svc-pop" cx="134" cy="41" r="6" fill="currentColor" />
        <rect
          className="svc-pop svc-bar"
          x="128"
          y="86"
          width="30"
          height="10"
          rx="3"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}

/** Mobile: a tilted phone with notifications springing out of the screen. */
export function MobileIllustration() {
  return (
    <svg viewBox="0 0 200 130" className="h-full w-full">
      <g className="text-slate-300" transform="rotate(-10 84 65)">
        <rect className="svc-draw" x="60" y="10" width="48" height="110" rx="10" {...stroke} />
        <path className="svc-draw" d="M78 18H90" {...stroke} />
        <path className="svc-draw" d="M78 36H98M78 52H94M78 68H98" {...stroke} />
        {[36, 52, 68].map((cy) => (
          <circle key={cy} className="svc-draw" cx="70" cy={cy} r="3" {...stroke} />
        ))}
      </g>
      <g className="text-proxio-accent">
        <circle
          className="svc-ring"
          cx="88"
          cy="96"
          r="7"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.5"
        />
        <circle className="svc-pop" cx="88" cy="96" r="3" fill="currentColor" />
        <rect
          className="svc-pop svc-wave"
          x="120"
          y="26"
          width="58"
          height="18"
          rx="9"
          fill="currentColor"
        />
        <rect
          className="svc-draw svc-wave svc-wave-2"
          x="130"
          y="54"
          width="48"
          height="18"
          rx="9"
          {...stroke}
        />
        <rect
          className="svc-pop"
          x="120"
          y="82"
          width="36"
          height="18"
          rx="9"
          fill="currentColor"
          fillOpacity="0.3"
        />
      </g>
    </svg>
  );
}

/* Milestones on the route, start to finish */
const milestones = [
  [64, 84],
  [104, 62],
  [144, 40],
] as const;

/** Consulting: a route with milestones that ends on a target, plus the one left behind. */
export function ConsultingIllustration() {
  return (
    <svg viewBox="0 0 200 130" className="h-full w-full">
      <g className="text-slate-300">
        <path className="svc-draw" d="M64 84Q92 112 134 106" {...stroke} strokeOpacity="0.6" />
        <path className="svc-draw" d="M24 104Q56 104 64 84T104 62T144 40T172 28" {...stroke} />
        <circle className="svc-pop" cx="24" cy="104" r="4" fill="currentColor" />
        <path className="svc-draw" d="M130 102L138 110M138 102L130 110" {...stroke} />
        {milestones.map(([x, y]) => (
          <circle
            key={`${x}${y}`}
            className="svc-pop svc-node"
            cx={x}
            cy={y}
            r="5"
            fill="white"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        ))}
      </g>
      <g className="text-proxio-accent">
        <circle
          className="svc-ring"
          cx="172"
          cy="28"
          r="12"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.4"
        />
        <circle className="svc-draw" cx="172" cy="28" r="8" {...stroke} />
        <circle className="svc-pop" cx="172" cy="28" r="3.5" fill="currentColor" />
      </g>
    </svg>
  );
}
