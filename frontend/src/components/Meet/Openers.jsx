import { useRef, useState } from "react";
import {
  Sparkles, Shuffle, ChevronDown, ChevronRight, Send, Pencil,
  ArrowLeftRight, Moon, Gamepad2, HelpCircle,
} from "lucide-react";
import CircleTexture from "./../Common/CircleTexture";

const OPENERS = [
  { id: 1, text: "heyy 👋", theme: "yellow", big: true },
  { id: 2, tag: "This or that", Icon: ArrowLeftRight, text: "Books or Films?", theme: "pink" },
  { id: 3, tag: "Right now", Icon: Moon, text: "Winding down or just getting started?", theme: "purple" },
  { id: 4, tag: "Play", Icon: Gamepad2, text: "Up for a game of Draw & Guess?", theme: "ocean" },
  { id: 5, tag: "Ask", Icon: HelpCircle, text: "What’s a song you never skip?", theme: "green" },
  { id: 6, tag: "This or that", Icon: ArrowLeftRight, text: "Coffee or Tea?", theme: "orange" },
];

const press =
  "touch-manipulation select-none transition-transform duration-100 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white";

export default function Openers({ onSend, onEdit }) {
  const [openers, setOpeners] = useState(OPENERS);
  const [show, setShow] = useState(true);
  const rowRef = useRef(null);

  const shuffle = () => {
    setOpeners((prev) => [...prev].sort(() => Math.random() - 0.5));
    rowRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full min-w-0 shrink-0 text-white [container-type:inline-size] [@media(max-height:500px)]:hidden">
      <div className="flex items-center gap-2 px-3">
        <Sparkles size={16} className="shrink-0 text-[#a78bfa]" aria-hidden="true" />
        <h3 className="text-[13px] font-bold [@container(min-width:640px)]:text-base">Openers</h3>
        <p className="min-w-0 flex-1 truncate text-sm text-white/45">
          <span className="hidden [@container(min-width:640px)]:inline">
            Tap one to send it. The pencil lets you change it first.
          </span>
        </p>
        <button type="button" aria-label="Shuffle" onClick={shuffle} className={`flex h-9 shrink-0 items-center gap-2 rounded-xl px-2 text-sm font-semibold text-white/60 hover:bg-white/10 hover:text-white ${press}`}>
          <Shuffle size={17} aria-hidden="true" />
          <span className="hidden [@container(min-width:520px)]:inline">Shuffle</span>
        </button>
        <button type="button" aria-label={show ? "Hide openers" : "Show openers"} aria-expanded={show} onClick={() => setShow((v) => !v)} className={`grid size-9 shrink-0 place-items-center rounded-xl text-white/60 hover:bg-white/10 hover:text-white ${press}`}>
          <ChevronDown size={18} className={show ? "" : "rotate-180"} aria-hidden="true" />
        </button>
      </div>

      {show && (
        <div className="relative">
          <div ref={rowRef} className="flex snap-x scroll-px-3 gap-2.5 overflow-x-auto px-3 pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {openers.map(({ id, tag, Icon, text, theme, big }) => (
              <div
                key={id}
                className={`relative isolate h-[clamp(112px,22dvh,180px)] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] ${
                  big ? "w-[clamp(92px,28cqw,140px)]" : "w-[clamp(148px,44cqw,250px)]"
                }`}
              >
                <CircleTexture theme={theme} size="sm" />

                <button
                  type="button"
                  onClick={() => onSend?.(text)}
                  className={`flex size-full flex-col rounded-2xl p-3 text-left ${big ? "items-center justify-center text-[#2b1a00]" : "items-start"} ${press}`}
                >
                  {tag && (
                    <span className="flex items-center gap-1.5 pr-8 text-[10px] font-extrabold uppercase italic">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/20">
                        <Icon size={13} aria-hidden="true" />
                      </span>
                      {tag}
                    </span>
                  )}
                  <span className={big ? "text-lg font-extrabold italic [@container(min-width:640px)]:text-2xl" : "mt-2 line-clamp-2 text-[13px] font-bold leading-snug drop-shadow [@container(min-width:640px)]:line-clamp-3 [@container(min-width:640px)]:text-base"}>
                    {text}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-white text-[#6d28d9] shadow-md">
                    <Send size={14} aria-hidden="true" />
                  </span>
                </button>

                {!big && (
                  <button type="button" aria-label={`Edit: ${text}`} onClick={() => onEdit?.(text)} className={`absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-black/25 ${press}`}>
                    <Pencil size={13} aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <button type="button" aria-label="More openers" onClick={() => rowRef.current?.scrollBy({ left: 260, behavior: "smooth" })} className={`absolute right-2 top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-[#1e1f22]/90 shadow-lg [@container(min-width:640px)]:grid ${press}`}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}