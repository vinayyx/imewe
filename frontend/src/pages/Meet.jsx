import { useState } from "react";
import FilterSection from "../components/Meet/FilterSection";
import ChatCard from "../components/Meet/ChatCard";
import MatchLoading from "../components/Loading/MatchLoading";
import ChatRoom from "../components/Meet/ChatRoom";

export default function Meet() {
  const [searching, setSearching] = useState(false);
  const [inChatRoom, setInChatRoom] = useState(true);

  if (searching) {
    return (
      <div className="flex h-full min-h-0 w-full flex-col overflow-hidden">
        <MatchLoading
          onCancel={() => {
            setSearching(false);
            setInChatRoom(false);
          }}
        />
      </div>
    );
  }

  if (inChatRoom) {
    return (
      <div className="flex h-full min-h-0 w-full flex-col overflow-hidden">
        <ChatRoom
          onEnd={() => setInChatRoom(false)}
          onSkip={() => setSearching(true)}
        />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col">

      {/* Header */}
      <div className="mb-5 shrink-0 md:mb-7">
        <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
          Meet someone new
        </h1>

        <p className="mt-2 hidden text-sm text-gray-400 md:block lg:text-base">
          Pick how you want to meet. Who you meet is up to you.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-2 shrink-0">
        <FilterSection />
      </div>

      {/* Chat Card - Remaining Height */}
      <div className="mt-4 flex min-h-0 min-w-0 flex-1 flex-col md:mt-5">
        <ChatCard />
      </div>

    </div>
  );
}