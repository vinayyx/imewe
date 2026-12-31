import { Link, Bell, Clock, Trophy, ShoppingBag } from "lucide-react";
import CircleTexture from "../Common/CircleTexture";

const ACTIONS = [
  { label: "Notifications", Icon: Bell },
  { label: "History", Icon: Clock },
  { label: "Leaderboard", Icon: Trophy },
  { label: "Shop", Icon: ShoppingBag },
];

export default function MobileHeader({ onSave }) {
  return (
    <header className="flex h-[58px] items-center justify-between gap-2 bg-[#252629] px-3">
      {/* relative isolate overflow-hidden: texture ke liye zaroori */}
      <button
        type="button"
        onClick={onSave}
        className="relative isolate flex min-h-9 min-w-0 touch-manipulation items-center gap-2 overflow-hidden rounded-full border border-white/20 px-3.5 text-white transition-transform duration-100 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <CircleTexture size="sm" />
        <Link size={14} className="shrink-0" aria-hidden="true" />
        <span className="truncate text-xs font-bold">Save your account</span>
      </button>

      <div className="flex shrink-0 items-center text-gray-400">
        {ACTIONS.map(({ label, Icon }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            className="grid size-9 touch-manipulation place-items-center rounded-full active:bg-white/10"
          >
            <Icon size={17} aria-hidden="true" />
          </button>
        ))}
      </div>
    </header>
  );
}