import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Image from "next/image";
import { ArrowLink } from "@/components/ArrowLink";
import { PageHero } from "@/components/PageHero";
import { PhoneVideo } from "@/components/PhoneVideo";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "The App: Recovery Score, Daily Missions & Clubs",
  description:
    "See every part of the HealFitMe iPhone app: a quick morning check-in, your Recovery score out of 100, one guided recovery mission a day, stats, clubs and your profile.",
  path: "/product",
});

interface Area {
  id: string;
  title: string;
  body: string;
  shots: { src: string; alt: string }[];
}

const AREAS: Area[] = [
  {
    id: "setup",
    title: "Set up in about a minute",
    body: "Answer a few questions about your training, goal, time and kit. Your first check-in gives your first score.",
    shots: [
      { src: "intro-1", alt: "Setup step 1: what should we call you" },
      { src: "intro-5", alt: "Setup step 5: time for recovery each day" },
      { src: "intro-8", alt: "Setup step 8: add your health data" },
    ],
  },
  {
    id: "home",
    title: "Home",
    body: "Your Recovery score, your week at a glance and today's mission, all on one screen.",
    shots: [
      { src: "home-before", alt: "Home before the morning check-in" },
      { src: "home-after", alt: "Home after the check-in, with a score of 83 and today's mission" },
    ],
  },
  {
    id: "mission",
    title: "Today's mission",
    body: "One coach video picked for you. Preview the moves, then swipe to start, or skip it.",
    shots: [{ src: "mission", alt: "Mission preview with the moves, level and coach" }],
  },
  {
    id: "session",
    title: "Guided session",
    body: "A full-screen guided workout with a timer for each move. Pause or skip anytime.",
    shots: [],
  },
  {
    id: "stats",
    title: "Stats",
    body: "Your recovery trend, sleep, steps and training load over time. Some cards need a wearable.",
    shots: [{ src: "stats", alt: "The Stats screen with the Recovery trend, sleep, steps and training load" }],
  },
  {
    id: "club",
    title: "Club",
    body: "Join one club, see each other's streaks, share your progress and react to posts.",
    shots: [
      { src: "club-none", alt: "The Club tab before joining, with all clubs to choose from" },
      { src: "club-joined", alt: "The Gym & Strength club feed with members' streaks and a shared session" },
      { src: "club-options", alt: "Club options: club alerts, invite people, switch club or leave" },
    ],
  },
  {
    id: "profile",
    title: "Profile",
    body: "Your month of check-ins, your stats, your devices and your privacy settings.",
    shots: [
      { src: "profile", alt: "The Profile screen" },
      { src: "devices", alt: "Profile devices: what is read from Apple Health" },
      { src: "privacy", alt: "Profile privacy and data" },
    ],
  },
];

export default function ProductPage() {
  return (
    <main>
      <PageHero
        title="What you see when you open HealFitMe"
        body="A Recovery score, a quick check-in and one mission a day."
        tone="app"
      >
        <div className="mx-auto w-full max-w-[230px] md:max-w-[290px]">
          <PhoneVideo
            name="app-walkthrough"
            poster="/video/poster-app.webp"
            label="A walkthrough of the HealFitMe app"
          />
        </div>
      </PageHero>

      <section className="bg-white px-6 py-14 md:py-32">
        <div className="mx-auto max-w-[1100px] space-y-16 md:space-y-32">
          {AREAS.map((a, i) => (
            <Reveal key={a.id}>
              <article
                id={a.id}
                className={`grid items-center gap-6 md:gap-16 ${
                  a.shots.length ? "md:grid-cols-2" : "md:grid-cols-1"
                }`}
              >
                <div className={i % 2 && a.shots.length ? "md:order-2" : ""}>
                  <h2 className="display text-[clamp(2rem,3.8vw,3rem)]">{a.title}</h2>
                  <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-ink-soft md:mt-5 md:text-[17px]">{a.body}</p>
                </div>
                {a.shots.length > 0 && (
                  <div
                    className={`-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:justify-center md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden ${
                      a.shots.length === 1 ? "justify-center" : ""
                    } ${i % 2 ? "md:order-1" : ""}`}
                  >
                    {a.shots.map((s) => (
                      <div
                        key={s.src}
                        className="w-[52vw] max-w-[220px] shrink-0 snap-center rounded-[26px] bg-ink p-[5px] shadow-[0_30px_60px_-30px_rgba(15,26,56,0.5)] md:w-full md:max-w-[200px] md:flex-1 md:shrink md:first:max-w-[220px] md:only:max-w-[270px]"
                      >
                        <div className="relative aspect-[780/1688] overflow-hidden rounded-[21px] bg-sky-2">
                          <Image
                            src={`/images/app/${s.src}.webp`}
                            alt={s.alt}
                            fill
                            sizes="270px"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
          <Reveal>
            <p className="max-w-2xl text-[17px] text-ink-soft">
              Also in the app: notifications and a weekly Recovery Wrapped you can share. Screens use demo data.
            </p>
          </Reveal>
        </div>
      </section>


      <section className="bg-sky-2 px-6 py-16">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="display text-[clamp(1.75rem,3.6vw,2.5rem)]">Want to try it?</p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <ArrowLink href="#waitlist">Join the waitlist</ArrowLink>
            <ArrowLink href="/faq">Read the FAQ</ArrowLink>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
