import { Reveal } from "./Reveal";

const ROWS = [
  {
    label: "Do I need a wearable?",
    hfm: "No. A quick morning check-in on your iPhone is enough.",
    other: "Yes. You need their band, ring or watch, worn day and night.",
  },
  {
    label: "Does it give videos?",
    hfm: "Yes. One guided coach video each day, 3 to 15 minutes, picked for you.",
    other: "Mostly scores, charts and data about your body.",
  },
  {
    label: "What you get each morning",
    hfm: "A Recovery score out of 100, plus one thing to do about it today.",
    other: "A recovery or readiness score to interpret yourself.",
  },
  {
    label: "Who it's for",
    hfm: "Everyone: athletes, gym-goers, desk workers, students and beginners.",
    other: "Mostly people who want to track performance and sleep in detail.",
  },
  {
    label: "Already have a wearable?",
    hfm: "Great. Connect Apple Health and HealFitMe uses your sleep, HRV and steps too.",
    other: "The device itself is the product, often with a monthly membership.",
  },
];

export function Compare() {
  return (
    <section id="compare" data-nav="dark" className="bg-navy px-5 py-16 text-white md:px-6 md:py-28">
      <div className="mx-auto max-w-[1000px]">
        <Reveal>
          <h2 className="display mx-auto max-w-[720px] text-center text-[clamp(2.1rem,4.4vw,3.4rem)]">
            How is HealFitMe different from WHOOP or Oura?
          </h2>
          <p className="mx-auto mt-5 max-w-[600px] text-center text-[17px] text-white/75 md:text-[18px]">
            Wearable trackers measure your recovery. HealFitMe tells you what to do about it, with or without a
            wearable.
          </p>
        </Reveal>

        <Reveal className="mt-10 md:mt-14">
          <table className="w-full border-separate border-spacing-0 text-left">
            <caption className="sr-only">HealFitMe compared with wearable recovery trackers</caption>
            <thead className="hidden md:table-header-group">
              <tr>
                <th scope="col" className="w-[26%] pb-4 text-[14px] font-normal text-white/55">
                  <span className="sr-only">Question</span>
                </th>
                <th scope="col" className="pb-4 text-[18px] font-medium">HealFitMe</th>
                <th scope="col" className="pb-4 text-[18px] font-normal text-white/60">Wearable trackers</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label} className="block border-t border-white/15 py-5 md:table-row md:py-0">
                  <th
                    scope="row"
                    className="block pb-3 text-[17px] font-medium md:table-cell md:border-t md:border-white/15 md:py-6 md:pr-6 md:align-top"
                  >
                    {r.label}
                  </th>
                  <td className="block rounded-[16px] bg-white/[0.07] px-4 py-3 text-[16px] leading-snug md:table-cell md:rounded-none md:border-t md:border-white/15 md:bg-transparent md:py-6 md:pl-0 md:pr-8 md:align-top">
                    <span className="mb-1 block text-[13px] text-white/55 md:hidden">HealFitMe</span>
                    {r.hfm}
                  </td>
                  <td className="mt-2 block px-4 text-[15px] leading-snug text-white/60 md:table-cell md:border-t md:border-white/15 md:px-0 md:py-6 md:align-top md:text-[16px]">
                    <span className="mb-1 block text-[13px] text-white/45 md:hidden">Wearable trackers</span>
                    {r.other}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-8 text-center text-[13px] text-white/45">
            WHOOP and Oura are trademarks of their owners. HealFitMe is not affiliated with them.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
