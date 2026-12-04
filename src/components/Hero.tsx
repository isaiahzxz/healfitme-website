"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { OPEN_QUIZ_EVENT } from "./QuizPopup";

export function Hero() {
  const photo = useRef<HTMLDivElement>(null);

  // Subtle parallax: the photo drifts slower than the page.
  useEffect(() => {
    const el = photo.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(0, ${Math.min(window.scrollY, 900) * 0.15}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section data-nav="dark" id="top" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-black text-white">
      <div ref={photo} className="absolute inset-0 -z-20 will-change-transform">
        <Image
          src="/images/hero-stretch.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="hero-image object-cover object-[64%_50%] md:object-[60%_50%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.3)_0%,rgba(0,0,0,0.2)_35%,rgba(0,0,0,0.78)_100%)] md:bg-[linear-gradient(180deg,rgba(0,0,0,0.25)_0%,rgba(0,0,0,0.1)_35%,rgba(0,0,0,0.6)_100%),linear-gradient(90deg,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.35)_40%,rgba(0,0,0,0)_68%)]"
      />

      <div className="mx-auto w-full max-w-[956px] px-6 pb-10 md:pb-20">
        <h1 className="line-up display text-[clamp(2.4rem,5.4vw,4.2rem)]" style={{ animationDelay: "0.15s" }}>
          Know how recovered you are, every morning
        </h1>
        <p
          className="line-up mt-4 max-w-xl text-[clamp(1.05rem,1.6vw,1.25rem)] text-white/90"
          style={{ animationDelay: "0.3s" }}
        >
          A recovery app for everyone, from athletes to desk workers. Check in each morning, get a Recovery score out of 100, and one guided session to do today.
        </p>
        <div className="line-up mt-7 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3" style={{ animationDelay: "0.45s" }}>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_QUIZ_EVENT))}
            className="rounded-[16px] bg-white px-7 py-4 text-center text-[16px] font-medium text-ink transition hover:bg-sky-2"
          >
            Get my recovery plan
          </button>
          <a
            href="#waitlist"
            className="rounded-[16px] border border-white/60 px-7 py-4 text-center text-[16px] font-medium text-white transition hover:bg-white/10"
          >
            Join the waitlist
          </a>
        </div>
        <p className="line-up mt-5 hidden text-[14px] text-white/80 sm:block" style={{ animationDelay: "0.6s" }}>
          Coming soon to iOS. Join the waitlist for early access and special perks.
        </p>
      </div>
    </section>
  );
}
