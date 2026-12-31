import { NavLink, useLocation } from "react-router-dom";

import {
  MessageCircle,
  Play,
  Link as LinkIcon,
  MessagesSquare,
  Users,
  Bell,
  Clock,
  Trophy,
  Heart,
  ShoppingBag,
} from "lucide-react";
import ComingSoon from "../Common/ComingSoon";
import { useState } from "react";

const navigation = [
  { icon: MessageCircle, path: "/", label: "Messages" },
  { icon: Play, path: "/app", label: "Meet" },
  { icon: LinkIcon, path: "/app/refer", label: "Refer a Friend" },
  { icon: MessagesSquare, path: "/app/chat", label: "DMs" , soon: true },
  { icon: Users, path: "/app/friends", label: "Friends" , soon: true },
  { icon: Heart, path: "/app/dating", label: "Swipe", soon: true },
  { icon: Bell, path: "/app/settings", label: "Notifications" , soon: true },
  { icon: Clock, path: "/app/chat", label: "History" , soon: true },
  { icon: Trophy, path: "/app/rooms", label: "Rooms" , soon: true },
  { icon: ShoppingBag, path: "/app/profile", label: "Store"  , soon: true },
];

const matches = (pathname, path) =>
  path === "/app"
    ? pathname === "/app"
    : pathname === path || pathname.startsWith(path + "/");

export default function DesktopNavigation() {
  const { pathname } = useLocation();

  const activeIndex = navigation.findIndex((item) =>
    matches(pathname, item.path),
  );

  const [feature, setFeature] = useState(null);

  return (
    <aside
      className="flex h-full w-[64px] shrink-0 flex-col
      border-r border-white/[0.05] bg-[#1c1c20]"
    >
      <nav
        aria-label="Main navigation"
        className="flex h-full flex-col items-center gap-2
          overflow-y-auto py-4
          [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {navigation.map((item, index) => {
          const Icon = item.icon;
          const active = index === activeIndex;

          return (
            <NavLink
              key={`${item.label}-${index}`}
              to={item.path}
              title={item.label}
              aria-label={item.label}
              onClick={(e) => {
                if (!item.soon) return;
                e.preventDefault(); // page change roko
                setFeature(item.label);
              }}
              aria-current={active ? "page" : undefined}
              className={`group relative grid size-11 shrink-0
                place-items-center rounded-xl
                transition-all duration-200
                focus:outline-none focus-visible:ring-2
                focus-visible:ring-purple-400
                ${
                  active
                    ? "bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-900/30"
                    : "text-white/70 hover:bg-white/[0.08] hover:text-white"
                }`}
            >
              {/* Active indicator */}
              <span
                className={`absolute -left-[9px] top-1/2
                  h-6 w-[3px] -translate-y-1/2 rounded-r-full
                  bg-purple-400 transition-all duration-200
                  ${active ? "opacity-100" : "opacity-0"}`}
              />

              <Icon
                size={21}
                strokeWidth={2.2}
                fill={active ? "white" : "none"}
                className={`transition-transform duration-200
                  ${active ? "scale-105" : "group-hover:scale-110"}`}
              />
            </NavLink>
          );
        })}
      </nav>
      <ComingSoon
        popup
        open={feature !== null}
        title={feature}
        onClose={() => setFeature(null)}
      />
    </aside>
  );
}
