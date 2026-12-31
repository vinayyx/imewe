import { MessageSquare, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ChatCard({
  badge = "ONE ON ONE",
  title = "Text chat",
  description = "Say hi to a stranger. Openers ready when you match.",
  buttonLabel = "Start",
  to = "/app/chat",
  className = "",
}) {
  const navigate = useNavigate();

  return (
    <section
      className={`relative flex min-h-[260px] w-full min-w-0 flex-1 items-center overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#7c3aed] via-[#6d28d9] to-[#2563eb] font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui,sans-serif] text-white antialiased [container-type:inline-size] sm:min-h-[340px] md:min-h-[380px] md:rounded-[32px] ${className}`}
    >
      {/* Purple-Blue Circle Texture */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-40 size-[420px] rounded-full border-[55px] border-white/15" />
        <div className="absolute -right-10 -top-24 size-[280px] rounded-full bg-white/10" />
        <div className="absolute -bottom-64 -left-32 size-[480px] rounded-full border-[65px] border-white/15" />
        <div className="absolute -bottom-40 left-20 size-[260px] rounded-full bg-white/10" />
        <div className="absolute left-[48%] top-1/2 size-40 -translate-y-1/2 rounded-full border-[25px] border-white/10" />
      </div>

      {/* Content: cqi = card ki width ka 1%, to size apne aap adjust hota hai */}
      <div className="relative z-10 flex w-full items-center justify-between gap-[4cqi] px-[clamp(1.25rem,6cqi,3rem)] py-7">
        <div className="min-w-0 max-w-lg flex-1">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] text-white">
            {badge}
          </span>

          <h2 className="mt-4 text-balance text-[clamp(1.875rem,8cqi,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
            {title}
          </h2>

          <p className="mt-3 max-w-[34ch] text-pretty text-[clamp(0.875rem,2.6cqi,1.125rem)] font-medium leading-relaxed text-white/90">
            {description}
          </p>

          <button
            type="button"
            onClick={() => navigate(to)}
            className="group mt-6 inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-full bg-white px-7 text-[15px] font-bold text-[#4c1d95] shadow-lg shadow-black/25 transition-[background-color,transform] duration-100 hover:bg-[#e9e9ed] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#6d28d9] md:min-h-14 md:px-9 md:text-base"
          >
            {buttonLabel}
            <ArrowRight
              size={18}
              strokeWidth={2.5}
              aria-hidden="true"
              className="transition-transform duration-100 group-hover:translate-x-1"
            />
          </button>
        </div>

        {/* Chat Icon: bahut patle card par chhup jata hai */}
        <div
          aria-hidden="true"
          className="grid size-[clamp(4.5rem,24cqi,12rem)] shrink-0 place-items-center rounded-[28%] border border-white/15 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] [@container(max-width:339px)]:hidden"
        >
          <MessageSquare className="size-[42%]" strokeWidth={1.5} />
        </div>
      </div>
    </section>
  );
}