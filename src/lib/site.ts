import type { Metadata } from "next";

/**
 * The site's public address, used for canonical links, the sitemap and social previews.
 * Set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom domain (e.g. https://healfitme.com).
 * Until then it falls back to the Vercel production address, so links never point at a domain we don't serve.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "HealFitMe";
export const SITE_TAGLINE = "Recovery Made Personal";
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;
export const SITE_DESCRIPTION =
  "HealFitMe is a personalized recovery app for iPhone. Check in each morning, get a Recovery score out of 100, and one guided recovery session matched to your body, training and time. Join the waitlist.";

/** Social preview image shown when a page is shared (1200x630). */
export const OG_IMAGE = {
  url: "/og/healfitme-v2.jpg",
  width: 1200,
  height: 630,
  alt: "HealFitMe: Recovery Made Personal. A personalized recovery app for iPhone.",
};

/**
 * Per-page metadata: title, description, canonical link and matching social previews.
 * `title` is the page name only; the layout adds " | HealFitMe".
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_TITLE;
  return {
    ...(title ? { title } : { title: { absolute: SITE_TITLE } }),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [OG_IMAGE.url] },
  };
}

/** Renders a JSON-LD block safely. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
