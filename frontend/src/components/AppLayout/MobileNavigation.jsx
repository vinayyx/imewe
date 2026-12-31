import { NavLink } from "react-router-dom";
import {
  Play,
  MessagesSquare,
  Users,
  Hash,
  UserCircle,
  Heart,
} from "lucide-react";
import ComingSoon from "../Common/ComingSoon";
import { useState } from "react";

const items = [
  { icon: Play, label: "Meet", path: "/app" },
  { icon: MessagesSquare, label: "DMs", path: "/app/phone-dms", soon: true },
  { icon: Users, label: "Friends", path: "/app/friends", soon: true },
  { icon: Heart, label: "Swipe", path: "/app/swipe", soon: true },
  { icon: Hash, label: "Rooms", path: "/app/rooms", soon: true },
  { icon: UserCircle, label: "You", path: "/app/profile", soon: true },
];

export default function MobileNavigation() {
  const [feature, setFeature] = useState(null);

  return (
    <>
      <nav
        className="
        fixed bottom-3 left-3 right-3 z-49
        flex h-[68px] items-center justify-around
        rounded-[24px]
        border border-white/[0.18]
        bg-[#292630]/75
        px-1.5
        shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.12)]
        backdrop-blur-2xl
        backdrop-saturate-200
        supports-[backdrop-filter]:bg-[#292630]/60
      "
        style={{
          WebkitBackdropFilter: "blur(24px) saturate(200%)",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.path === "/app"}
              onClick={(e) => {
                if (!item.soon) return;
                e.preventDefault(); // page change roko
                setFeature(item.label);
              }}
              className={({ isActive }) => `
              group relative flex h-[54px] min-w-0 flex-1
              flex-col items-center justify-center gap-1
              rounded-2xl transition-all duration-300 ease-out
              ${isActive ? "text-white" : "text-white/50"}
            `}
            >
              {({ isActive }) => (
                <>
                  {/* Animated glass background */}
                  <span
                    className={`
                    absolute inset-x-1 inset-y-0.5
                    rounded-2xl border
                    transition-all duration-300 ease-out
                    ${
                      isActive
                        ? "scale-100 border-white/20 bg-white/[0.13] opacity-100 shadow-[inset_0_1px_2px_rgba(255,255,255,0.15),0_2px_12px_rgba(139,92,246,0.12)]"
                        : "scale-90 border-transparent bg-transparent opacity-0"
                    }
                  `}
                  />

                  {/* Icon */}
                  <Icon
                    size={21}
                    strokeWidth={isActive ? 2.4 : 1.9}
                    className={`
                    relative z-10 transition-all duration-300
                    ${
                      isActive
                        ? "scale-110 text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.3)]"
                        : "group-hover:scale-110 group-hover:text-white"
                    }
                  `}
                  />

                  {/* Label */}
                  <span
                    className={`
                    relative z-10 text-[10px] font-medium
                    transition-all duration-300
                    ${isActive ? "text-white" : "text-white/50"}
                  `}
                  >
                    {item.label}
                  </span>

                  {/* Active indicator */}
                  <span
                    className={`
                    absolute -bottom-0.5 h-[3px] w-4
                    rounded-full bg-purple-300
                    shadow-[0_0_8px_rgba(192,132,252,0.8)]
                    transition-all duration-300
                    ${isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"}
                  `}
                  />
                </>
              )}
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
    </>
  );
}
