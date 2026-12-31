import { useEffect, useRef, useState } from "react";
import {
  X,
  Monitor,
  Mail,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  MailCheck,
  LoaderCircle,
} from "lucide-react";
import CircleTexture from "./../Common/CircleTexture";

const LENGTH = 6;
const WAIT = 30; // resend se pehle seconds

const primary =
  "min-h-12 w-full shrink-0 touch-manipulation rounded-2xl bg-[#5865f2] px-4 font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform duration-100 active:scale-[0.98] disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";
const link =
  "font-bold text-[#a78bfa] hover:underline disabled:text-white/40 disabled:no-underline";

// open false ho to unmount, taaki har baar fresh shuru ho
export default function LoginModal({ open = false, ...props }) {
  return open ? <Modal {...props} /> : null;
}

function Modal({
  onClose,
  username = "EmeraldDuck7831",
  onChangeName,
  // Demo defaults: apne backend ke functions pass karo, galti par Error throw karo
  onSendCode = async () => {},
  onVerify = async () => {},
}) {
  const [step, setStep] = useState("email"); // "email" | "otp" | "done"
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(0);
  const boxRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeRef.current?.();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    boxRef.current?.focus();
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds]);

  // Loading aur error dono ek jagah
  const run = async (task) => {
    setBusy(true);
    setError("");
    try {
      await task();
    } catch (err) {
      setError(err?.message || "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const sendCode = (e) => {
    e?.preventDefault();
    run(async () => {
      await onSendCode(email.trim(), { isLogin });
      setCode("");
      setSeconds(WAIT);
      setStep("otp");
    });
  };

  const verify = (value) => {
    if (busy || value.length !== LENGTH) return;
    run(async () => {
      await onVerify(email.trim(), value, { isLogin });
      setStep("done");
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden p-2 sm:p-4">
      <div
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-label={isLogin ? "Log in" : "Keep your account"}
        tabIndex={-1}
        className="
  relative flex w-full max-w-md flex-col gap-3
  max-h-[calc(100dvh-16px)]
  overflow-hidden
  rounded-[2rem] border border-white/20
  bg-[#2b2c31]/85
  p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]
  font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui,sans-serif]
  text-white
  shadow-[0_8px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)]
  backdrop-blur-lg focus:outline-none
  sm:p-5
"
      >
        {/* Banner */}
        <div className="relative isolate shrink-0 overflow-hidden rounded-3xl border border-white/20 p-4 sm:p-5">
          <CircleTexture size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-white/20 active:scale-95"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          <h2 className="relative pr-12 text-2xl font-extrabold uppercase italic sm:text-3xl">
            {isLogin ? "Welcome back" : "Make it yours"}
          </h2>
          <div className="relative mt-5 flex items-end justify-between gap-3 [@media(max-height:600px)]:mt-2">
            <span className="flex min-w-0 items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold sm:text-sm">
              <Monitor className="size-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Only in this browser</span>
            </span>
            <div className="flex shrink-0 flex-col items-center gap-1 [@media(max-height:600px)]:hidden">
              <span className="rounded-xl bg-white px-2.5 py-1 text-xs font-extrabold italic text-[#2e1065]">
                keep me!
              </span>
              <span
                className="grid size-16 place-items-center rounded-full border-4 border-white bg-[#0f766e] text-3xl sm:size-20 sm:text-4xl"
                aria-hidden="true"
              >
                👾
              </span>
            </div>
          </div>
        </div>

        {step === "email" && (
          <>
            <p className="px-1 text-sm leading-relaxed text-white/80 sm:text-base">
              {isLogin
                ? "Enter your email and we’ll send you a login code."
                : "Right now your account lives only in this browser. Add your email to keep it, on any phone or computer."}
            </p>

            {!isLogin && (
              <div className="flex items-center gap-3 rounded-2xl bg-black/30 px-4 py-3">
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-[#0f766e]"
                  aria-hidden="true"
                >
                  👾
                </span>
                <span className="text-sm font-bold">Name</span>
                <span className="min-w-0 flex-1 truncate text-sm text-white/50">
                  @{username}
                </span>
                <button
                  type="button"
                  onClick={onChangeName}
                  className={`text-sm ${link}`}
                >
                  Change
                </button>
              </div>
            )}

            <form onSubmit={sendCode} className="flex flex-col gap-3">
              <label className="flex items-center gap-3 rounded-2xl border-2 border-transparent bg-black/30 px-4 focus-within:border-[#5865f2]">
                <Mail
                  className="size-5 shrink-0 text-white/50"
                  aria-hidden="true"
                />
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
              <button type="submit" disabled={busy} className={primary}>
                {busy
                  ? "Sending code…"
                  : isLogin
                    ? "Send login code"
                    : "Keep my account"}
              </button>
            </form>
          </>
        )}

        {step === "otp" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              verify(code);
            }}
            className="flex flex-col gap-4 px-1 pb-1"
          >
            <button
              type="button"
              onClick={() => {
                setStep("email");
                setError("");
              }}
              className="flex min-h-9 items-center gap-1.5 self-start text-sm font-bold text-white/60 hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back
            </button>

            <div className="flex flex-col items-center gap-2 text-center">
              <span className="grid size-14 place-items-center rounded-2xl border border-white/15 bg-[#5865f2]/25 [@media(max-height:600px)]:hidden">
                <MailCheck
                  className="size-7 text-[#c7d2fe]"
                  aria-hidden="true"
                />
              </span>
              <h3 className="text-xl font-extrabold">Check your email</h3>
              <p className="text-sm text-white/65">
                We sent a {LENGTH}-digit code to
                <b className="block break-all text-white">{email}</b>
              </p>
            </div>

            {/* Ek hi input, 6 box sirf dikhne ke liye: paste aur autofill chalta hai */}
            <div className="group relative mx-auto grid w-full max-w-sm grid-cols-6 gap-1.5 sm:gap-2.5">
              {Array.from({ length: LENGTH }, (_, i) => {
                let tone = "border-white/10 bg-black/30";
                if (code[i]) tone = "border-white/35 bg-white/10";
                if (i === code.length)
                  tone +=
                    " group-focus-within:border-[#818cf8] group-focus-within:ring-4 group-focus-within:ring-[#5865f2]/30";
                if (error) tone = "border-rose-400/70 bg-rose-500/10";

                return (
                  <span
                    key={i}
                    aria-hidden="true"
                    className={`grid h-12 place-items-center rounded-xl border-2 text-xl font-extrabold transition-colors duration-100 sm:h-14 sm:rounded-2xl sm:text-2xl ${tone}`}
                  >
                    {code[i]}
                    {i === code.length && (
                      <span className="hidden h-6 w-0.5 animate-pulse rounded bg-white group-focus-within:block" />
                    )}
                  </span>
                );
              })}
              <input
                autoFocus
                value={code}
                readOnly={busy}
                onChange={(e) => {
                  const value = e.target.value
                    .replace(/\D/g, "")
                    .slice(0, LENGTH);
                  setCode(value);
                  setError("");
                  verify(value); // 6 digit hote hi apne aap verify
                }}
                inputMode="numeric"
                autoComplete="one-time-code"
                aria-label="Verification code"
                aria-invalid={Boolean(error)}
                className="absolute inset-0 size-full text-base opacity-0"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="-mt-1 text-center text-sm font-semibold text-rose-300"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy || code.length !== LENGTH}
              className={primary}
            >
              <span className="flex items-center justify-center gap-2">
                {busy && (
                  <LoaderCircle
                    className="size-5 animate-spin"
                    aria-hidden="true"
                  />
                )}
                {busy ? "Please wait…" : "Verify and continue"}
              </span>
            </button>

            <div className="text-center text-sm text-white/60">
              <p>
                Didn’t get it?{" "}
                <button
                  type="button"
                  onClick={sendCode}
                  disabled={busy || seconds > 0}
                  className={link}
                >
                  {seconds > 0
                    ? `Resend in 0:${String(seconds).padStart(2, "0")}`
                    : "Resend code"}
                </button>
              </p>
              <p className="mt-1 text-xs text-white/40">
                Check your spam folder too.
              </p>
            </div>
          </form>
        )}

        {step === "done" && (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <CheckCircle2
              className="size-14 text-emerald-400"
              aria-hidden="true"
            />
            <p className="text-lg font-extrabold">
              {isLogin ? "You’re logged in" : "Your account is saved"}
            </p>
            <button type="button" onClick={onClose} className={primary}>
              Continue
            </button>
          </div>
        )}

        {error && step !== "otp" && (
          <p
            role="alert"
            className="text-center text-sm font-semibold text-rose-300"
          >
            {error}
          </p>
        )}

        {step === "email" && (
          <>
            {!isLogin && (
              <ul className="space-y-2 px-1 text-sm text-white/85">
                {[
                  "Back on any phone or computer",
                  "Pick your own name",
                  "Your profile at ome.gg/@you, with photos",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="text-amber-300" aria-hidden="true">
                      ✦
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            )}
            <p className="flex gap-2 px-1 text-xs leading-relaxed text-white/50">
              <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
              Private: your email is never shown to anyone. No password, we send
              you a code.
            </p>
            <p className="text-center text-sm text-white/55">
              {isLogin ? "New here? " : "Saved one before? "}
              <button
                type="button"
                onClick={() => {
                  setIsLogin((v) => !v);
                  setError("");
                }}
                className={link}
              >
                {isLogin ? "Keep this account" : "Log in"}
              </button>
            </p>
            <button
              type="button"
              onClick={onClose}
              className="min-h-10 shrink-0 text-sm font-bold text-white/55"
            >
              Not now
            </button>
          </>
        )}
      </div>
    </div>
  );
}
