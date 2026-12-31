export default function SaveBar({
  title = "EmeraldDuck7831",
  subtitle = "Only in this browser",
  buttonLabel = "SAVE",
  onSave,
  disabled = false,
  className = "",
}) {
  return (
    // Bahar wala div container hai: size screen se nahi, apni jagah ki width se badalta hai
    <div className={`w-full min-w-0 [container-type:inline-size] ${className}`}>
      <div className="relative isolate flex w-full items-center justify-between gap-2 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#7c3aed] via-[#6d28d9] to-[#2563eb] px-3 py-2 text-white [@container(min-width:360px)]:gap-3 [@container(min-width:360px)]:px-4 [@container(min-width:360px)]:py-3 [@container(min-width:600px)]:rounded-2xl [@container(min-width:600px)]:px-5 [@container(min-width:600px)]:py-4">
        {/* Purple-Blue Circle Texture */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-12 -top-20 size-52 rounded-full border-[28px] border-white/15" />
          <div className="absolute -right-5 -top-12 size-32 rounded-full bg-white/10" />
          <div className="absolute -bottom-28 -left-12 size-56 rounded-full border-[32px] border-white/15" />
          <div className="absolute -bottom-20 left-16 size-32 rounded-full bg-white/10" />
        </div>

        {/* User Name */}
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-xs font-bold [@container(min-width:360px)]:text-sm [@container(min-width:600px)]:text-base">
            {title}
          </h2>
          <p className="truncate text-[10px] text-white/90 [@container(min-width:360px)]:text-xs [@container(min-width:600px)]:text-sm">
            {subtitle}
          </p>
        </div>

        {/* Save Button */}
        <button
          type="button"
          onClick={onSave}
          disabled={disabled}
          className="min-h-9 shrink-0 touch-manipulation rounded-full bg-white px-4 text-[11px] font-bold text-[#4c1d95] transition-colors hover:bg-[#e9e9ed] active:bg-[#d8d8dd] focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-50 [@container(min-width:360px)]:px-5 [@container(min-width:360px)]:text-xs [@container(min-width:600px)]:min-h-11 [@container(min-width:600px)]:px-7 [@container(min-width:600px)]:text-sm"
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}