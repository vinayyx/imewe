import { useState } from "react";
import FilterSection from "../components/Meet/FilterSection";
import ChatCard from "../components/Meet/ChatCard";
import MatchLoading from "../components/Loading/MatchLoading";
import ChatRoom from "../components/Meet/ChatRoom";

export default function Meet() {
  const [view, setView] = useState("home"); // "home" | "searching" | "chat"

  if (view !== "home") {
    return (
      <div className="flex h-full min-h-0 w-full flex-col  ">
        {view === "searching" ? (
          <MatchLoading onCancel={() => setView("home")} />
        ) : (
          <ChatRoom
            onEnd={() => setView("home")}
            onSkip={() => setView("searching")}
          />
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col  p-1 md:p-3">
      <div className="min-h-0 flex-1 overflow-y-auto rounded-[22px] bg-[#303135]">
        {/* max-w: badi screen pe content faila hua na lage */}
        <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col gap-3 p-3 sm:gap-4 sm:p-5 lg:p-6">
          <header className="px-1">
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
              Meet someone new
            </h1>
            <p className="mt-1 text-sm text-gray-400 lg:text-base [@media(max-height:700px)]:hidden">
              Pick how you want to meet. Who you meet is up to you.
            </p>
          </header>

          <FilterSection />

          {/* Card bachi hui jagah leta hai, par 520px se lamba nahi hota */}
          <div className="flex h-full flex-1 flex-col">
            <ChatCard onStart={() => setView("searching")} />
          </div>
        </div>
      </div>
    </div>
  );
}