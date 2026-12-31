import { useEffect, useRef, useState } from "react";

const TOPICS = [
  "Music", "Gaming", "Movies & TV", "Anime", "Sports", "Fitness", "Travel",
  "Food & Cooking", "Fashion", "Photography", "Art & Drawing", "Books & Reading",
  "Tech", "Science", "Cars", "Pets", "Nature", "Memes", "Dating", "LGBTQ+",
  "Mental Health", "Astrology", "Languages", "Nightlife", "Content Creation",
  "Crypto", "Business", "Deep Talks",
];

const MAX = 5;

// open false ho to Sheet unmount, isliye har baar fresh state milti hai
export default function TopicPreference({ open = false, ...props }) {
  return open ? <Sheet {...props} /> : null;
}

function Sheet({ onClose, defaultValue = [], onChange }) {
  const [selected, setSelected] = useState(defaultValue);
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

  const toggle = (topic) => {
    setSelected((prev) => {
      if (prev.includes(topic)) return prev.filter((t) => t !== topic);
      return prev.length < MAX ? [...prev, topic] : prev;
    });
  };

  const done = () => {
    onChange?.(selected);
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
        @keyframes topic-up { from { transform: translateY(100%); } }
        @keyframes topic-fade { from { opacity: 0; } }
        .topic-sheet { animation: topic-up .16s cubic-bezier(.2,.8,.2,1); will-change: transform; }
        @media (min-width: 640px) { .topic-sheet { animation-name: topic-fade; animation-duration: .1s; } }
        @media (prefers-reduced-motion: reduce) { .topic-sheet { animation: none; } }
      `}</style>

      <div className="absolute inset-0 bg-black/35" onClick={onClose} aria-hidden="true" />

      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="topic-title"
        tabIndex={-1}
        style={dragY ? { transform: `translateY(${dragY}px)` } : undefined}
        className="topic-sheet relative flex max-h-[90dvh] w-full flex-col rounded-[2rem] border border-white/20 bg-[#2b2c31]/80 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-white shadow-[0_8px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-lg backdrop-saturate-150 focus:outline-none sm:max-w-xl sm:px-6 sm:pb-6"
      >
        <div
          className="flex shrink-0 touch-none justify-center py-3"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
        >
          <span className="h-1 w-10 rounded-full bg-white/40 sm:invisible" />
        </div>

        <h2 id="topic-title" className="shrink-0 text-xl font-extrabold sm:text-2xl">
          Talk about
        </h2>

        <div className="mt-4 min-h-0 overflow-y-auto overscroll-contain">
          <div className="flex flex-wrap gap-2 p-0.5">
            {TOPICS.map((topic) => {
              const active = selected.includes(topic);

              return (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={active}
                  disabled={!active && selected.length >= MAX}
                  onClick={() => toggle(topic)}
                  className={`min-h-9 touch-manipulation rounded-full border px-3.5 py-1.5 text-sm font-bold transition-transform duration-75 active:scale-95 disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base ${
                    active
                      ? "border-[#8b93ff] bg-[#5865f2]/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
                      : "border-white/10 bg-white/10 hover:bg-white/20"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-3 shrink-0 text-sm text-white/60" aria-live="polite">
          Pick up to {MAX}. You match first with people who picked the same.
          {selected.length > 0 && ` (${selected.length}/${MAX})`}
        </p>

        <button
          type="button"
          onClick={done}
          className="mt-3 h-12 shrink-0 rounded-full bg-white font-extrabold text-black shadow-lg transition-transform active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5865f2] [@media(max-height:480px)]:h-10"
        >
          Done
        </button>
      </div>
    </div>
  );
}