import { useEffect, useRef, useState } from "react";
import {
  UserPlus, Flag, SkipForward, ChevronRight, ChevronDown, Shuffle, Send,
  Pencil, ArrowLeftRight, Moon, Gamepad2, HelpCircle, Contact, Smile,
  Gift, ImagePlay, ArrowUp, MessageCircle,
} from "lucide-react";
import Openers from "./Openers";



const EMOJIS = ["😀", "😂", "😍", "😎", "🥳", "😢", "👍", "👋", "🔥", "❤️"];

const press =
  "touch-manipulation select-none transition active:scale-95 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b94ff]";


// container query: chat box ki width ke hisaab se size badalta hai
const tool = `grid h-9 w-8 shrink-0 place-items-center rounded-xl text-white/60 hover:bg-white/10 hover:text-white [@container(min-width:420px)]:w-10 ${press}`;
const headBtn = `flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl text-[13px] font-bold [@container(min-width:420px)]:h-10 ${press}`;

function Tool({ label, Icon, className = "", ...rest }) {
  return (
    <button type="button" aria-label={label} title={label} className={`${tool} ${className}`} {...rest}>
      <Icon size={19} aria-hidden="true" />
    </button>
  );
}

export default function ChatRoom({
  name = "QuaintPenguin7540",
  avatar = "👽",
  story = "",
  initialMessages = [],
  onSend, onAddFriend, onReport, onEnd, onSkip, onStory,
  onProfile, onGift, onImage, onGame,
  className = "",
}) {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const listRef = useRef(null);
  const rowRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages]);

  const send = (value) => {
    const text = value.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: `${Date.now()}-${prev.length}`, text, mine: true }]);
    onSend?.(text);
  };

  const submit = () => {
    send(draft);
    setDraft("");
    setShowEmoji(false);
  };

  const edit = (text) => {
    setDraft(text);
    inputRef.current?.focus();
  };

  const shuffle = () => {
    setOpeners((prev) => [...prev].sort(() => Math.random() - 0.5));
    rowRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  return (
    <section
      className={`relative flex h-full min-h-0 w-full  min-w-0 flex-1 flex-col overflow-hidden  text-white [container-type:inline-size] md:rounded-2xl ${className}`}
    >
      {/* Header */}
      <header className="flex shrink-0 items-center gap-1.5 border-b border-white/10 px-2 py-2 [@container(min-width:420px)]:gap-2.5 [@container(min-width:420px)]:px-4 [@container(min-width:420px)]:py-3">
        <button
          type="button"
          onClick={onProfile}
          aria-label="View profile"
          className={`grid size-9 shrink-0 place-items-center rounded-full bg-orange-500 text-lg [@container(min-width:420px)]:size-11 [@container(min-width:420px)]:text-2xl ${press}`}
        >
          {avatar}
        </button>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-bold [@container(min-width:420px)]:text-base">{name}</h2>
          
        </div>
        <button type="button" aria-label="Add friend" onClick={onAddFriend} className={`${headBtn} w-9 bg-white/[0.07] hover:bg-white/[0.12] [@container(min-width:360px)]:w-auto [@container(min-width:360px)]:px-3`}>
          <UserPlus size={17} />
          <span className="hidden [@container(min-width:360px)]:inline">Add<span className="hidden [@container(min-width:520px)]:inline"> Friend</span></span>
        </button>
        <button type="button" aria-label="Report" onClick={onReport} className={`${headBtn} w-8 text-white/50 hover:bg-red-500/15 hover:text-red-400`}>
          <Flag size={17} />
        </button>
        <button type="button" onClick={onEnd} className={`${headBtn} bg-white/[0.07] px-3 hover:bg-white/[0.12]`}>
          End
        </button>
        <button type="button" aria-label="Skip" onClick={onSkip} className={`${headBtn} w-9 bg-[#5865f2] hover:bg-[#4752e0] [@container(min-width:320px)]:w-auto [@container(min-width:320px)]:px-3`}>
          <SkipForward size={16} />
          <span className="hidden [@container(min-width:320px)]:inline">Skip</span>
        </button>
      </header>

      {/* Messages */}
      <div ref={listRef} aria-live="polite" onClick={() => setShowEmoji(false)} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="flex min-h-full w-full flex-col justify-end gap-2 px-3 py-4">
          {story && (
            <button type="button" onClick={onStory} className={`relative mb-2 flex w-full shrink-0 items-center gap-2.5 overflow-hidden rounded-2xl bg-[#2b2d31] py-3.5 pl-5 pr-3 text-left hover:bg-[#27292d] ${press}`}>
              <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-400 to-purple-500" />
              <MessageCircle size={16} className="shrink-0 text-amber-400" />
              <span className="shrink-0 text-xs font-extrabold uppercase text-amber-400">Story</span>
              <span className="min-w-0 flex-1 truncate text-sm">{story}</span>
              <ChevronRight size={16} className="shrink-0 text-white/40" />
            </button>
          )}
          {messages.length === 0 && (
            <p className="text-center text-xs text-white/40">Say hi! 👋 Start the conversation</p>
          )}
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.mine ? "justify-end" : "justify-start"}`}>
              <p className={`max-w-[82%] whitespace-pre-wrap break-words rounded-[20px] px-4 py-2 text-[15px] leading-relaxed ${m.mine ? "rounded-br-md bg-[#5865f2]" : "rounded-bl-md bg-white/[0.08]"}`}>
                {m.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Openers (chhoti height par chhup jaate hain) */}
      <Openers />

      {/* Composer */}
      <div className="relative w-full shrink-0 px-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] pt-1">
        {showEmoji && (
          <div className="absolute bottom-full right-2 mb-2 grid grid-cols-5 gap-1 rounded-2xl border border-white/10 bg-[#1e1f22] p-2 shadow-2xl">
            {EMOJIS.map((e) => (
              <button key={e} type="button" onClick={() => edit(draft + e)} className={`grid size-10 place-items-center rounded-xl text-xl hover:bg-white/10 ${press}`}>
                {e}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center rounded-2xl bg-[#1e1f22] p-1 ring-1 ring-white/10 focus-within:ring-2 focus-within:ring-[#5865f2] [@container(min-width:640px)]:p-2.5">
          <Tool label="Share profile" Icon={Contact} onClick={onProfile} />
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && submit()}
            enterKeyHint="send"
            aria-label="Message"
            placeholder={`Message ${name}...`}
            className="h-10 min-w-0 flex-1 bg-transparent px-1.5 text-base outline-none placeholder:text-white/35"
          />
          <Tool label="Emoji" Icon={Smile} onClick={() => setShowEmoji((v) => !v)} />
          <Tool label="Gift" Icon={Gift} onClick={onGift} />
          <Tool label="Image" Icon={ImagePlay} onClick={onImage} />
          <Tool label="Games" Icon={Gamepad2} onClick={onGame} />
          <button type="button" aria-label="Send" onClick={submit} disabled={!draft.trim()} className={`ml-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-[#5865f2] disabled:opacity-40 ${press}`}>
            <ArrowUp size={19} />
          </button>
        </div>
      </div>
    </section>
  );
}