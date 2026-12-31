import { useEffect, useRef, useState } from "react";
import { Users, Mars, Venus, Check, Crown } from "lucide-react";

const OPTIONS = [
  { id: "anyone", title: "Anyone", subtitle: "Everyone in the line", Icon: Users, color: "bg-[#6d28d9]", premium: false },
  { id: "male", title: "Male", subtitle: "Only men", Icon: Mars, color: "bg-[#0284c7]", premium: true },
  { id: "female", title: "Female", subtitle: "Only women", Icon: Venus, color: "bg-[#db2777]", premium: true },
];

// Chat bubble ke andar crown wala premium badge
function PremiumBadge() {
  return (
    <span className="relative inline-flex h-4 w-5 shrink-0 items-center justify-center rounded-[5px] bg-[#8b5cf6] text-white">
      <Crown className="h-3 w-3 fill-current" aria-hidden="true" />
      <span className="absolute -bottom-1 left-1 border-l-4 border-t-4 border-l-transparent border-t-[#8b5cf6]" />
      <span className="sr-only">Premium</span>
    </span>
  );
}

export default function MeetPreference({
  open = false,
  onClose,
  isPremium = false,
  defaultValue = "anyone",
  onChange,
  onSeePlans,
}) {
  const [selected, setSelected] = useState(defaultValue);
  const [dragY, setDragY] = useState(0);
  const startY = useRef(null);
  const sheetRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // Popup khula ho to: Escape se band, peeche scroll lock
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && closeRef.current?.();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    sheetRef.current?.focus();
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  const handleSelect = (option) => {
    // Free user locked option dabaye to plans dikhao
    if (option.premium && !isPremium) {
      onSeePlans?.();
      return;
    }
    setSelected(option.id);
    onChange?.(option.id);
    onClose?.();
  };

  // Handle ko neeche kheench kar band karo
  const onTouchStart = (e) => {
    startY.current = e.touches[0].clientY;
  };
  const onTouchMove = (e) => {
    if (startY.current === null) return;
    setDragY(Math.max(0, e.touches[0].clientY - startY.current));
  };
  const onTouchEnd = () => {
    if (dragY > 80) onClose?.();
    startY.current = null;
    setDragY(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-2 sm:items-center sm:p-6">
      <style>{`
        @keyframes meet-up { from { transform: translateY(100%); } }
        @keyframes meet-fade { from { opacity: 0; } }
        .meet-sheet { animation: meet-up .16s cubic-bezier(.2,.8,.2,1); will-change: transform; }
        .meet-backdrop { animation: meet-fade .1s ease-out; }
        @media (min-width: 640px) { .meet-sheet { animation-name: meet-fade; animation-duration: .1s; } }
        @media (prefers-reduced-motion: reduce) { .meet-sheet, .meet-backdrop { animation: none; } }
      `}</style>

      {/* Bahar tap karne se band */}
      <div className="meet-backdrop absolute inset-0 bg-black/35" onClick={onClose} aria-hidden="true" />

      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="meet-title"
        tabIndex={-1}
        style={dragY ? { transform: `translateY(${dragY}px)` } : undefined}
        className="meet-sheet relative max-h-[85dvh] w-full overflow-y-auto rounded-[2rem] border border-white/20 bg-[#2b2c31]/80 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-white backdrop-blur-lg backdrop-saturate-150 shadow-[0_8px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] focus:outline-none sm:max-w-3xl sm:p-8"
      >
        <div
          className="flex touch-none justify-center py-3 sm:hidden"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
        >
          <span className="h-1 w-10 rounded-full bg-white/40" />
        </div>

        <h2 id="meet-title" className="mb-4 text-xl font-extrabold sm:mb-6 sm:text-2xl">
          <span className="sm:hidden">Chat with</span>
          <span className="hidden sm:inline">Who do you want to meet?</span>
        </h2>

        <div role="group" aria-labelledby="meet-title" className="grid grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-4">
          {OPTIONS.map((option) => {
            const { id, title, subtitle, Icon, color, premium } = option;
            const active = selected === id;

            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelect(option)}
                className={`relative flex min-w-0 items-center gap-3 rounded-2xl p-2.5 pr-12 text-left transition-colors duration-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:flex-col sm:gap-0 sm:rounded-3xl sm:border-2 sm:px-3 sm:py-6 sm:text-center ${
                  active
                    ? "bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] sm:border-[#8b93ff] sm:bg-[#5865f2]/25"
                    : "hover:bg-white/10 active:bg-white/15 sm:border-white/15 sm:bg-white/5"
                }`}
              >
                <span className="absolute right-4 top-1/2 flex -translate-y-1/2 sm:top-4 sm:translate-y-0">
                  {active ? (
                    <Check className="h-5 w-5 text-[#5865f2] sm:h-7 sm:w-7" aria-hidden="true" />
                  ) : (
                    premium && !isPremium && <PremiumBadge />
                  )}
                </span>

                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-white/90 sm:h-20 sm:w-20 sm:border-4 ${color}`}>
                  <Icon className="h-5 w-5 sm:h-10 sm:w-10" strokeWidth={2.25} aria-hidden="true" />
                </span>

                <span className="flex min-w-0 flex-col sm:mt-5">
                  <span className="text-base font-bold sm:text-2xl sm:font-extrabold">{title}</span>
                  <span className="hidden text-base text-white/60 sm:mt-1 sm:block">{subtitle}</span>
                </span>
              </button>
            );
          })}
        </div>

        {!isPremium && (
          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#8b5cf6]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] px-3.5 py-2 sm:mt-6 sm:px-5 sm:py-3">
            <PremiumBadge />
            <p className="min-w-0 flex-1 text-sm font-semibold leading-tight text-gray-100 sm:text-base">
              Pick who you meet with Premium
            </p>
            <button
              type="button"
              onClick={onSeePlans}
              className="min-h-11 shrink-0 text-sm font-bold text-[#d0bcff] hover:underline focus:outline-none focus-visible:underline sm:text-base"
            >
              See plans
            </button>
          </div>
        )}
      </div>
    </div>
  );
}