import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { ClubShare } from "@/components/ClubShare";
import { Compare } from "@/components/Compare";
import { Faq } from "@/components/Faq";
import { ForEveryone } from "@/components/ForEveryone";
import { Hero } from "@/components/Hero";
import { Roadmap } from "@/components/Roadmap";
import { Includes } from "@/components/Includes";
import { Showcase } from "@/components/Showcase";
import { Trust } from "@/components/Trust";

export const metadata: Metadata = pageMetadata({ description: SITE_DESCRIPTION, path: "/" });

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    email: "team.healfitme@gmail.com",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: SITE_NAME,
    operatingSystem: "iOS",
    applicationCategory: "HealthApplication",
    description:
      "A personalized recovery app: a morning check-in, a Recovery score out of 100 and one guided recovery session a day, with optional Apple Health data and clubs.",
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
];

export default function Home() {
  return (
    <main>
      <JsonLd data={structuredData} />
      <Hero />
      <Showcase />
      <ForEveryone />
      <ClubShare />
      <Roadmap />
      <Includes />
      <Compare />
      <Trust />
      <Faq />
    </main>
  );
}
