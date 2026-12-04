import { Reveal } from "./Reveal";

const PEOPLE = [
  { t: "Athletes and runners", d: "Bounce back between hard sessions and race days." },
  { t: "Gym-goers", d: "Recover from leg day, upper-body days and everything in between." },
  { t: "Desk workers", d: "Undo long hours of sitting with short mobility breaks." },
  { t: "Students", d: "Stay loose and energised through classes, sport and exams." },
  { t: "Just getting started", d: "Gentle sessions that build the habit, with no fitness level needed." },
  { t: "Busy people on the go", d: "Recovery that fits in 3 to 15 minutes, even on travel days." },
];

export function ForEveryone() {
  return (
    <section className="bg-white px-6 py-16 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <Reveal>
          <h2 className="display mx-auto max-w-[720px] text-center text-[clamp(2.1rem,4.4vw,3.4rem)]">
            Recovery for everyone, not just athletes
          </h2>
          <p className="mx-auto mt-5 max-w-[620px] text-center text-[17px] text-ink-soft md:text-[18px]">
            Whether you train every day or just want to feel less stiff, HealFitMe meets you where you are and helps
            you reach your own recovery goals.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-4">
          {PEOPLE.map((p, i) => (
            <Reveal as="li" key={p.t} delay={(i % 3) * 60} className="rounded-[24px] bg-mist px-6 py-6 md:px-7 md:py-7">
              <h3 className="text-[1.25rem] tracking-tight md:text-[1.4rem]">{p.t}</h3>
              <p className="mt-1.5 text-[15px] leading-snug text-ink-soft md:text-[16px]">{p.d}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
