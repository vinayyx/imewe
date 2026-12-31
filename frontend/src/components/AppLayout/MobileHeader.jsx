
import {
  Link,
  Bell,
  Clock,
  Trophy,
  ShoppingBag,
} from "lucide-react";

export default function MobileHeader({onSave}) {
  return (
    <header className="h-[58px] px-3 flex items-center justify-between bg-[#252629]">

      <button className="flex items-center gap-2 bg-[#383044] px-3 py-2 rounded-full" onClick={onSave}>
        <Link size={14} className="text-purple-400" />
        <span className="text-xs font-bold">Save your account</span>
      </button>

      <div className="flex items-center gap-4 text-gray-400">
        <Bell size={17} />
        <Clock size={17} />
        <Trophy size={17} />
        <ShoppingBag size={17} />
      </div>

    </header>
  );
}
