import type { ReactNode } from "react";

/** Dark hero for inner pages. Keeps the white nav legible and matches the home page's navy band. */
export function PageHero({
  title,
  body,
  children,
  align = "left",
  tone = "navy",
}: {
  title: ReactNode;
  body: string;
  children?: ReactNode;
  align?: "left" | "center";
  /** "app" uses the same blue gradient as the app's header. */
  tone?: "navy" | "app";
}) {
  const center = align === "center";
  return (
    <section data-nav="dark" className={`relative isolate overflow-hidden text-white ${
        tone === "app" ? "bg-[linear-gradient(180deg,#1e51c8_0%,#2460e4_42%,#eef4ff_80%,#ffffff_100%)]" : "bg-navy"
      }`}
    >
      <div
        className={`mx-auto max-w-6xl px-6 pb-14 pt-32 md:pb-32 md:pt-48 ${
          children ? `grid ${tone === "app" ? "items-start" : "items-center"} gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-14` : ""
        } ${center ? "text-center" : ""}`}
      >
        <div className={`${center ? "mx-auto max-w-3xl" : "max-w-xl"} ${tone === "app" ? "md:pt-14" : ""}`}>
          <h1
            className="display line-up text-[clamp(2.4rem,5vw,4rem)]"
            style={{ animationDelay: "0.15s" }}
          >
            {title}
          </h1>
          <p
            className={`line-up mt-5 text-[17px] md:mt-7 md:text-xl ${tone === "app" ? "text-white/90" : "text-white/75"}`}
            style={{ animationDelay: "0.3s" }}
          >
            {body}
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}
