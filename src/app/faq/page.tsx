import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { ArrowLink } from "@/components/ArrowLink";
import { FaqExplorer } from "@/components/faq/FaqExplorer";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { FAQS } from "@/lib/faq";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about HealFitMe: how the Recovery score works, whether you need a wearable, what the guided sessions are, how your data is handled, the waitlist and pricing.",
  path: "/faq",
});

export default function FaqPage() {
  // Structured data so search engines can show these as rich answers.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main>
      <JsonLd data={jsonLd} />

      <PageHero
        align="center"
        title={
          <>
            Frequently asked questions
          </>
        }
        body="What we can tell you about HealFitMe today, including what we have not decided yet."
      />

      <section className="bg-white px-6 py-12 md:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <FaqExplorer />
          </Reveal>
        </div>
      </section>

      <section className="bg-sky-2 px-6 py-16">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="display text-[clamp(1.75rem,3.6vw,2.5rem)]">Want to see it for yourself?</p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <ArrowLink href="/product">Look inside the app</ArrowLink>
            <ArrowLink href="/sessions">See the guided sessions</ArrowLink>
          </div>
        </Reveal>
      </section>

    </main>
  );
}
