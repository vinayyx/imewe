import { useState } from "react";
import { MoreVertical, UserMinus } from "lucide-react";

const focus =
  "touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8]";

// Reusable DM list: page, sidebar, drawer, kahin bhi lagao
export default function FriendsList({ friends, onOpen, onRemove, activeId }) {
  const [menuId, setMenuId] = useState(null);
  const [removeId, setRemoveId] = useState(null);

  return (
    <ul className="flex w-full min-w-0 flex-col">
      {friends.map((f, i) => {
        const unread = f.unread > 0;
        // Aakhri rows ka menu upar khulega, taaki kate nahi
        const openUp = i > 1 && i >= friends.length - 2;

        return (
          <li
            key={f.id}
            className={`relative flex items-center gap-1 rounded-2xl pr-1 hover:bg-white/[0.045] ${
              activeId === f.id ? "bg-white/[0.07]" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => onOpen?.(f)}
              className={`flex min-w-0 flex-1 items-center gap-3 rounded-2xl p-2 text-left sm:p-3 ${focus}`}
            >
              <span className="relative shrink-0">
                <span className="grid size-12 place-items-center rounded-full bg-[#393a40] text-2xl">
                  {f.avatar}
                </span>
                <span
                  aria-label={f.online ? "Online" : "Offline"}
                  className={`absolute bottom-0 right-0 size-3.5 rounded-full border-2 border-[#303135] ${
                    f.online ? "bg-[#22c55e]" : "bg-gray-500"
                  }`}
                />
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-sm font-bold">{f.name}</span>
                  <span className="shrink-0 text-[11px] text-white/40">
                    {f.time}
                  </span>
                </span>
                <span className="mt-0.5 flex items-center justify-between gap-2">
                  <span
                    className={`truncate text-[13px] ${
                      unread ? "font-semibold text-white" : "text-white/45"
                    }`}
                  >
                    {f.lastMessage || "Say hi 👋"}
                  </span>
                  {unread && (
                    <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-[#5865f2] px-1.5 text-[11px] font-bold">
                      {f.unread}
                    </span>
                  )}
                </span>
              </span>
            </button>

            {onRemove && (
              <button
                type="button"
                onClick={() => setMenuId(menuId === f.id ? null : f.id)}
                aria-label={`More options for ${f.name}`}
                aria-expanded={menuId === f.id}
                className={`grid size-9 shrink-0 place-items-center rounded-lg text-white/40 hover:bg-white/10 hover:text-white ${focus}`}
              >
                <MoreVertical size={17} />
              </button>
            )}

            {menuId === f.id && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setMenuId(null)}
                />
                <button
                  type="button"
                  onClick={() => {
                    setMenuId(null);
                    setRemoveId(f.id);
                  }}
                  className={`absolute right-1 z-30 flex items-center gap-2 rounded-xl border border-white/10 bg-[#25262b] px-4 py-3 text-xs font-semibold text-rose-400 shadow-xl ${
                    openUp ? "bottom-full" : "top-full"
                  }`}
                >
                  <UserMinus size={15} />
                  Remove friend
                </button>
              </>
            )}

            {removeId === f.id && (
              <div className="absolute inset-0 z-10 flex items-center justify-between gap-2 rounded-2xl bg-[#292a30] px-3">
                <span className="truncate text-xs font-bold">
                  Remove {f.name}?
                </span>
                <span className="flex shrink-0 gap-2 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setRemoveId(null)}
                    className={`rounded-lg bg-white/10 px-3 py-2 ${focus}`}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRemoveId(null);
                      onRemove(f.id);
                    }}
                    className={`rounded-lg bg-rose-500 px-3 py-2 ${focus}`}
                  >
                    Remove
                  </button>
                </span>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}