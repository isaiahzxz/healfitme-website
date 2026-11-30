"use client";

import { track } from "@vercel/analytics";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { buildPlan, QUIZ, type QuizAnswers } from "@/lib/quiz";
import { HEARD_FROM } from "@/lib/waitlist-goals";

/** How long someone is on the site before the quiz appears. */
const DELAY_MS = 18_000;
/** Per visit (sessionStorage): set once the quiz has been shown, so it pops up at most once per visit. */
const SEEN_KEY = "hfm-quiz-seen";
/** Per visit: when this visit started, so the 18 seconds count from arrival, not from each page change. */
const VISIT_START_KEY = "hfm-visit-start";
export const JOINED_KEY = "hfm-joined";
/** Fire this on window to open the quiz from a button. */
export const OPEN_QUIZ_EVENT = "hfm:open-quiz";

const SKIP_PATHS = ["/privacy", "/terms"];

const PERKS = ["Early access on iPhone", "Founding-member perks", "First look at new features"];

type Step =
  | { kind: "intro" }
  | { kind: "question"; index: number }
  | { kind: "plan" }
  | { kind: "signup" }
  | { kind: "done"; name: string; duplicate: boolean };

/** localStorage lasts across visits; sessionStorage lasts for one visit (until the tab is closed). */
function readStore(key: string, area: "local" | "session" = "local") {
  try {
    return (area === "local" ? window.localStorage : window.sessionStorage).getItem(key);
  } catch {
    return null;
  }
}
function writeStore(key: string, value: string, area: "local" | "session" = "local") {
  try {
    (area === "local" ? window.localStorage : window.sessionStorage).setItem(key, value);
  } catch {
    // storage blocked (private mode): worst case the quiz shows again, which is fine
  }
}

export function QuizPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>({ kind: "intro" });
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const card = useRef<HTMLDivElement>(null);

  const show = useCallback((how: "timer" | "button") => {
    // Once per visit: after this the automatic pop-up waits for the next visit.
    writeStore(SEEN_KEY, "1", "session");
    setStep({ kind: "intro" });
    setAnswers({});
    setOpen(true);
    track("quiz_open", { how });
  }, []);

  // Open automatically once per visit, DELAY_MS after the visit started.
  useEffect(() => {
    if (SKIP_PATHS.some((p) => pathname.startsWith(p))) return;
    if (readStore(JOINED_KEY)) return;
    if (readStore(SEEN_KEY, "session")) return;

    let start = Number(readStore(VISIT_START_KEY, "session"));
    if (!start) {
      start = Date.now();
      writeStore(VISIT_START_KEY, String(start), "session");
    }

    let id = 0;
    const tryOpen = () => {
      // Already opened from a "Find my plan" button, or joined, while we were waiting.
      if (readStore(SEEN_KEY, "session") || readStore(JOINED_KEY)) return;
      // Don't interrupt someone who is typing in a form.
      const el = document.activeElement;
      if (el && ["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName)) {
        id = window.setTimeout(tryOpen, 5000);
        return;
      }
      show("timer");
    };
    id = window.setTimeout(tryOpen, Math.max(0, start + DELAY_MS - Date.now()));
    return () => window.clearTimeout(id);
  }, [pathname, show]);

  // Open from any "Get my plan" button.
  useEffect(() => {
    const onOpen = () => show("button");
    window.addEventListener(OPEN_QUIZ_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_QUIZ_EVENT, onOpen);
  }, [show]);

  const close = useCallback(() => setOpen(false), []);

  // Escape closes, the page behind doesn't scroll, focus moves into the card.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  useEffect(() => {
    if (open) card.current?.focus();
  }, [open, step]);

  if (!open) return null;

  function answer(id: string, value: string, index: number) {
    setAnswers((a) => ({ ...a, [id]: value }));
    window.setTimeout(() => {
      if (index + 1 < QUIZ.length) setStep({ kind: "question", index: index + 1 });
      else {
        setStep({ kind: "plan" });
        track("quiz_complete");
      }
    }, 220);
  }

  const wide = step.kind === "signup" || step.kind === "done";

  return (
    <div
      className="quiz-overlay fixed inset-0 z-[70] flex items-end justify-center bg-[rgba(20,22,28,0.45)] p-0 backdrop-blur-xl sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        ref={card}
        role="dialog"
        aria-modal="true"
        aria-label="Get your recovery plan"
        tabIndex={-1}
        className={`quiz-card relative max-h-[94svh] w-full overflow-y-auto rounded-t-[32px] bg-[#f3f3f3] text-ink shadow-[0_40px_120px_-30px_rgba(0,0,0,0.6)] outline-none focus:outline-none focus-visible:outline-none sm:rounded-[36px] ${
          wide ? "sm:max-w-[600px]" : "sm:max-w-[560px]"
        }`}
      >
        {/* Soft peach and lavender glow at the bottom, like future.co */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-[radial-gradient(55%_70%_at_20%_100%,rgba(250,205,180,0.55),transparent_70%),radial-gradient(55%_70%_at_85%_100%,rgba(196,200,245,0.65),transparent_70%)]"
        />

        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/80 text-ink shadow-sm transition hover:bg-white"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M2 2l10 10M12 2 2 12" />
          </svg>
        </button>

        <div key={step.kind + ("index" in step ? step.index : "")} className="quiz-step relative px-6 pb-8 pt-12 sm:px-10 sm:pb-10">
          {step.kind === "intro" && <Intro onStart={() => setStep({ kind: "question", index: 0 })} onLater={close} />}
          {step.kind === "question" && (
            <Question
              index={step.index}
              selected={answers[QUIZ[step.index].id]}
              onPick={(v) => answer(QUIZ[step.index].id, v, step.index)}
              onBack={() =>
                setStep(step.index === 0 ? { kind: "intro" } : { kind: "question", index: step.index - 1 })
              }
            />
          )}
          {step.kind === "plan" && (
            <PlanView answers={answers} onNext={() => setStep({ kind: "signup" })} />
          )}
          {step.kind === "signup" && (
            <Signup
              answers={answers}
              onDone={(name, duplicate) => {
                writeStore(JOINED_KEY, "1");
                setStep({ kind: "done", name, duplicate });
              }}
            />
          )}
          {step.kind === "done" && <Done name={step.name} duplicate={step.duplicate} onClose={close} />}
        </div>
      </div>
    </div>
  );
}

function Intro({ onStart, onLater }: { onStart: () => void; onLater: () => void }) {
  const steps = [
    { t: "Take the 5-question quiz", d: "Tell us how you train and what you want from recovery." },
    { t: "See your plan", d: "A daily recovery plan built from your answers." },
    { t: "Join the waitlist", d: "Save your spot and get special perks at launch." },
  ];
  return (
    <div className="text-center">
      <h2 className="display text-[clamp(2.2rem,7vw,3.2rem)] leading-[1.02]">Get your own recovery plan</h2>
      <p className="mx-auto mt-4 max-w-[400px] text-[17px] text-ink-soft">
        One minute, five quick questions, and a plan made for how you train.
      </p>
      <ol className="mt-8 rounded-[28px] bg-white/70 p-6 text-left ring-1 ring-black/[0.04] sm:p-7">
        {steps.map((s, i) => (
          <li key={s.t} className="relative flex gap-4 pb-6 last:pb-0">
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="absolute left-[15px] top-8 h-[calc(100%-1.5rem)] w-[2px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.03)]" />
            )}
            <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[14px] shadow-[0_4px_12px_-4px_rgba(0,0,0,0.25)]">
              {i + 1}
            </span>
            <span>
              <span className="block text-[18px] font-medium tracking-tight">{s.t}</span>
              <span className="mt-0.5 block text-[15px] text-ink-soft">{s.d}</span>
            </span>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={onStart}
        className="mt-8 w-full rounded-[18px] bg-white px-8 py-4 text-[17px] font-medium shadow-[0_14px_30px_-14px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.05] transition hover:bg-ink hover:text-white sm:w-auto"
      >
        Start the quiz
      </button>
      <div>
        <button type="button" onClick={onLater} className="mt-4 text-[15px] text-ink-soft underline-offset-4 hover:underline">
          Not now
        </button>
      </div>
    </div>
  );
}

function Question({
  index,
  selected,
  onPick,
  onBack,
}: {
  index: number;
  selected?: string;
  onPick: (v: string) => void;
  onBack: () => void;
}) {
  const item = QUIZ[index];
  return (
    <div>
      <div className="flex items-center justify-between gap-4 pr-12">
        <button type="button" onClick={onBack} className="text-[15px] text-ink-soft hover:text-ink">
          ← Back
        </button>
        <span className="text-[14px] text-ink-soft">
          Question {index + 1} of {QUIZ.length}
        </span>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-black/[0.06]" aria-hidden="true">
        <div
          className="h-full rounded-full bg-ink transition-[width] duration-500 ease-out"
          style={{ width: `${((index + 1) / QUIZ.length) * 100}%` }}
        />
      </div>
      <h2 className="display mt-8 text-[clamp(1.8rem,5.6vw,2.4rem)] leading-[1.08]">{item.q}</h2>
      <ul className="mt-7 space-y-3" role="radiogroup" aria-label={item.q}>
        {item.options.map((o) => {
          const on = selected === o;
          return (
            <li key={o}>
              <button
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onPick(o)}
                className={`flex w-full items-center justify-between rounded-[20px] px-6 py-4 text-left text-[17px] transition ${
                  on
                    ? "bg-ink text-white"
                    : "bg-white text-ink shadow-[0_8px_20px_-16px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.05] hover:ring-ink/30"
                }`}
              >
                {o}
                <span
                  aria-hidden="true"
                  className={`grid h-6 w-6 place-items-center rounded-full border ${on ? "border-white bg-white text-ink" : "border-ink/20"}`}
                >
                  {on && "✓"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function PlanView({ answers, onNext }: { answers: QuizAnswers; onNext: () => void }) {
  const plan = buildPlan(answers);
  return (
    <div>
      <p className="text-center text-[15px] text-ink-soft">Your HealFitMe plan</p>
      <h2 className="display mt-3 text-center text-[clamp(1.9rem,6vw,2.6rem)] leading-[1.05]">{plan.headline}</h2>
      <p className="mx-auto mt-4 max-w-[440px] text-center text-[16px] text-ink-soft">{plan.summary}</p>
      <ul className="mt-7 space-y-3">
        {plan.sessions.map((s) => (
          <li
            key={s.title}
            className="flex items-center justify-between gap-4 rounded-[20px] bg-white px-5 py-4 shadow-[0_8px_20px_-16px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.04]"
          >
            <span>
              <span className="block text-[17px] font-medium tracking-tight">{s.title}</span>
              <span className="block text-[14px] text-ink-soft">{s.when}</span>
            </span>
            <span className="shrink-0 rounded-full bg-sky-2 px-3 py-1 text-[14px]">{s.minutes} min</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-[13px] text-ink-soft">
        In the app, your plan adjusts every morning to your check-in and Recovery score.
      </p>
      <div className="mt-7 text-center">
        <button
          type="button"
          onClick={onNext}
          className="w-full rounded-[18px] bg-ink px-8 py-4 text-[17px] font-medium text-white transition hover:bg-blue-deep sm:w-auto"
        >
          Save my plan
        </button>
      </div>
    </div>
  );
}

function Signup({ answers, onDone }: { answers: QuizAnswers; onDone: (name: string, duplicate: boolean) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [heard, setHeard] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          heardFrom: data.get("heardFrom"),
          heardFromOther: data.get("heardFromOther"),
          company: data.get("company"),
          source: "quiz",
          // Quiz answers can describe how someone's body feels, so they are only sent with explicit consent.
          quiz: data.get("quizConsent") === "on" ? answers : undefined,
          quizConsent: data.get("quizConsent") === "on",
        }),
      });
      const json = (await res.json()) as { status?: string; error?: string };
      if (!res.ok) {
        setError(json.error ?? "Something went wrong. Please try again.");
        setBusy(false);
        return;
      }
      track("waitlist_join", { source: "quiz" });
      onDone(String(data.get("name") ?? "").trim().split(" ")[0], json.status === "duplicate");
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
      setBusy(false);
    }
  }

  const field =
    "w-full rounded-[20px] border border-black/[0.08] bg-[#f6f6f6] px-5 py-4 text-[17px] text-ink placeholder:text-ink-soft/70 focus:border-ink focus:outline-none focus:ring-0";

  return (
    <div className="text-center">
      {/* Photos in the corners, like future.co's coach cards */}
      <div className="pointer-events-none flex items-start justify-between" aria-hidden="true">
        <Photo src="/images/quiz/q1.webp" className="h-20 w-20 sm:h-28 sm:w-28" />
        <Photo src="/images/quiz/q2.webp" className="mt-4 h-[72px] w-[72px] sm:h-24 sm:w-24" />
      </div>

      <h2 className="display mt-5 text-[clamp(1.9rem,6vw,2.7rem)] leading-[1.05]">We built a plan just for you.</h2>
      <p className="mx-auto mt-3 max-w-[440px] text-[17px]">Join the waitlist to save it and get special perks when we launch.</p>

      <ul className="mt-5 flex flex-wrap justify-center gap-2">
        {PERKS.map((p) => (
          <li key={p} className="rounded-full bg-white px-3.5 py-1.5 text-[13px] ring-1 ring-black/[0.06]">
            ✦ {p}
          </li>
        ))}
      </ul>

      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-3 text-left">
        <label className="block">
          <span className="sr-only">Name</span>
          <input name="name" required autoComplete="name" maxLength={100} placeholder="Name" className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input name="email" type="email" required autoComplete="email" maxLength={254} placeholder="Email" className={field} />
        </label>
        <label className="relative block">
          <span className="sr-only">Where did you hear about HealFitMe?</span>
          <select
            name="heardFrom"
            required
            value={heard}
            onChange={(e) => setHeard(e.target.value)}
            className={`${field} appearance-none pr-12 ${heard ? "" : "text-ink-soft/70"}`}
          >
            <option value="" disabled>
              Where did you hear about HealFitMe?
            </option>
            {HEARD_FROM.map((h) => (
              <option key={h} value={h} className="text-ink">
                {h}
              </option>
            ))}
          </select>
          <svg aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-ink-soft" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 5l5 5 5-5" />
          </svg>
        </label>
        {heard === "Other" && (
          <label className="block">
            <span className="sr-only">Tell us where</span>
            <input name="heardFromOther" required maxLength={120} placeholder="Tell us where" className={field} />
          </label>
        )}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <input name="company" tabIndex={-1} autoComplete="off" />
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-[16px] bg-white/70 px-4 py-3 text-[14px] leading-snug text-ink ring-1 ring-black/[0.05]">
          <input
            type="checkbox"
            name="quizConsent"
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#111c3a]"
          />
          <span>
            Save my quiz answers with my signup so HealFitMe can tailor my early access. They include how my body
            feels after training. Optional.
          </span>
        </label>

        <p className="px-2 pt-2 text-center text-[13px] leading-relaxed text-ink-soft">
          By joining, you agree to our{" "}
          <Link href="/terms" className="underline underline-offset-2">Terms</Link> and{" "}
          <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>, and to receive emails
          about HealFitMe. You can unsubscribe anytime.
        </p>
        {error && (
          <p role="alert" className="text-center text-[14px] font-medium text-[#c0392b]">
            {error}
          </p>
        )}
        <div className="pt-2 text-center">
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-[20px] bg-white px-10 py-4 text-[18px] font-medium shadow-[0_16px_36px_-16px_rgba(0,0,0,0.4)] ring-1 ring-black/[0.05] transition hover:bg-ink hover:text-white disabled:opacity-60 sm:w-auto"
          >
            {busy ? "Joining..." : "Join the waitlist"}
          </button>
        </div>
      </form>

      <div className="pointer-events-none mt-6 flex items-end justify-between" aria-hidden="true">
        <Photo src="/images/quiz/q4.webp" className="h-[72px] w-[72px] sm:h-24 sm:w-24" />
        <Photo src="/images/quiz/q3.webp" className="mb-2 h-16 w-16 sm:h-20 sm:w-20" />
      </div>
    </div>
  );
}

function Photo({ src, className }: { src: string; className: string }) {
  return (
    <span className={`relative block overflow-hidden rounded-[20px] shadow-[0_10px_24px_-14px_rgba(0,0,0,0.5)] ${className}`}>
      <Image src={src} alt="" fill sizes="120px" className="object-cover" />
    </span>
  );
}

function Done({ name, duplicate, onClose }: { name: string; duplicate: boolean; onClose: () => void }) {
  return (
    <div className="py-6 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ink text-2xl text-white" aria-hidden="true">
        ✓
      </span>
      <h2 className="display mt-6 text-[clamp(2rem,6vw,2.8rem)] leading-[1.05]">
        {duplicate ? "You're already on the list" : `You're on the list${name ? `, ${name}` : ""}`}
      </h2>
      <p className="mx-auto mt-4 max-w-[420px] text-[17px] text-ink-soft">
        {duplicate
          ? "We already have your email. We'll write to you when early access opens."
          : "We saved your plan and your spot. We'll email you when early access opens on iPhone."}
      </p>
      <button
        type="button"
        onClick={onClose}
        className="mt-8 rounded-[18px] bg-white px-8 py-4 text-[17px] font-medium shadow-[0_14px_30px_-14px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.05] transition hover:bg-ink hover:text-white"
      >
        Back to the site
      </button>
    </div>
  );
}
