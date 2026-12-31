import { useEffect, useRef, useState } from "react";
import { Search, Globe, Check, Crown } from "lucide-react";

const COUNTRIES = [
  ["US", "United States"], ["GB", "United Kingdom"], ["IN", "India"], ["DE", "Germany"],
  ["FR", "France"], ["BR", "Brazil"], ["CA", "Canada"], ["PH", "Philippines"],
  ["MX", "Mexico"], ["TR", "Türkiye"], ["ID", "Indonesia"], ["PK", "Pakistan"],
  ["BD", "Bangladesh"], ["NP", "Nepal"], ["AU", "Australia"], ["IT", "Italy"],
  ["ES", "Spain"], ["JP", "Japan"], ["KR", "South Korea"], ["AE", "United Arab Emirates"],
];

const MAX = 3;

function PremiumBadge() {
  return (
    <span className="relative inline-flex h-4 w-5 shrink-0 items-center justify-center rounded-[5px] bg-[#8b5cf6] text-white">
      <Crown className="h-3 w-3 fill-current" aria-hidden="true" />
      <span className="absolute -bottom-1 left-1 border-l-4 border-t-4 border-l-transparent border-t-[#8b5cf6]" />
    </span>
  );
}

const rowClass = (active) =>
  `flex min-h-12 w-full min-w-0 items-center gap-3 rounded-2xl px-3 py-2 text-left transition-colors duration-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
    active
      ? "bg-[#5865f2]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
      : "hover:bg-white/10 active:bg-white/15"
  }`;

// open false ho to Sheet unmount, isliye har baar fresh state milti hai
export default function LocationPreference({ open = false, ...props }) {
  return open ? <Sheet {...props} /> : null;
}

function Sheet({ onClose, isPremium = false, defaultValue = [], onChange, onSeePlans }) {
  const [selected, setSelected] = useState(defaultValue); // khali = Anywhere
  const [query, setQuery] = useState("");
  const [dragY, setDragY] = useState(0);
  const startY = useRef(null);
  const sheetRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeRef.current?.();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    sheetRef.current?.focus();
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const text = query.trim().toLowerCase();
  const list = COUNTRIES.filter(
    ([code, name]) => name.toLowerCase().includes(text) || code.toLowerCase() === text
  );

  const toggle = (code) => {
    if (!isPremium) return onSeePlans?.();
    setSelected((prev) => {
      if (prev.includes(code)) return prev.filter((c) => c !== code);
      return prev.length < MAX ? [...prev, code] : prev;
    });
  };

  const done = () => {
    const names = COUNTRIES.filter(([c]) => selected.includes(c)).map(([, n]) => n);
    onChange?.(selected, names.join(", ") || "Anywhere");
    onClose?.();
  };

  const onTouchStart = (e) => {
    startY.current = e.touches[0].clientY;
  };
  const onTouchMove = (e) => {
    if (startY.current !== null) setDragY(Math.max(0, e.touches[0].clientY - startY.current));
  };
  const onTouchEnd = () => {
    if (dragY > 80) onClose?.();
    startY.current = null;
    setDragY(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-2 sm:items-center sm:p-6">
      <style>{`
        @keyframes loc-up { from { transform: translateY(100%); } }
        @keyframes loc-fade { from { opacity: 0; } }
        .loc-sheet { animation: loc-up .16s cubic-bezier(.2,.8,.2,1); will-change: transform; }
        @media (min-width: 640px) { .loc-sheet { animation-name: loc-fade; animation-duration: .1s; } }
        @media (prefers-reduced-motion: reduce) { .loc-sheet { animation: none; } }
      `}</style>

      <div className="absolute inset-0 bg-black/35" onClick={onClose} aria-hidden="true" />

      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="loc-title"
        tabIndex={-1}
        style={dragY ? { transform: `translateY(${dragY}px)` } : undefined}
        className="loc-sheet relative flex h-[90dvh] w-full flex-col rounded-[2rem] border border-white/20 bg-[#2b2c31]/80 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white shadow-[0_8px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-lg backdrop-saturate-150 focus:outline-none sm:h-[min(44rem,85dvh)] sm:max-w-2xl sm:px-6 sm:pb-6"
      >
        <div
          className="flex shrink-0 touch-none justify-center py-3 sm:py-3 [@media(max-height:480px)]:py-2"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
        >
          <span className="h-1 w-10 rounded-full bg-white/40 sm:invisible" />
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 px-1">
          <h2 id="loc-title" className="text-xl font-extrabold sm:text-2xl">Countries</h2>
          <span className="flex items-center gap-2 text-sm text-white/60">
            <PremiumBadge />
            {isPremium ? `${selected.length} of ${MAX}` : `Up to ${MAX}`}
          </span>
        </div>

        <label className="mt-3 flex shrink-0 items-center gap-3 rounded-2xl border-2 border-white/15 bg-black/20 px-4 focus-within:border-[#5865f2]">
          <Search className="h-4 w-4 shrink-0 text-white/60" aria-hidden="true" />
          {/* 16px font: iPhone focus pe zoom nahi karega */}
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search countries"
            aria-label="Search countries"
            className="h-11 w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-white/50"
          />
        </label>

        <ul className="mt-2 grid min-h-0 flex-1 auto-rows-max grid-cols-1 content-start gap-1 overflow-y-auto overscroll-contain sm:grid-cols-2">
          {!text && (
            <li className="sm:col-span-2">
              <button
                type="button"
                aria-pressed={selected.length === 0}
                onClick={() => setSelected([])}
                className={rowClass(selected.length === 0)}
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-white/90 bg-[#0369a1]">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="flex-1 font-bold">Anywhere</span>
                {selected.length === 0 && <Check className="h-5 w-5 text-[#8b93ff]" aria-hidden="true" />}
              </button>
            </li>
          )}

          {list.map(([code, name]) => {
            const active = selected.includes(code);
            const full = !active && selected.length >= MAX;

            return (
              <li key={code} className="min-w-0">
                <button
                  type="button"
                  aria-pressed={active}
                  disabled={full}
                  onClick={() => toggle(code)}
                  className={`${rowClass(active)} disabled:opacity-40`}
                >
                  <span className="w-7 shrink-0 text-center text-sm font-extrabold" aria-hidden="true">{code}</span>
                  <span className="min-w-0 flex-1 truncate font-semibold">{name}</span>
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 ${
                      active ? "border-[#5865f2] bg-[#5865f2]" : "border-white/25"
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
                  </span>
                </button>
              </li>
            );
          })}

          {list.length === 0 && (
            <li className="py-8 text-center text-white/60 sm:col-span-2">
              No country found. Check the spelling.
            </li>
          )}
        </ul>

        {!isPremium && (
          <div className="mt-2 flex shrink-0 items-center gap-3 rounded-2xl border border-white/15 bg-[#8b5cf6]/20 px-3.5 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
            <PremiumBadge />
            <p className="min-w-0 flex-1 text-sm font-semibold leading-tight">
              Choose countries with Premium
            </p>
            <button
              type="button"
              onClick={onSeePlans}
              className="min-h-11 shrink-0 text-sm font-bold text-[#d0bcff] hover:underline focus:outline-none focus-visible:underline"
            >
              See plans
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={done}
          className="mt-2 h-12 shrink-0 rounded-full bg-white font-extrabold text-black shadow-lg transition-transform active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5865f2] [@media(max-height:480px)]:h-10"
        >
          Done
        </button>
      </div>
    </div>
  );
}