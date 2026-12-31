import { useMemo, useState } from "react";
import {
  Search,
  Settings,
  MoreHorizontal,
  Pencil,
  Eye,
  MessagesSquare,
  Users,
  X,
  ChevronRight,
  CircleDot,
  PanelRightClose,
} from "lucide-react";

import SaveBar from "../Button/SaveBar";
import FriendsList from "../Common/FriendsList";
import useFriends from "../Common/useFriends";

const TABS = [
  {
    id: "dms",
    label: "DMs",
    Icon: MessagesSquare,
    emptyTitle: "No messages yet.",
    emptyText: "Add a friend from a chat to DM them.",
  },
  {
    id: "rooms",
    label: "Rooms",
    Icon: Users,
    emptyTitle: "No rooms yet.",
    emptyText: "Join a room and start chatting with people.",
  },
];

function IconButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="
        grid size-9 shrink-0 place-items-center
        rounded-lg text-white/50
        transition-colors duration-150
        hover:bg-white/[0.08] hover:text-white
        active:bg-white/[0.12]
        focus:outline-none focus-visible:ring-2
        focus-visible:ring-purple-400
      "
    >
      {children}
    </button>
  );
}

function Avatar({ emoji = "👾", className = "size-10", status }) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      <div
        className="
          grid size-full place-items-center
          rounded-full border border-white/[0.08]
          bg-[#34343b] text-xl
        "
      >
        {emoji}
      </div>

      {status && (
        <span
          className={`
            absolute bottom-0 right-0 size-3
            rounded-full border-[2px] border-[#292a2e]
            ${status}
          `}
        />
      )}
    </div>
  );
}

function ChatRow({ chat, onOpen }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen?.(chat)}
        className="
          group flex w-full items-center gap-3
          rounded-xl px-3 py-2.5 text-left
          transition-colors duration-150
          hover:bg-white/[0.06]
          active:bg-white/[0.09]
        "
      >
        <Avatar
          emoji={chat.emoji}
          status={chat.online ? "bg-emerald-400" : null}
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[13px] font-semibold text-white/90">
              {chat.name}
            </p>

            {chat.time && (
              <span className="shrink-0 text-[10px] text-white/35">
                {chat.time}
              </span>
            )}
          </div>

          <p className="mt-1 truncate text-xs text-white/45">
            {chat.lastMessage || "Start a conversation"}
          </p>
        </div>

        {chat.unread > 0 && (
          <span
            className="
              grid size-5 shrink-0 place-items-center
              rounded-full bg-[#8b5cf6]
              text-[10px] font-bold text-white
            "
          >
            {chat.unread}
          </span>
        )}

        <ChevronRight size={15} className="shrink-0 text-white/20" />
      </button>
    </li>
  );
}



export default function ChatSidebar({
  username = "EmeraldDuck7831",
  saved = false,
  rooms = [],
  onSave,
  onNewChat,
  onShareStory,
  onOpenSettings,
  onOpenChat,
  onHideReadChats,
  onToggleSidebar,
  onMoreOptions,
}) {
  const [activeTab, setActiveTab] = useState("dms");
  const [query, setQuery] = useState("");
  const [currentChatId, setCurrentChatId] = useState(null);
    const dms = useFriends();

  const openChat = (chat) => {
    setCurrentChatId(chat.id);
    onOpenChat?.(chat);
  };
  const tab = TABS.find((t) => t.id === activeTab);
  const source = activeTab === "dms" ? dms : rooms;

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return source;

    return source.filter((c) => c.name.toLowerCase().includes(q));
  }, [source, query]);

  const searching = query.trim().length > 0;

  return (
    <aside
      className="
        flex h-full min-h-0 w-full flex-col
        overflow-hidden bg-[#202024] p-3
        text-white sm:w-[330px]
      "
    >
      {/* Main Sidebar Container */}
      <div
        className="
          flex min-h-0 flex-1 flex-col
          overflow-hidden rounded-[22px]
          bg-[#292a2e]
        "
      >
        {/* Save Account */}
        {!saved && (
          <div className="shrink-0 px-3 pt-3">
            <SaveBar
              title={username}
              subtitle="Only in this browser"
              onSave={onSave}
            />
          </div>
        )}

        {/* Tabs + Action Buttons */}
        <div className="flex shrink-0 items-center gap-1.5 px-3 pt-3">
          {/* Segmented Tabs */}
          <div
            className="
              flex min-w-0 flex-1 items-center
              rounded-xl bg-[#1d1e21] p-1
            "
          >
            {TABS.map((t) => {
              const active = t.id === activeTab;

              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(t.id);
                    setQuery("");
                  }}
                  className={`
                    flex min-w-0 flex-1 items-center
                    justify-center gap-2 rounded-lg
                    px-2 py-2.5 text-xs font-bold
                    transition-colors duration-150
                    ${
                      active
                        ? "bg-[#3b3c42] text-white shadow-sm"
                        : "text-white/45 hover:text-white/80"
                    }
                  `}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-0.5">
            <IconButton label="New chat" onClick={onNewChat}>
              <Pencil size={19} />
            </IconButton>

            <IconButton label="Hide read chats" onClick={onHideReadChats}>
              <Eye size={20} />
            </IconButton>

            <IconButton label="Toggle sidebar" onClick={onToggleSidebar}>
              <PanelRightClose size={19} />
            </IconButton>
          </div>
        </div>

        {/* Search */}
        <div className="shrink-0 px-3 pt-3">
          <div
            className="
              flex h-12 items-center gap-2.5
              rounded-xl border border-white/[0.04]
              bg-[#1f2023] px-3.5
              transition-colors
              focus-within:border-purple-400/40
            "
          >
            <Search size={17} className="shrink-0 text-white/40" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search people and groups"
              className="
                w-full min-w-0 bg-transparent
                text-xs text-white outline-none
                placeholder:text-white/35
              "
            />

            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-white/40 hover:text-white"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Story */}
        <div className="shrink-0 px-3 pt-3">
          <button
            type="button"
            onClick={onShareStory}
            className="
              flex w-full items-center gap-3
              rounded-xl px-3 py-2.5
              transition-colors duration-150
              hover:bg-white/[0.05]
              active:bg-white/[0.08]
            "
          >
            <div
              className="
                grid size-9 shrink-0 place-items-center
                rounded-full border border-purple-400/20
                bg-[#343044] text-lg
              "
            >
              👾
            </div>

            <span className="min-w-0 flex-1 text-left">
              <span className="block truncate text-sm font-semibold text-white/90">
                Share a story
              </span>
            </span>

            <span className="shrink-0 text-[11px] text-white/40">
              Here for 24 hours
            </span>
          </button>
        </div>

        {/* Divider */}
        <div className="mx-3 mt-2 h-px bg-white/[0.04]" />

        {/* Chat List / Empty State */}
        <div className="min-h-0 flex-1 overflow-y-auto px-1 py-2">
          {items.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-bold">
                {searching ? "No results found." : tab.emptyTitle}
              </p>
              <p className="mt-1 text-xs text-white/45">
                {searching ? "Try a different name." : tab.emptyText}
              </p>
            </div>
          ) : activeTab === "dms" ? (
            <FriendsList
              friends={items}
              activeId={currentChatId}
              onOpen={openChat}
            />
          ) : (
            <ul>
              {items.map((room) => (
                <ChatRow key={room.id} chat={room} onOpen={openChat} />
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Bottom Profile */}
      <div
        className="
          mt-2 shrink-0 rounded-[18px]
          border border-white/[0.04]
          bg-[#292a2e] p-2
        "
      >
        <div className="flex items-center gap-2.5 px-1">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-bold text-white/90">
              {username}
            </h3>

            <p
              className="
                mt-0.5 flex items-center gap-1.5
                text-[11px] text-white/40
              "
            >
              <CircleDot
                size={11}
                className={saved ? "text-emerald-400" : "text-amber-400"}
              />

              {saved ? "Account saved" : "Not saved yet"}
            </p>
          </div>

          <IconButton label="Settings" onClick={onOpenSettings}>
            <Settings size={20} />
          </IconButton>

          <IconButton label="More options" onClick={onMoreOptions}>
            <MoreHorizontal size={21} />
          </IconButton>
        </div>
      </div>
    </aside>
  );
}
