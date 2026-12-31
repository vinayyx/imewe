import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, Mail, Rocket, CheckCircle2, LoaderCircle, ShieldCheck } from "lucide-react";
import CircleTexture from "./CircleTexture";

const POINTS = [
  "We’re building and testing it right now",
  "Smooth and safe before it goes live",
  "Register and we’ll inform you at launch",
];

const primary =
  "min-h-12 w-full shrink-0 touch-manipulation rounded-2xl bg-[#5865f2] px-4 font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform duration-100 active:scale-[0.98] disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

function RegisterForm({ feature, onRegister }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "done" | "error"

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await onRegister(email.trim(), feature);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div role="status" className="flex items-center gap-3 rounded-2xl bg-black/30 p-4">
        <CheckCircle2 className="size-8 shrink-0 text-emerald-400" aria-hidden="true" />
        <div className="min-w-0">
          <p className="font-extrabold">You’re registered!</p>
          <p className="break-all text-sm text-white/60">We’ll inform you at {email}.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <label className="flex items-center gap-3 rounded-2xl border-2 border-transparent bg-black/30 px-4 focus-within:border-[#5865f2]">
        <Mail className="size-5 shrink-0 text-white/50" aria-hidden="true" />
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          aria-label="Email"
          className="h-12 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-white/40"
        />
      </label>
      {status === "error" && (
        <p role="alert" className="text-center text-sm font-semibold text-rose-300">
          Couldn’t register. Please try again.
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className={primary}>
        <span className="flex items-center justify-center gap-2">
          {status === "sending" && <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />}
          {status === "sending" ? "Registering…" : "Register yourself"}
        </span>
      </button>
    </form>
  );
}

function Card({ title, description, buttonLabel, onClose, onRegister }) {
  return (
    <div className="relative flex max-h-[calc(100dvh-16px)] w-full max-w-md flex-col gap-3 overflow-y-auto overscroll-contain rounded-[2rem] border border-white/20 bg-[#2b2c31]/95 p-3 text-left font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui,sans-serif] text-white shadow-[0_8px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] sm:p-5">
      {/* Banner */}
      <div className="relative isolate shrink-0 overflow-hidden rounded-3xl border border-white/20 p-4 sm:p-5">
        <CircleTexture size="sm" />
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/20 active:scale-95">
            <X className="size-5" aria-hidden="true" />
          </button>
        )}
        <h2 className="pr-12 text-2xl font-extrabold uppercase italic sm:text-3xl">
          Coming soon
        </h2>
        <div className="mt-5 flex items-end justify-between gap-3 [@media(max-height:600px)]:mt-2">
          <span className="min-w-0 truncate rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold sm:text-sm">
            {title}
          </span>
          <div className="flex shrink-0 flex-col items-center gap-1 [@media(max-height:600px)]:hidden">
            <span className="rounded-xl bg-white px-2.5 py-1 text-xs font-extrabold italic text-[#2e1065]">
              soon!
            </span>
            <span className="grid size-16 place-items-center rounded-full border-4 border-white bg-[#0f766e] sm:size-20">
              <Rocket className="size-7 sm:size-9" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>

      <p className="px-1 text-sm leading-relaxed text-white/80 sm:text-base">{description}</p>

      <RegisterForm key={title} feature={title} onRegister={onRegister} />

      <ul className="space-y-2 px-1 text-sm text-white/85">
        {POINTS.map((point) => (
          <li key={point} className="flex gap-3">
            <span className="text-amber-300" aria-hidden="true">✦</span>
            {point}
          </li>
        ))}
      </ul>

      <p className="flex gap-2 px-1 text-xs leading-relaxed text-white/50">
        <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
        We’ll only use your email to tell you about this feature.
      </p>

      {onClose && (
        <button type="button" onClick={onClose} className="min-h-10 shrink-0 text-sm font-bold text-white/55">
          {buttonLabel}
        </button>
      )}
    </div>
  );
}

// popup = true: button click par khulne wala. Warna poore page ki jagah.
export default function ComingSoon({
  title = "New feature",
  description = "This feature isn’t live yet. Add your email and we’ll let you know when it is.",
  buttonLabel = "Not now",
  popup = false,
  open = false,
  onClose,
  // Demo: email kahin save nahi hota. Asli API yahan se pass karo
  onRegister = async () => {},
}) {
  useEffect(() => {
    if (!popup || !open) return;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [popup, open, onClose]);

  useEffect(() => {
    if (!popup || !open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [popup, open]);

  const card = { title, description, buttonLabel, onRegister };

  if (!popup) {
    return (
      <div className="flex h-full min-h-0 w-full flex-1 overflow-y-auto p-2 sm:p-4">
        <div className="m-auto flex w-full justify-center">
          <Card {...card} />
        </div>
      </div>
    );
  }

  if (!open) return null;

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`${title}: coming soon`} className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden="true" />
      <div className="relative flex w-full justify-center">
        <Card {...card} onClose={onClose} />
      </div>
    </div>,
    document.body
  );
}