"use client";

import { useEffect, useState } from "react";

export type SeasonKey = "spring" | "summer" | "rainy" | "autumn" | "winter";

interface SeasonTheme {
  surfacePrimary: string;
  surfaceSubtle: string;
  glow: string;
  colors: string[];
}

const SEASON_THEMES: Record<SeasonKey, SeasonTheme> = {
  spring: {
    surfacePrimary: "#FFF8FA",
    surfaceSubtle: "#FCEEF3",
    glow: "rgba(244, 114, 182, 0.09)",
    colors: ["#FBCFE8", "#F9A8D4", "#F472B6", "#FCE7F3"],
  },
  summer: {
    surfacePrimary: "#FFFDF5",
    surfaceSubtle: "#FEF7E0",
    glow: "rgba(245, 158, 11, 0.09)",
    colors: ["#FBBF24", "#F59E0B", "#FDE68A", "#FCD34D"],
  },
  rainy: {
    surfacePrimary: "#F4F8FC",
    surfaceSubtle: "#E8F0F9",
    glow: "rgba(37, 87, 214, 0.09)",
    colors: ["#38BDF8", "#60A5FA", "#2557D6", "#93C5FD"],
  },
  autumn: {
    surfacePrimary: "#FFF9F3",
    surfaceSubtle: "#FCEEE2",
    glow: "rgba(234, 88, 12, 0.09)",
    colors: ["#EA580C", "#D97706", "#DC2626", "#F59E0B"],
  },
  winter: {
    surfacePrimary: "#F5F9FF",
    surfaceSubtle: "#E8F1FD",
    glow: "rgba(59, 130, 246, 0.09)",
    colors: ["#60A5FA", "#93C5FD", "#3B82F6", "#BFDBFE"],
  },
};

const PARTICLES = [
  { left: "4%", size: 15, duration: 14.2, delay: -1.8, drift: 64, spin: 320, colorIdx: 0 },
  { left: "9%", size: 12, duration: 16.8, delay: -7.4, drift: -48, spin: -270, colorIdx: 1 },
  { left: "14%", size: 17, duration: 13.5, delay: -4.1, drift: 76, spin: 390, colorIdx: 2 },
  { left: "19%", size: 13, duration: 15.9, delay: -11.3, drift: -52, spin: -310, colorIdx: 3 },
  { left: "24%", size: 16, duration: 14.8, delay: -2.6, drift: 58, spin: 290, colorIdx: 0 },
  { left: "29%", size: 11, duration: 17.6, delay: -9.2, drift: -62, spin: 350, colorIdx: 1 },
  { left: "34%", size: 18, duration: 13.1, delay: -5.7, drift: 70, spin: -340, colorIdx: 2 },
  { left: "39%", size: 13, duration: 16.2, delay: -12.8, drift: -44, spin: 280, colorIdx: 3 },
  { left: "44%", size: 15, duration: 14.6, delay: -3.3, drift: 66, spin: -360, colorIdx: 0 },
  { left: "49%", size: 12, duration: 17.1, delay: -8.9, drift: -56, spin: 310, colorIdx: 1 },
  { left: "54%", size: 17, duration: 13.8, delay: -1.2, drift: 72, spin: -290, colorIdx: 2 },
  { left: "59%", size: 14, duration: 15.4, delay: -10.4, drift: -68, spin: 370, colorIdx: 3 },
  { left: "64%", size: 16, duration: 14.1, delay: -6.5, drift: 54, spin: -330, colorIdx: 0 },
  { left: "69%", size: 11, duration: 17.9, delay: -13.6, drift: -50, spin: 260, colorIdx: 1 },
  { left: "74%", size: 18, duration: 12.9, delay: -4.8, drift: 78, spin: -380, colorIdx: 2 },
  { left: "79%", size: 13, duration: 16.5, delay: -9.7, drift: -60, spin: 340, colorIdx: 3 },
  { left: "84%", size: 15, duration: 14.4, delay: -2.2, drift: 62, spin: -300, colorIdx: 0 },
  { left: "89%", size: 12, duration: 16.9, delay: -11.9, drift: -74, spin: 320, colorIdx: 1 },
  { left: "93%", size: 16, duration: 13.7, delay: -5.3, drift: -58, spin: -350, colorIdx: 2 },
  { left: "97%", size: 14, duration: 15.6, delay: -8.1, drift: -66, spin: 295, colorIdx: 3 },
];

export function detectSeason(date: Date = new Date()): SeasonKey {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const md = month * 100 + day;

  if (md >= 215 && md <= 420) return "spring";
  if (md >= 421 && md <= 625) return "summer";
  if (md >= 626 && md <= 915) return "rainy";
  if (md >= 916 && md <= 1115) return "autumn";
  return "winter";
}

function SeasonGlyph({ season, color }: { season: SeasonKey; color: string }) {
  if (season === "spring") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
        <path
          d="M12 1.5C15.5 5 21 10 19 16.5C17.2 21 13.5 22 12 19.2C10.5 22 6.8 21 5 16.5C3 10 8.5 5 12 1.5Z"
          fill={color}
          fillOpacity="0.88"
        />
      </svg>
    );
  }

  if (season === "summer") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
        <circle cx="12" cy="12" r="5.5" fill={color} fillOpacity="0.85" />
        <circle cx="12" cy="12" r="10" fill={color} fillOpacity="0.22" />
      </svg>
    );
  }

  if (season === "rainy") {
    return (
      <svg viewBox="0 0 12 28" fill="none" className="h-full w-full">
        <rect x="4.5" y="1" width="2.4" height="25" rx="1.2" fill={color} fillOpacity="0.72" />
      </svg>
    );
  }

  if (season === "autumn") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
        <path
          d="M12 1.5L14.4 7L20 6L17.4 11.2L22 14.2L16 15.6L16.6 20.5L12 18L7.4 20.5L8 15.6L2 14.2L6.6 11.2L4 6L9.6 7L12 1.5Z"
          fill={color}
          fillOpacity="0.85"
        />
        <path d="M12 18V22.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M12 2V22M3.3 7L20.7 17M20.7 7L3.3 17M9.5 4.2L12 6.6L14.5 4.2M9.5 19.8L12 17.4L14.5 19.8M5.2 10.6L7.6 9.5L6.8 6.9M18.8 13.4L16.4 14.5L17.2 17.1M17.2 6.9L16.4 9.5L18.8 10.6M6.8 17.1L7.6 14.5L5.2 13.4"
        stroke={color}
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SeasonalBackdrop() {
  const [season, setSeason] = useState<SeasonKey>(() => detectSeason(new Date()));

  useEffect(() => {
    const active = detectSeason(new Date());
    setSeason(active);
    const theme = SEASON_THEMES[active];
    const root = document.documentElement;
    root.style.setProperty("--surface-primary", theme.surfacePrimary);
    root.style.setProperty("--surface-subtle", theme.surfaceSubtle);
    root.style.setProperty("--season-glow", theme.glow);
  }, []);

  const theme = SEASON_THEMES[season];
  const isRain = season === "rainy";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    >
      {PARTICLES.map((p, idx) => {
        const color = theme.colors[p.colorIdx % theme.colors.length];
        const duration = isRain ? (p.duration * 0.14).toFixed(2) : p.duration.toFixed(2);
        const delay = isRain ? (p.delay * 0.18).toFixed(2) : p.delay.toFixed(2);

        return (
          <span
            key={idx}
            className={isRain ? "seasonal-rain-drop" : "seasonal-particle"}
            style={
              {
                left: p.left,
                width: isRain ? "10px" : `${p.size}px`,
                height: isRain ? `${Math.round(p.size * 1.9)}px` : `${p.size}px`,
                animationDuration: `${duration}s`,
                animationDelay: `${delay}s`,
                "--drift-x": `${p.drift}px`,
                "--spin-deg": `${p.spin}deg`,
              } as React.CSSProperties
            }
          >
            <SeasonGlyph season={season} color={color} />
          </span>
        );
      })}
    </div>
  );
}
