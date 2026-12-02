"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { OPEN_QUIZ_EVENT } from "./QuizPopup";

const LINKS = [
  { href: "/product", label: "The app" },
  { href: "/sessions", label: "Sessions" },
  { href: "/faq", label: "FAQ" },
];

/** What the floating bar looks like: see-through over the hero, then dark or light glass. */
type Tone = "clear" | "glass-dark" | "glass-light";

export function Nav() {
  const pathname = usePathname();
  const [tone, setTone] = useState<Tone>("clear");
  // Which page the bar was hidden on; a new page always starts with the bar showing.
  const [hiddenOn, setHiddenOn] = useState<string | null>(null);
  const hidden = hiddenOn === pathname;
  const [openAt, setOpenAt] = useState<string | null>(null);
  // The mobile menu closes itself whenever the page changes.
  const open = openAt === pathname;

  // Pages with a light top (no photo or dark hero) need the glass bar from the start.
  const lightTop = ["/sessions", "/privacy", "/terms"].some((p) => pathname.startsWith(p));

  // Pick the glass tint from the section under the bar. Dark sections carry data-nav="dark".
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      if (window.scrollY <= 60 && !lightTop) return setTone("clear");
      const bar = document.querySelector<HTMLElement>("nav[aria-label=Main]");
      const y = bar ? bar.getBoundingClientRect().bottom - 8 : 80;
      const under = document
        .elementsFromPoint(window.innerWidth / 2, y)
        .find((el) => !el.closest("header"));
      setTone(under?.closest('[data-nav="dark"]') ? "glass-dark" : "glass-light");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, lightTop]);

  // Slide the bar away while scrolling down; bring it back on the first scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      if (y < 80) setHiddenOn(null);
      else if (delta > 6) setHiddenOn(window.location.pathname);
      else if (delta < -6) setHiddenOn(null);
      if (Math.abs(delta) > 6) lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const look: Tone = open ? "glass-light" : tone;
  const lightText = look !== "glass-light";
  return (
    <header
      onFocusCapture={() => setHiddenOn(null)}
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out motion-reduce:transition-none ${
        hidden && !open ? "-translate-y-[calc(100%+12px)]" : "translate-y-0"
      }`}
    >
      <a
        href="#waitlist"
        className="block bg-[linear-gradient(90deg,#f6f1ea,#e7ebf8)] px-4 py-2 text-center text-[13px] text-ink"
      >
        <span className="opacity-70">Coming soon to iOS.</span>{" "}
        <span className="underline underline-offset-4">Join the waitlist for special perks</span>
      </a>

      {/* Floating glass bar, like future.co: clear over the hero, frosted once you scroll. */}
      <nav
        aria-label="Main"
        className={`relative mx-2 mt-2 flex md:mx-auto md:w-[calc(100%-3rem)] md:max-w-[1040px] items-center justify-between rounded-[20px] px-4 py-2.5 transition-[background-color,box-shadow,color] duration-500 md:mt-3 md:grid md:grid-cols-[1fr_auto_1fr] md:px-6 ${
          look === "glass-light" ? "glass-bar text-ink" : look === "glass-dark" ? "glass-bar-dark text-white" : "text-white"
        }`}
      >
        {/* The mark sits in the far left corner, the word "HealFitMe" in the center (side by side on phones). */}
        <Link href="/" aria-label="HealFitMe home" className="flex items-center gap-2 justify-self-start md:contents">
          <Image
            src="/images/logo-mark.png"
            alt=""
            width={231}
            height={114}
            preload
            className={`h-[18px] w-auto justify-self-start md:col-start-1 ${lightText ? "brightness-0 invert" : ""}`}
          />
          <Image
            src="/images/logo-word.png"
            alt=""
            width={713}
            height={114}
            preload
            className={`h-[18px] w-auto md:col-start-2 md:justify-self-center ${lightText ? "brightness-0 invert" : ""}`}
          />
        </Link>

        <div className="flex items-center justify-self-end gap-1 md:col-start-3 md:gap-6">
          <ul className="hidden items-center gap-8 text-[16px] md:flex">
            {LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`transition hover:opacity-100 ${active ? "opacity-100" : "opacity-75"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => {
              setOpenAt(null);
              window.dispatchEvent(new Event(OPEN_QUIZ_EVENT));
            }}
            className={`whitespace-nowrap rounded-[14px] px-4 py-3 text-[15px] transition sm:px-5 ${
              lightText ? "bg-white/95 text-ink hover:bg-white" : "bg-navy text-white hover:bg-navy-2"
            }`}
          >
            Find my plan
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpenAt(open ? null : pathname)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 6h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="unlock-pop mx-2 mt-2 rounded-[20px] bg-white/90 p-3 backdrop-blur-xl text-ink shadow-xl md:hidden">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="block rounded-xl px-4 py-3 text-[17px] hover:bg-mist">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
