import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, Users, Shuffle } from "lucide-react";
import FriendsList from "../components/Common/FriendsList";
import useFriends, { removeFriend } from "../components/Common/useFriends";
import ComingSoon from "../components/Common/ComingSoon";

const press =
  "touch-manipulation transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

export default function Friends({
  onMessage,
  onAddFriend,
  onRequests,
  onRandomChat,
}) {
  const friends = useFriends();
  const navigate = useNavigate();
  const noneOnline = !friends.some((f) => f.online);

  const openChat = (friend) =>
    onMessage ? onMessage(friend) : navigate("/app/chat");
  const addFriend = () => (onAddFriend ? onAddFriend() : navigate("/app/meet"));
  const randomChat = () =>
    onRandomChat ? onRandomChat() : navigate("/app/meet");

  return (
   
    <div className="flex h-full min-h-0 w-full flex-col  bg-[#303135] text-white">
      <div className="mx-auto flex min-h-0 w-full  flex-1 flex-col">
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 px-4 pb-3 pt-5 md:px-6">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Friends
          </h1>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRequests}
              aria-label="Friend requests"
              className={`grid size-11 place-items-center rounded-xl bg-white/[0.07] text-white/70 hover:bg-white/10 ${press}`}
            >
              <Users size={19} />
            </button>
            <button
              type="button"
              onClick={addFriend}
              className={`flex h-11 items-center gap-2 rounded-xl bg-[#5865f2] px-4 text-sm font-bold hover:bg-[#6975ff] ${press}`}
            >
              <UserPlus size={18} />
              Add friend
            </button>
          </div>
        </header>

        {/* Koi online nahi: popup nahi, list ke upar banner */}
        {noneOnline && friends.length > 0 && (
          <div className="mx-4 mb-3 flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#5865f2]/20 p-4 md:mx-6">
            <p className="text-sm font-bold">
              Your friends are not online right now
            </p>
            <button
              type="button"
              onClick={randomChat}
              className={`flex w-full items-center justify-center gap-2 rounded-xl bg-[#5865f2] px-4 py-3 text-sm font-bold sm:w-auto ${press}`}
            >
              <Shuffle size={17} />
              Start a random chat
            </button>
          </div>
        )}

        <main className="min-h-0 flex-1  overflow-y-auto px-2 pb-4 md:px-4">
          {friends.length > 0 ? (
            <FriendsList
              friends={friends}
              onOpen={openChat}
              onRemove={(id) =>
                setFriends((prev) => prev.filter((f) => f.id !== id))
              }
            />
          ) : (
            <div className="flex flex-col items-center px-4 py-16 text-center">
              <h2 className="text-lg font-bold">No friends yet</h2>
              <p className="mt-2 text-sm text-white/45">
                Meet new people and add them to your friends list.
              </p>
              <button
                type="button"
                onClick={randomChat}
                className={`mt-5 rounded-xl bg-[#5865f2] px-5 py-3 text-sm font-bold ${press}`}
              >
                Start a random chat
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
