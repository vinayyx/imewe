import { useState } from "react";
import { Check, Coins, Copy, Gift, Share2, Send, UserPlus, Users, Link2 } from "lucide-react";
import CircleTexture from "../components/Common/CircleTexture";

const REWARD = 100;

const STEPS = [
  { Icon: Send, title: "Share your link", text: "Send it to a friend on any app." },
  { Icon: UserPlus, title: "Friend joins", text: "They sign up using your link." },
  { Icon: Coins, title: "You get coins", text: `${REWARD} free coins land in your account.` },
];

const card =
  "rounded-3xl border border-white/10 bg-white/[0.05] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] sm:p-5";
const press =
  "touch-manipulation transition-transform duration-100 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

// joined: number of successful referrals, from your backend
export default function Refer({ username = "EmeraldDuck7831", joined = 0 }) {
  const [status, setStatus] = useState(""); // "" | "copied" | "failed"
  const link = `${window.location.origin}/?ref=${encodeURIComponent(username)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus(""), 2500);
  };

  const share = async () => {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title: "Join me and meet new people", url: link });
    } catch {
      // user closed the share sheet
    }
  };

  const stats = [
    { Icon: Users, label: "Friends joined", value: joined, tone: "bg-sky-500/20 text-sky-300" },
    { Icon: Coins, label: "Coins earned", value: joined * REWARD, tone: "bg-amber-400/20 text-amber-300" },
  ];

  return (
    
      <div className="h-full overflow-y-auto rounded-[22px] bg-[#303135] text-white [container-type:inline-size]">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-3 sm:p-5 lg:p-8">
          {/* Hero */}
          <header className="relative isolate overflow-hidden rounded-[28px] border border-white/20 px-5 py-8 text-center sm:py-12">
            <CircleTexture  />
            <span className="mx-auto grid size-16 place-items-center rounded-3xl border border-white/25 bg-white/15 sm:size-20">
              <Gift className="size-8 sm:size-10" aria-hidden="true" />
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Refer &amp; Earn
            </h1>
            <p className="mx-auto mt-2 max-w-sm text-sm text-white/90 sm:text-base">
              Invite your friends and get free coins every time one of them joins.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-black/25 px-4 py-2 text-sm font-bold">
              <Coins className="size-4 text-amber-300" aria-hidden="true" />
              {REWARD} coins per friend
            </span>
          </header>

          <div className="grid grid-cols-1 gap-4 [@container(min-width:760px)]:grid-cols-5">
            {/* Link + stats */}
            <div className="flex min-w-0 flex-col gap-4 [@container(min-width:760px)]:col-span-3">
              <section className={card}>
                <h2 className="font-bold">Your invite link</h2>
                <label className="mt-3 flex items-center gap-3 rounded-2xl border border-dashed border-white/25 bg-black/25 px-4">
                  <Link2 className="size-4 shrink-0 text-white/50" aria-hidden="true" />
                  <input
                    readOnly
                    value={link}
                    onFocus={(e) => e.target.select()}
                    aria-label="Invite link"
                    className="h-12 w-full min-w-0 truncate bg-transparent text-sm text-white/80 outline-none"
                  />
                </label>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button type="button" onClick={copy} className={`flex h-12 items-center justify-center gap-2 rounded-2xl bg-white text-sm font-bold text-[#4c1d95] ${press}`}>
                    {status === "copied" ? <Check size={18} /> : <Copy size={18} />}
                    {status === "copied" ? "Copied!" : "Copy link"}
                  </button>
                  <button type="button" onClick={share} className={`flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#5865f2] text-sm font-bold ${press}`}>
                    <Share2 size={18} />
                    Share
                  </button>
                </div>
                {status === "failed" && (
                  <p role="alert" className="mt-2 text-xs text-rose-300">
                    Couldn’t copy. Please select the link and copy it manually.
                  </p>
                )}
              </section>

              <section className="grid grid-cols-2 gap-3">
                {stats.map(({ Icon, label, value, tone }) => (
                  <div key={label} className={card}>
                    <span className={`grid size-10 place-items-center rounded-2xl ${tone}`}>
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <p className="mt-3 text-3xl font-extrabold">{value}</p>
                    <p className="text-xs text-white/55">{label}</p>
                  </div>
                ))}
              </section>
            </div>

            {/* Steps */}
            <section className={`${card} min-w-0 [@container(min-width:760px)]:col-span-2`}>
              <h2 className="font-bold">How it works</h2>
              <ol className="mt-4">
                {STEPS.map(({ Icon, title, text }, i) => (
                  <li key={title} className="relative flex gap-3 pb-6 last:pb-0">
                    {i < STEPS.length - 1 && (
                      <span className="absolute bottom-1 left-5 top-11 w-px bg-white/15" aria-hidden="true" />
                    )}
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#5865f2]">
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold">{title}</h3>
                      <p className="mt-0.5 text-sm text-white/55">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    
  );
}