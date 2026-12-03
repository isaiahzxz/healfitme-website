import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { CATEGORIES } from "@/lib/sessions";

export const metadata: Metadata = pageMetadata({
  title: "Guided Recovery Sessions",
  description:
    "Browse HealFitMe guided recovery sessions: mobility and stretching, post-workout recovery, low-energy days, 3 to 15 minute sessions, breathwork, tight or sore areas, and sport-specific recovery.",
  path: "/sessions",
});

export default function SessionsPage() {
  return (
    <main className="bg-[#f3f3f3] px-5 pb-16 pt-32 text-ink md:px-8 md:pb-24 md:pt-40">
      <div className="mx-auto max-w-[836px]">
        <Reveal>
          <h1 className="display text-[30px] leading-[1.15] md:text-[34px]">Browse sessions</h1>
          <p className="mt-3 text-[16px] font-medium leading-snug text-ink md:text-[17px]">
            Explore session categories to find recovery that matches your training, your time and your kit.
          </p>
        </Reveal>

        <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-x-8 md:gap-y-6">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 70}>
              <li className="flex h-full flex-col rounded-[20px] bg-[#f8f8f8] px-4 py-[18px] shadow-[0_1px_0_rgba(0,0,0,0.03),0_18px_40px_-30px_rgba(0,0,0,0.25)] ring-1 ring-black/[0.04]">
                <h2 className="text-[18px] font-medium leading-snug">{c.name}</h2>
                <p className="mt-1 flex-1 text-[16px] leading-snug text-ink-soft md:text-[17px]">{c.short}</p>
                <div className="mt-4 flex justify-end">
                  <Link
                    href={`/sessions/${c.slug}`}
                    aria-label={`View ${c.name} sessions`}
                    className="rounded-full bg-white px-5 py-2.5 text-[15px] font-medium shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)] ring-1 ring-black/[0.05] transition hover:bg-ink hover:text-white"
                  >
                    View sessions
                  </Link>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <p className="mt-10 text-[14px] text-ink-soft">
            Each morning HealFitMe picks one session for you from this library, based on your score, your body, your
            kit and your time. The session library is still being filmed ahead of launch.
          </p>
        </Reveal>
      </div>
    </main>
  );
}
