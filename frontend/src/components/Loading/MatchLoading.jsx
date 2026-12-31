
import { useState } from "react";
import { Users, Globe, Hash, LoaderCircle } from "lucide-react";

// Bright gradient, har theme ke 3 rang
const THEMES = [
  ["#7c3aed", "#6d28d9", "#2563eb"],
  ["#ec4899", "#db2777", "#9333ea"],
  ["#06b6d4", "#0284c7", "#4f46e5"],
  ["#10b981", "#059669", "#0284c7"],
  ["#f97316", "#ea580c", "#db2777"],
];

let visit = Math.floor(Math.random() * THEMES.length);

function Texture({ colors }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-3xl"
      style={{
        background: `linear-gradient(to bottom right, ${colors.join(", ")})`,
      }}
    >
      {/* Circle Texture */}
      <div className="absolute -right-24 -top-40 size-[420px] rounded-full border-[55px] border-white/15" />
      <div className="absolute -right-10 -top-24 size-[280px] rounded-full bg-white/10" />
      <div className="absolute -bottom-64 -left-32 size-[480px] rounded-full border-[65px] border-white/15" />
      <div className="absolute -bottom-40 left-20 size-[260px] rounded-full bg-white/10" />
      <div className="absolute left-[48%] top-1/2 size-40 -translate-y-1/2 rounded-full border-[25px] border-white/10" />
    </div>
  );
}

export default function MatchLoading({
  gender = "Anyone",
  location = "Anywhere",
  topic = "Any topic",
  title = "Looking for anyone",
  subtitle = "Most matches happen within a few seconds.",
  onCancel,
  className = "",
}) {
  const [theme] = useState(() => THEMES[visit++ % THEMES.length]);

  const items = [
    { label: gender, Icon: Users, color: "bg-[#6d28d9]" },
    { label: location, Icon: Globe, color: "bg-[#0369a1]" },
    { label: topic, Icon: Hash, color: "bg-[#be185d]" },
  ];

  return (
    <section
      className={`relative isolate flex h-full min-h-0 w-full flex-1 flex-col overflow-y-auto rounded-3xl text-white ${className}`}
    >
      <Texture colors={theme} />

      <div className="m-auto flex w-full flex-col items-center px-4 py-8 text-center">
        <ul className="flex w-full max-w-md justify-center gap-3 sm:gap-7">
          {items.map(({ label, Icon, color }, i) => (
            <li
              key={i}
              className="flex min-w-0 flex-1 flex-col items-center gap-2 sm:flex-none sm:basis-36"
            >
              <span className="max-w-full truncate rounded-full bg-black/35 px-3 py-1 text-[11px] font-extrabold uppercase italic sm:text-sm">
                {label}
              </span>

              {/* Static Icon - No Bounce */}
              <span
                className={`grid size-20 place-items-center rounded-full border-4 border-white shadow-[0_6px_0_rgba(0,0,0,0.2)] sm:size-32 sm:border-[6px] ${color}`}
              >
                <Icon
                  className="size-9 sm:size-14"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </li>
          ))}
        </ul>

        <h2
          role="status"
          className="mt-8 text-balance text-3xl font-extrabold leading-tight sm:text-5xl"
        >
          {title}
        </h2>

        <p className="mt-3 text-sm text-white/90 sm:text-lg">
          {subtitle}
        </p>

        {/* Small Loading Indicator */}
        <div
          className="mt-5 flex items-center justify-center gap-2"
          aria-label="Searching for a match"
        >
          <LoaderCircle
            size={17}
            className="animate-spin text-white/90"
          />
          <span className="text-xs font-medium text-white/75">
            Finding your match...
          </span>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="mt-8 min-h-12 touch-manipulation rounded-full border-2 border-white/30 bg-white/10 px-9 font-bold transition-[background-color,transform] duration-100 hover:bg-white/20 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Cancel
        </button>
      </div>
    </section>
  );
}
