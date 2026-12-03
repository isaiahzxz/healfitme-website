import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex min-h-[80svh] items-center bg-white px-6 pb-20 pt-36 text-ink">
      <div className="mx-auto max-w-[560px] text-center">
        <p className="text-[15px] text-ink-soft">404</p>
        <h1 className="display mt-3 text-[clamp(2.2rem,5vw,3.2rem)] leading-[1.05]">This page doesn&apos;t exist</h1>
        <p className="mt-4 text-[17px] text-ink-soft">It may have moved. These are a good place to start:</p>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {[
            ["/", "Home"],
            ["/product", "The app"],
            ["/sessions", "Sessions"],
            ["/faq", "FAQ"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-block rounded-full bg-mist px-5 py-2.5 text-[15px] transition hover:bg-ink hover:text-white">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
