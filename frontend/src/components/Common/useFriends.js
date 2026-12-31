import { useSyncExternalStore } from "react";

// Friends ka data sirf yahin hai: page aur sidebar dono yahi padhte hain
let friends = [
  { id: 1, name: "SereneHamster1021", avatar: "🐹", online: true, lastMessage: "kal milte hain phir", time: "2m", unread: 2 },
  { id: 2, name: "QuaintPenguin7540", avatar: "🐧", online: true, lastMessage: "You: haha sahi hai", time: "18m" },
  { id: 3, name: "BubblyHedgehog2449", avatar: "🦔", online: true, lastMessage: "tu kahan se hai?", time: "1h", unread: 1 },
  { id: 4, name: "SilentFox1092", avatar: "🦊", online: false, lastMessage: "You: good night", time: "1d" },
  { id: 5, name: "CosmicPanda5581", avatar: "🐼", online: false, lastMessage: "bye 👋", time: "3d" },
  { id: 6, name: "LuckyOtter3307", avatar: "🦦", online: false },
];

const listeners = new Set();

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getFriends = () => friends;

// Backend se data aaye to setFriends(data) call karna
export function setFriends(next) {
  friends = next;
  listeners.forEach((listener) => listener());
}

export function removeFriend(id) {
  setFriends(friends.filter((f) => f.id !== id));
}

export default function useFriends() {
  return useSyncExternalStore(subscribe, getFriends);
}