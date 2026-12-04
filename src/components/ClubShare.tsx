import Image from "next/image";
import { Reveal } from "./Reveal";
import { RotatingWord } from "./RotatingWord";

const WHO = ["club", "friends", "coworkers", "teammates", "running crew", "classmates", "gym buddies"] as const;
const CLUBS = ["Runners", "Athletes", "Gym & Strength", "Office workers", "Students", "Adventurers & travelers"];

export function ClubShare() {
  return (
    <section data-nav="dark" className="overflow-clip bg-black px-4 pt-10 text-white md:px-6 md:pt-16">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <h2
            aria-label="Show your workouts to your club"
            className="display mx-auto max-w-[900px] text-center text-[clamp(2.4rem,5.6vw,4.6rem)]"
          >
            <span aria-hidden="true">Show your workouts</span>
            <br />
            <span aria-hidden="true">to your </span>
            <RotatingWord words={WHO} />
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] text-center text-[18px] text-white/75">
            Share your finished sessions, keep your streak going and react to each other&apos;s posts. One club at
            a time, and you can switch whenever you like.
          </p>
        </Reveal>

        <Reveal delay={100} className="relative mx-auto mt-10 max-w-[250px] sm:max-w-[340px] md:mt-20">
          {/* Phone, cropped by the bottom of the section like future.co */}
          <div className="relative -mb-16 rounded-[3.2rem] bg-[#2a2c30] p-[10px] shadow-[0_0_0_1px_rgba(255,255,255,0.12)] md:-mb-32">
            <div className="relative aspect-[780/1688] overflow-hidden rounded-[2.6rem] bg-sky-2">
              <Image
                src="/images/app/club-joined.webp"
                alt="The Gym & Strength club feed in HealFitMe, with members' streaks and Maya's finished session"
                fill
                sizes="340px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="absolute left-1/2 top-[58%] w-[min(84vw,300px)] -translate-x-1/2 md:left-[72%] md:top-[30%] md:w-[370px] md:translate-x-0">
            <div className="rounded-[22px] bg-[#2b2c2e]/95 px-5 py-4 md:rounded-[26px] md:px-6 md:py-5 shadow-2xl ring-1 ring-white/10 backdrop-blur">
              <p className="text-[13px] text-white/55">Jordan · Gym &amp; Strength</p>
              <p className="mt-1 text-[16px] leading-snug md:mt-1.5 md:text-[19px]">
                Nice work, Maya! 9 days in a row 🔥 See you at the next one 💪
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative z-10 -mx-4 bg-black px-0 pb-14 pt-8 md:-mx-6 md:px-6 md:pb-24 md:pt-10">
        <ul className="mx-auto flex max-w-[900px] gap-2.5 overflow-x-auto px-4 [scrollbar-width:none] md:flex-wrap md:justify-center md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {CLUBS.map((c) => (
            <li key={c} className="shrink-0 rounded-full bg-white/10 px-5 py-2.5 text-[15px] text-white/85">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
