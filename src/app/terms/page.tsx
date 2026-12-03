import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { Email, LegalPage, List, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "The terms for using the HealFitMe recovery app: who can use it, subscriptions and refunds, health disclaimer, community rules, AI features, liability and governing law.",
  path: "/terms",
});

const SECTIONS: LegalSection[] = [
  {
    id: "who",
    title: "1. Who can use HealFitMe",
    body: (
      <p>
        You must be at least 18 years old and legally allowed to use the App where you live. If we learn that
        someone under 18 has an account, we may close it.
      </p>
    ),
  },
  {
    id: "license",
    title: "2. Your license",
    body: (
      <p>
        We give you a limited, personal, non-exclusive, non-transferable, revocable license to install and use the
        App on your own mobile device. You may not copy, modify, resell, reverse engineer or decompile the App, or
        remove our copyright and trademark notices, except where the law expressly allows it. We keep all rights in
        the App, including its code, design, name and logo.
      </p>
    ),
  },
  {
    id: "medical",
    title: "3. Not medical advice",
    body: (
      <>
        <p>
          HealFitMe is a wellness and recovery tool. It does not diagnose, treat, cure or prevent any condition.
          Recovery scores, missions, recommendations and AI responses are general information, not medical advice,
          and do not replace a doctor, physiotherapist or other qualified professional.
        </p>
        <List>
          <li>
            Talk to a professional before starting or changing an exercise or recovery routine, especially if you
            have an injury, pain, a health condition, are pregnant or take medication.
          </li>
          <li>
            Stop and get help if you feel sharp pain, dizziness, chest discomfort, shortness of breath or any other
            worrying symptom.
          </li>
          <li>
            In an emergency, call your local emergency number (911 in the US, 112 in the EU). The App does not
            monitor you and cannot call for help.
          </li>
          <li>
            Scores and suggestions are estimates based on what you and your devices report. They can be wrong or
            incomplete.
          </li>
          <li>You are responsible for choosing activities that are safe for you.</li>
        </List>
        <p>Nothing in this section limits any liability that the law does not allow us to limit.</p>
      </>
    ),
  },
  {
    id: "paid",
    title: "4. Paid features, subscriptions and refunds",
    body: (
      <List>
        <li>
          <strong className="font-medium text-ink">What you pay for:</strong> the App is free to download, but
          requires a monthly subscription to be used.
        </li>
        <li>
          <strong className="font-medium text-ink">Who takes payment:</strong> purchases go through the Apple App
          Store, and its terms also apply. We use RevenueCat to manage your subscription status. We never see your
          card details.
        </li>
        <li>
          <strong className="font-medium text-ink">Renewal:</strong> subscriptions renew automatically at the price
          shown until you cancel.
        </li>
        <li>
          <strong className="font-medium text-ink">Cancelling:</strong> cancel any time in your Apple account
          subscription settings, at least 24 hours before the renewal date. You keep access until the end of the
          period you paid for.
        </li>
        <li>
          <strong className="font-medium text-ink">Refunds:</strong> Apple handles refund requests under its own
          policies. We will support your request where we can.
        </li>
        <li>
          <strong className="font-medium text-ink">Your right to withdraw (EU and UK):</strong> if you live in the
          EU or UK, you can usually cancel a digital purchase within 14 days. If you ask to start using paid
          features straight away, you may lose this right once the service has been fully provided, as the law
          allows.
        </li>
        <li>
          <strong className="font-medium text-ink">Price changes:</strong> we will tell you before a price change
          takes effect, and you can cancel before it applies. We will never charge you for something we did not
          clearly tell you was paid.
        </li>
      </List>
    ),
  },
  {
    id: "account",
    title: "5. Your account and community content",
    body: (
      <>
        <p>
          <strong className="font-medium text-ink">Your account.</strong> Keep your password safe and your device
          secure. You are responsible for activity on your account. Tell us at once if you think someone else has
          accessed it. Avoid jailbreaking your device, which can weaken its security.
        </p>
        <p>
          <strong className="font-medium text-ink">What you post.</strong> Clubs let you post scores, session stats,
          comments and reactions. Posts are visible to the other members of your club. Do not post content that:
        </p>
        <List>
          <li>is illegal or infringes someone else&apos;s rights,</li>
          <li>is abusive, threatening, harassing, defamatory or hateful,</li>
          <li>discriminates against or encourages violence against anyone,</li>
          <li>is spam, phishing or contains malware,</li>
          <li>shares someone else&apos;s personal or health information without their consent,</li>
          <li>is misleading or deceptive, or</li>
          <li>is sexually explicit or graphically violent.</li>
        </List>
        <p>
          <strong className="font-medium text-ink">Your rights in your content.</strong> You own what you post. You
          give us a worldwide, royalty-free license to host, display and process it only to run the App and its
          features. We do not sell your content or license it to others for their own use.
        </p>
        <p>
          <strong className="font-medium text-ink">Reporting and moderation.</strong> You can report or block
          content and users in the App, or email <Email /> with enough detail for us to find it. We may review
          reports, ask for more information, remove or restrict content, and suspend or close accounts that break
          these rules. When we take action against your content or account, we tell you why and how to appeal.
          Appeals go to the same email address, and we reply within 1–2 days with our reasons.
        </p>
      </>
    ),
  },
  {
    id: "ai",
    title: "6. AI features, third parties and availability",
    body: (
      <>
        <p>
          <strong className="font-medium text-ink">AI.</strong> The App uses AI to provide personalization. You are
          told when you interact with AI. AI output can be inaccurate, incomplete or unsuitable for you, so treat it
          as general information (see section 3). Health data is only sent to our AI provider if you consented, as
          explained in the <Link href="/privacy" className="text-blue-deep underline underline-offset-2">Privacy Policy</Link>.
        </p>
        <p>
          <strong className="font-medium text-ink">Third-party services.</strong> The App relies on providers such
          as Supabase, Claude (Anthropic), RevenueCat, Expo and Apple. Their own terms and privacy policies apply to
          what they do. We are not responsible for their services beyond what the law requires.
        </p>
        <p>
          <strong className="font-medium text-ink">Availability and updates.</strong> The App needs an internet
          connection for most features, and your mobile provider&apos;s data charges are your responsibility. We may
          update, change or stop features. Some updates may be needed to keep using the App, and we do not promise
          it will work on every device or iOS version. If we stop offering the App altogether, we will give you
          reasonable notice where we can, and refund any prepaid period you cannot use.
        </p>
      </>
    ),
  },
  {
    id: "ending",
    title: "7. Ending your use, and liability",
    body: (
      <>
        <p>
          You can stop at any time by deleting your account in the App or emailing us. See section 4 for
          subscriptions, and the Privacy Policy for what happens to your data.
        </p>
        <p>
          We may suspend or close your account if you seriously break these Terms. Where the problem can be fixed,
          we send a written notice and you have 14 days to fix it. We may act immediately, without notice, if you
          break the law, infringe others&apos; rights, or put other users or us at risk. When your access ends, your
          license ends and you should delete the App.
        </p>
        <p>
          <strong className="font-medium text-ink">Liability.</strong> Nothing in these Terms limits liability for
          death or personal injury caused by negligence, for fraud, or for anything else the law does not allow us to
          limit. It does not affect your legal rights as a consumer. Subject to that, we are not liable for indirect
          or consequential loss, lost profits or lost data that we did not cause. For any other claim, our total
          liability is limited to the greater of what you paid us in the 12 months before the claim and 100 USD. We
          are not responsible for information provided by third parties through the App.
        </p>
        <p>
          <strong className="font-medium text-ink">Your responsibility.</strong> If you break these Terms and a
          third party brings a claim against us as a result, you agree to cover our reasonable losses, but only to
          the extent the law allows. This does not apply to claims caused by our own negligence, breach of these
          Terms, or breach of the law, or where consumer law restricts such clauses.
        </p>
      </>
    ),
  },
  {
    id: "dsa",
    title: "8. EU Digital Services Act",
    body: (
      <>
        <p>
          This section applies to EU users to the extent the App&apos;s Club features count as a hosting or online
          platform service under the EU Digital Services Act (DSA).
        </p>
        <List>
          <li>
            <strong className="font-medium text-ink">Point of contact:</strong> authorities and users can reach us at{" "}
            <Email />, in English.
          </li>
          <li>
            <strong className="font-medium text-ink">Reporting illegal content:</strong> use the report button in
            the App or email us. We acknowledge each report and tell you our decision without undue delay.
          </li>
          <li>
            <strong className="font-medium text-ink">Reasons for our decisions:</strong> when we remove content or
            restrict or close an account, we tell the affected user what we did, why, and how to appeal.
          </li>
          <li>
            <strong className="font-medium text-ink">Appeals and out-of-court settlement:</strong> you can appeal by
            email. You can also take a content moderation dispute to an out-of-court dispute settlement body certified
            under the DSA, or go to court. These routes do not affect each other.
          </li>
        </List>
      </>
    ),
  },
  {
    id: "law",
    title: "9. Law, changes and contact",
    body: (
      <>
        <p>
          <strong className="font-medium text-ink">Governing law.</strong> These Terms are governed by the laws of
          the State of Tennessee, United States. Disputes go to the state or federal courts located in Tennessee,
          except that if you are a consumer you can also use the courts of the place where you live, and mandatory
          consumer protection laws there still apply to you.
        </p>
        <p>
          <strong className="font-medium text-ink">Changes.</strong> We may update these Terms, for example when we
          add features or the law changes. For material changes we will tell you in the App or by email at least 10
          days before they apply. If you do not agree, you can stop using the App and cancel any subscription before
          then. Earlier versions are available on request.
        </p>
        <p>
          If part of these Terms is unenforceable, the rest still applies. These Terms and the Privacy Policy are the
          whole agreement between you and us about the App.
        </p>
        <p>
          <strong className="font-medium text-ink">Contact.</strong> Questions about these Terms: <Email />
        </p>
      </>
    ),
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      effective="1 December 2026"
      intro={
        <p>
          These Terms govern your use of the HealFitMe mobile app and related services (the &quot;App&quot;),
          provided by Sean Shnidmeser and Isaiah Shoemaker (&quot;we&quot;). By creating an account or using the App,
          you agree to these Terms. Our{" "}
          <Link href="/privacy" className="text-blue-deep underline underline-offset-2">
            Privacy Policy
          </Link>{" "}
          explains how we handle your data. If you do not agree, do not use the App.
        </p>
      }
      sections={SECTIONS}
    />
  );
}
