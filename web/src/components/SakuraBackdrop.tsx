"use client";

const PETALS = [
  { left: "6%", size: 13, duration: 14.5, delay: -2.1, drift: 58, spin: 310, fill: "#FBCFE8" },
  { left: "14%", size: 10, duration: 17.2, delay: -8.4, drift: -42, spin: -260, fill: "#F9A8D4" },
  { left: "22%", size: 15, duration: 13.8, delay: -4.7, drift: 72, spin: 390, fill: "#FCE7F3" },
  { left: "31%", size: 11, duration: 16.4, delay: -11.2, drift: 46, spin: -320, fill: "#FBCFE8" },
  { left: "39%", size: 14, duration: 15.1, delay: -1.5, drift: -54, spin: 280, fill: "#F9A8D4" },
  { left: "47%", size: 10, duration: 18.0, delay: -6.9, drift: 64, spin: 350, fill: "#FCE7F3" },
  { left: "55%", size: 16, duration: 13.2, delay: -9.3, drift: -48, spin: -290, fill: "#FBCFE8" },
  { left: "63%", size: 12, duration: 16.8, delay: -3.4, drift: 52, spin: 330, fill: "#F9A8D4" },
  { left: "70%", size: 14, duration: 14.1, delay: -12.1, drift: -66, spin: -370, fill: "#FCE7F3" },
  { left: "76%", size: 11, duration: 15.9, delay: -5.2, drift: 44, spin: 260, fill: "#FBCFE8" },
  { left: "82%", size: 15, duration: 12.9, delay: -7.8, drift: -74, spin: -340, fill: "#F9A8D4" },
  { left: "88%", size: 12, duration: 16.2, delay: -1.9, drift: -58, spin: 300, fill: "#FCE7F3" },
  { left: "93%", size: 14, duration: 13.6, delay: -10.5, drift: -82, spin: -380, fill: "#FBCFE8" },
  { left: "18%", size: 12, duration: 17.6, delay: -13.4, drift: 62, spin: 290, fill: "#F9A8D4" },
  { left: "67%", size: 13, duration: 14.8, delay: -6.1, drift: -68, spin: 340, fill: "#FBCFE8" },
  { left: "85%", size: 16, duration: 13.4, delay: -2.8, drift: -86, spin: -310, fill: "#FCE7F3" },
];

export default function SakuraBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none"
    >
      <div className="sakura-branch-sway absolute -top-2 -right-4 w-[240px] opacity-90 sm:w-[320px] md:w-[390px]">
        <svg
          viewBox="0 0 420 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
        >
          <path
            d="M425 18C355 48 292 86 226 112C176 132 122 142 66 136"
            stroke="#27272A"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M316 74C282 54 246 44 204 46"
            stroke="#27272A"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M242 106C212 136 184 168 144 192"
            stroke="#3F3F46"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M158 134C132 114 106 104 78 102"
            stroke="#3F3F46"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M286 60C266 36 244 22 218 16"
            stroke="#3F3F46"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {[
            { cx: 70, cy: 135, r: 15, c: "#FBCFE8" },
            { cx: 82, cy: 102, r: 12, c: "#FCE7F3" },
            { cx: 146, cy: 190, r: 14, c: "#F9A8D4" },
            { cx: 176, cy: 166, r: 16, c: "#FBCFE8" },
            { cx: 205, cy: 47, r: 14, c: "#FCE7F3" },
            { cx: 222, cy: 18, r: 11, c: "#F9A8D4" },
            { cx: 244, cy: 104, r: 17, c: "#FBCFE8" },
            { cx: 274, cy: 58, r: 15, c: "#FCE7F3" },
            { cx: 314, cy: 76, r: 18, c: "#F9A8D4" },
            { cx: 356, cy: 48, r: 16, c: "#FBCFE8" },
            { cx: 124, cy: 138, r: 13, c: "#FCE7F3" },
            { cx: 194, cy: 120, r: 14, c: "#F9A8D4" },
          ].map((b, idx) => (
            <g key={idx} transform={`translate(${b.cx} ${b.cy})`}>
              <circle cx="0" cy={-b.r * 0.52} r={b.r * 0.48} fill={b.c} fillOpacity="0.92" />
              <circle cx={b.r * 0.5} cy={-b.r * 0.16} r={b.r * 0.48} fill={b.c} fillOpacity="0.92" />
              <circle cx={b.r * 0.31} cy={b.r * 0.42} r={b.r * 0.48} fill={b.c} fillOpacity="0.92" />
              <circle cx={-b.r * 0.31} cy={b.r * 0.42} r={b.r * 0.48} fill={b.c} fillOpacity="0.92" />
              <circle cx={-b.r * 0.5} cy={-b.r * 0.16} r={b.r * 0.48} fill={b.c} fillOpacity="0.92" />
              <circle cx="0" cy="0" r={b.r * 0.22} fill="#F472B6" />
            </g>
          ))}
        </svg>
      </div>

      {PETALS.map((p, i) => (
        <span
          key={i}
          className="sakura-petal"
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: `${Math.round(p.size * 0.78)}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--drift-x": `${p.drift}px`,
              "--spin-deg": `${p.spin}deg`,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 24 18" fill="none" className="h-full w-full">
            <path
              d="M2 9C4 3 11 1 18 3C21 4 23 7 22 9C23 11 21 14 18 15C11 17 4 15 2 9Z"
              fill={p.fill}
              fillOpacity="0.85"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
