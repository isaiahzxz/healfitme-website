import Link from "next/link";
import type { ReactNode } from "react";

export const CONTACT_EMAIL = "team.healfitme@gmail.com";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Shared layout for the Terms and Privacy Policy: title, effective date, contents list and sections. */
export function LegalPage({
  title,
  effective,
  intro,
  sections,
}: {
  title: string;
  effective: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <main className="bg-white px-5 pb-20 pt-32 text-ink md:px-8 md:pb-28 md:pt-40">
      <div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
        <aside className="hidden lg:block">
          <nav aria-label="Contents" className="sticky top-32">
            <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-ink-soft">Contents</p>
            <ol className="mt-4 space-y-2 text-[14px] leading-snug">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-ink-soft transition hover:text-ink">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="legal max-w-[720px]">
          <Link href="/" className="text-[14px] text-ink-soft hover:text-ink">
            &larr; Back to HealFitMe
          </Link>
          <h1 className="display mt-6 text-[clamp(2.2rem,5vw,3.2rem)] leading-[1.05]">{title}</h1>
          <p className="mt-3 text-[15px] text-ink-soft">Effective {effective}</p>
          <div className="mt-8 text-[16px] leading-relaxed md:text-[17px]">{intro}</div>

          <details className="mt-8 rounded-[16px] bg-mist px-5 py-4 lg:hidden">
            <summary className="cursor-pointer text-[15px] font-medium">Contents</summary>
            <ol className="mt-3 space-y-2 text-[15px]">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-ink-soft hover:text-ink">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-ink/10 pt-8 mt-10">
              <h2 className="text-[22px] font-medium tracking-tight md:text-[24px]">{s.title}</h2>
              <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-ink/85 md:text-[17px]">{s.body}</div>
            </section>
          ))}

          <p className="mt-14 border-t border-ink/10 pt-8 text-[15px] text-ink-soft">
            Questions? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-deep underline underline-offset-2">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </article>
      </div>
    </main>
  );
}

/** A mailto link to the team address. */
export function Email() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-deep underline underline-offset-2">
      {CONTACT_EMAIL}
    </a>
  );
}

/** Bulleted list with comfortable spacing. */
export function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 marker:text-ink/40">{children}</ul>;
}
