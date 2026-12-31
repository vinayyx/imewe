import { useState } from "react";

export const THEMES = {
  purple: ["#7c3aed", "#6d28d9", "#2563eb"],
  pink: ["#ec4899", "#db2777", "#9333ea"],
  ocean: ["#06b6d4", "#0284c7", "#4f46e5"],
  green: ["#10b981", "#059669", "#0284c7"],
  orange: ["#f97316", "#ea580c", "#db2777"],
};

const NAMES = Object.keys(THEMES);
let visit = Math.floor(Math.random() * NAMES.length);

// "lg" badi screen/card ke liye, "sm" patli bar/button ke liye
const CIRCLES = {
  lg: [
    "-right-24 -top-40 size-[420px] border-[55px] border-white/15",
    "-right-10 -top-24 size-[280px] bg-white/10",
    "-bottom-64 -left-32 size-[480px] border-[65px] border-white/15",
    "-bottom-40 left-20 size-[260px] bg-white/10",
    "left-[48%] top-1/2 size-40 -translate-y-1/2 border-[25px] border-white/10",
  ],
  sm: [
    "-right-12 -top-20 size-52 border-[28px] border-white/15",
    "-right-5 -top-12 size-32 bg-white/10",
    "-bottom-28 -left-12 size-56 border-[32px] border-white/15",
    "-bottom-20 left-16 size-32 bg-white/10",
  ],
};

// theme doge to fixed rang, nahi doge to har mount pe naya
export default function CircleTexture({ theme, size = "lg" }) {
  const [auto] = useState(() => NAMES[visit++ % NAMES.length]);
  const colors = THEMES[theme] ?? THEMES[auto];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
      style={{ background: `linear-gradient(to bottom right, ${colors.join(", ")})` }}
    >
      {CIRCLES[size].map((circle) => (
        <div key={circle} className={`absolute rounded-full ${circle}`} />
      ))}
    </div>
  );
}