
import { useEffect, useRef, useState } from "react";
import { Settings2, Zap, Check } from "lucide-react";

function PremiumBadge() {
  return (
    <span className="relative inline-flex h-4 w-5 shrink-0 items-center justify-center rounded-[5px] bg-[#8b5cf6] text-white">
      <Zap className="h-3 w-3 fill-current" />
    </span>
  );
}

export default function OtherOptions({
  open = false,
  onClose,
  autoConnect = false,
  onChange,
}) {
  if (!open) return null;

  return (
    <Sheet
      onClose={onClose}
      autoConnect={autoConnect}
      onChange={onChange}
    />
  );
}

function Sheet({ onClose, autoConnect, onChange }) {
  const [enabled, setEnabled] = useState(autoConnect);
  const [dragY, setDragY] = useState(0);
  const startY = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleKey);
    sheetRef.current?.focus();

    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  const toggle = () => {
    setEnabled((prev) => {
      const next = !prev;
      onChange?.(next);
      return next;
    });
  };

  const onTouchStart = (e) => {
    startY.current = e.touches[0].clientY;
  };

  const onTouchMove = (e) => {
    if (startY.current !== null) {
      setDragY(
        Math.max(0, e.touches[0].clientY - startY.current)
      );
    }
  };

  const onTouchEnd = () => {
    if (dragY > 80) onClose?.();
    startY.current = null;
    setDragY(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-2 sm:items-center sm:p-6">

      <style>{`
        @keyframes options-up {
          from { transform: translateY(100%); }
        }
        @keyframes options-fade {
          from { opacity: 0; }
        }
        .options-sheet {
          animation: options-up .16s cubic-bezier(.2,.8,.2,1);
          will-change: transform;
        }
        @media (min-width: 640px) {
          .options-sheet {
            animation-name: options-fade;
            animation-duration: .1s;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .options-sheet { animation: none; }
        }
      `}</style>

      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/35"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Main Sheet */}
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="options-title"
        tabIndex={-1}
        style={
          dragY
            ? { transform: `translateY(${dragY}px)` }
            : undefined
        }
        className="
          options-sheet relative flex w-full flex-col
          rounded-[2rem] border border-white/20
          bg-[#2b2c31]/80 px-3
          pb-[max(0.75rem,env(safe-area-inset-bottom))]
          text-white
          shadow-[0_8px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.25)]
          backdrop-blur-lg backdrop-saturate-150
          focus:outline-none
          sm:max-w-2xl sm:px-6 sm:pb-6
        "
      >

        {/* Drag Handle */}
        <div
          className="flex shrink-0 touch-none justify-center py-3"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
        >
          <span className="h-1 w-10 rounded-full bg-white/40 sm:invisible" />
        </div>

        {/* Header */}
        <div className="flex shrink-0 items-center gap-3 px-1">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#5865f2]/20">
            <Settings2 className="h-5 w-5 text-[#a5aaff]" />
          </span>

          <div className="min-w-0 flex-1">
            <h2
              id="options-title"
              className="text-xl font-extrabold sm:text-2xl"
            >
              Options
            </h2>
          </div>
        </div>

        {/* Auto Connect Option */}
        <div className="mt-5 rounded-2xl border border-white/15 bg-black/20 p-3.5">

          <div className="flex items-center gap-3">

            {/* Text */}
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-white">
                Auto Connect
              </h3>
            </div>

            {/* Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              aria-label="Auto Connect"
              onClick={toggle}
              className={`
                relative h-7 w-12 shrink-0 rounded-full
                transition-colors duration-200
                focus:outline-none focus-visible:ring-2
                focus-visible:ring-[#8b5cf6]
                ${enabled ? "bg-[#5865f2]" : "bg-white/20"}
              `}
            >
              <span
                className={`
                  absolute top-1 grid h-5 w-5
                  place-items-center rounded-full bg-white
                  shadow-md transition-transform duration-200
                  ${enabled ? "translate-x-6" : "translate-x-1"}
                `}
              >
                {enabled && (
                  <Check className="h-3 w-3 text-[#5865f2]" />
                )}
              </span>
            </button>

          </div>

          {/* Status */}
          <div className="mt-3 border-t border-white/10 pt-3">
            <span className="flex items-center gap-2 text-xs">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  enabled ? "bg-green-400" : "bg-white/30"
                }`}
              />
              <span className="text-white/60">
                {enabled
                  ? "Auto Connect is enabled"
                  : "Auto Connect is disabled"}
              </span>
            </span>
          </div>

        </div>

        {/* Done Button */}
        <button
          type="button"
          onClick={onClose}
          className="
            mt-4 h-12 shrink-0 rounded-full
            bg-white font-extrabold text-black
            shadow-lg transition-transform
            active:scale-[0.98]
            focus:outline-none focus-visible:ring-2
            focus-visible:ring-[#5865f2]
          "
        >
          Done
        </button>

      </div>
    </div>
  );
}
