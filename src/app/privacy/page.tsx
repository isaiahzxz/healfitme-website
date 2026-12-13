import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import type { ReactNode } from "react";
import { Email, LegalPage, List, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How HealFitMe handles your personal and health data: what we process, why, who receives it, how long we keep it, and your rights under GDPR and US privacy laws.",
  path: "/privacy",
});

const B = ({ children }: { children: ReactNode }) => <strong className="font-medium text-ink">{children}</strong>;

/** One kind of data: what it includes, then purpose, legal basis and recipient. Same card style as before. */
function DataCard({
  title,
  lead = "This may include:",
  items,
  extra,
  purpose,
  basis,
  recipient,
}: {
  title: string;
  lead?: string;
  items?: string[];
  extra?: ReactNode;
  purpose: string;
  basis: string;
  recipient?: string;
}) {
  return (
    <div className="rounded-[16px] bg-mist px-5 py-4">
      <h3 className="font-medium text-ink">{title}</h3>
      {items && (
        <>
          <p className="mt-1">{lead}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-ink/40">
            {items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </>
      )}
      {extra && <div className="mt-3 space-y-3">{extra}</div>}
      <dl className="mt-3 grid gap-1.5 text-[15px] sm:grid-cols-[110px_1fr] sm:gap-x-4">
        <dt className="text-ink-soft">Purpose</dt>
        <dd>{purpose}</dd>
        <dt className="text-ink-soft">Legal basis</dt>
        <dd>{basis}</dd>
        {recipient && (
          <>
            <dt className="text-ink-soft">Recipient</dt>
            <dd>{recipient}</dd>
          </>
        )}
      </dl>
    </div>
  );
}

const SECTIONS: LegalSection[] = [
  {
    id: "who",
    title: "1. Who We Are",
    body: (
      <>
        <p>The current intended data controllers are:</p>
        <List>
          <li>
            <B>Sean Shnidmeser</B>, Founder, HealFitMe
          </li>
          <li>
            <B>Isaiah Shoemaker</B>, Co-founder, HealFitMe
          </li>
        </List>
        <p>
          They currently act as joint controllers for the processing described in this Privacy Policy, subject to
          final legal confirmation.
        </p>
        <p>
          For privacy questions, data requests, or other privacy matters: <Email />
        </p>
        <p>
          HealFitMe has not currently appointed a Data Protection Officer. Whether a DPO is legally required is being
          assessed.
        </p>
      </>
    ),
  },
  {
    id: "information",
    title: "2. Information We Process",
    body: (
      <>
        <p>We collect only information needed for the functions described below.</p>
        <DataCard
          title="Account Information"
          items={[
            "Email address",
            "Password information stored using appropriate hashing/security controls",
            "Display name",
            "User ID",
            "Session/authentication information",
          ]}
          purpose="Creating and securing your account and providing the App."
          basis="Article 6(1)(b) where processing is necessary to provide the service."
          recipient="Supabase and necessary infrastructure providers."
        />
        <DataCard
          title="Profile and Preferences"
          items={[
            "Birth year and month, used to check that you are 18 or over",
            "Time zone",
            "Reminder settings",
            "Sports and activities",
            "Recovery goals",
            "Preferred recovery types",
            "Preferred session length",
            "Equipment",
            "Training/activity frequency",
            "Sex (optional): Female, Male or Prefer not to say",
            "Other recovery preferences",
          ]}
          purpose="Personalizing recovery recommendations and providing App functionality."
          basis="Article 6(1)(b) where necessary for the requested service and, where health information is involved, the applicable consent and Article 9 condition."
        />
        <DataCard
          title="Health and Recovery Information"
          lead="Depending on the functions you use, this may include:"
          items={[
            "Soreness",
            "Pain information",
            "Injured body areas",
            "Sleep information you provide",
            "Energy information",
            "Recovery information",
            "Activity information",
            "Recovery scores",
            "Recovery-session information",
            "Information about how a recovery session felt or how difficult it was",
          ]}
          extra={<p>Some of this information may constitute special-category health data under GDPR Article 9.</p>}
          purpose="Providing recovery guidance, recovery scores, personalized missions, and related functionality."
          basis="Article 6(1)(a) together with the applicable Article 9 condition where special-category data is processed."
        />
        <p>
          HealFitMe does not collect information simply because it is available. We collect data only where it is
          required for a documented product purpose.
        </p>
        <p>
          Before we collect any new kind of data, we first assess whether it is necessary, its purpose, its legal basis,
          and its privacy impact.
        </p>
        <DataCard
          title="Apple Health"
          lead="If you choose to connect Apple Health, HealFitMe may request access to supported health and activity information that is necessary for the functions you choose to use. The current MVP may process information such as:"
          items={["Sleep", "Sleep quality", "Resting heart rate", "HRV", "Steps", "Active minutes"]}
          extra={
            <>
              <p>HealFitMe only reads the permitted information and does not write information back to Apple Health.</p>
              <p>
                <B>Important:</B> Not every Apple Health metric affects the Recovery Score. In the current MVP, resting
                heart rate, HRV, sleep quality, and active minutes are display-only where applicable and do not
                themselves improve or determine the Recovery Score.
              </p>
              <p>You control Apple Health permissions through Apple&apos;s settings.</p>
            </>
          }
          purpose="Provide supported health information and enable relevant recovery functionality."
          basis="Article 6(1)(a) and the applicable Article 9 condition where special-category health data is processed."
        />
        <div className="rounded-[16px] bg-mist px-5 py-4">
          <h3 className="font-medium text-ink">Manual Information</h3>
          <p className="mt-1">If you do not connect a health platform, you may provide information manually.</p>
          <p className="mt-3">Manual information may include recovery-related check-ins, quick-add activities and the optional follow-up answers you give about them.</p>
          <p className="mt-3">
            The purpose is to allow HealFitMe to provide recovery guidance without requiring a connected wearable or
            health platform.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "consent",
    title: "3. Consent",
    body: (
      <>
        <p>
          Where HealFitMe processes special-category health information on the basis of consent, we ask for your
          explicit consent and keep a record of it.
        </p>
        <p>HealFitMe separates required processing from optional functionality where technically possible.</p>
        <p>
          Optional features may include AI-assisted personalization, storage of supported Apple Health information, or
          optional community sharing.
        </p>
        <p>Optional choices are not treated as consent to unrelated processing.</p>
        <p>You may withdraw optional consent through the available privacy controls.</p>
        <p>
          Where withdrawal of required health-data processing means HealFitMe can no longer provide a feature that
          depends on that information, the relevant functionality may no longer be available.
        </p>
        <p>Withdrawal does not affect processing that was lawful before withdrawal.</p>
      </>
    ),
  },
  {
    id: "ai",
    title: "4. AI Features",
    body: (
      <>
        <p>HealFitMe may use AI to assist with personalization.</p>
        <p>
          The current AI functionality is not an AI medical professional, therapist, doctor, or general-purpose AI
          coach.
        </p>
        <p>
          The current MVP may use AI to select an appropriate recovery video from a predefined and safety-filtered set
          and provide a short explanation for the recommendation.
        </p>
        <p>There is no general AI chat function in the current MVP.</p>
        <h3 className="pt-2 font-medium text-ink">AI provider</h3>
        <p>The current AI provider is Anthropic&apos;s Claude service.</p>
        <p>Where used, Anthropic acts as a processor subject to the applicable contractual arrangements.</p>
        <h3 className="pt-2 font-medium text-ink">Information sent to the AI provider</h3>
        <p>We send only the information the AI needs to personalize your recommendation.</p>
        <p>
          This may include relevant recovery scores, check-in information,
          activities, preferences, available time, equipment, relevant recovery areas, and recent session information.
        </p>
        <h3 className="pt-2 font-medium text-ink">Information we do not send</h3>
        <p>We do not send direct identifiers or unnecessary information, such as:</p>
        <List>
          <li>Name</li>
          <li>Email address</li>
          <li>User ID</li>
          <li>Raw Apple Health readings</li>
          <li>Unnecessary account information</li>
        </List>
        <p>We minimize the information before it is sent to the AI provider.</p>
        <h3 className="pt-2 font-medium text-ink">Optional AI</h3>
        <p>
          AI-assisted personalization is optional. It stays off unless you have given the required consent, and you can
          turn it off at any time.
        </p>
        <p>If AI is unavailable or fails validation, HealFitMe may use predefined rules instead.</p>
        <p>AI output may be inaccurate or unsuitable and is not medical advice.</p>
      </>
    ),
  },
  {
    id: "communities",
    title: "5. Communities",
    body: (
      <>
        <p>HealFitMe may provide community features.</p>
        <p>Users may choose to join a community and may choose whether to share certain recovery-related information.</p>
        <p>Community content can potentially reveal health or activity information.</p>
        <p>
          Only share information you are comfortable making available to other community members.
        </p>
        <p>Community functionality may include:</p>
        <List>
          <li>Display names</li>
          <li>Posts</li>
          <li>Recovery-related session information</li>
          <li>Reactions</li>
          <li>Comments</li>
          <li>Blocks</li>
          <li>Hidden posts</li>
          <li>Reports</li>
        </List>
        <p>Posts and other information are not automatically published merely because a user uses HealFitMe.</p>
        <h3 className="pt-2 font-medium text-ink">Reports</h3>
        <p>When a user reports content, HealFitMe may retain information needed to investigate and moderate the report.</p>
        <p>Reports may contain copies of potentially sensitive content.</p>
        <p>
          We keep reports only for as long as necessary for moderation, safety, legal obligations, and legitimate dispute
          handling.
        </p>
      </>
    ),
  },
  {
    id: "providers",
    title: "6. Service Providers",
    body: (
      <>
        <p>HealFitMe may use service providers to operate the App. Current providers include:</p>
        <List>
          <li>
            <B>Supabase:</B> database, authentication, server functions, and related infrastructure.
          </li>
          <li>
            <B>Anthropic:</B> AI personalization where enabled.
          </li>
          <li>
            <B>Resend:</B> service email delivery where enabled as part of the MVP.
          </li>
          <li>
            <B>RevenueCat:</B> subscription and in-app purchase management infrastructure used as part of the MVP.
          </li>
          <li>
            <B>PostHog, Inc.</B> (United States): receives crash reports, if you turn them on, and problem reports you
            choose to send. See section 20.
          </li>
          <li>
            <B>Expo / EAS:</B> application build, delivery, and related infrastructure.
          </li>
          <li>
            <B>Apple:</B> App Store services, Apple Health, TestFlight, and push-related services.
          </li>
          <li>
            <B>Vercel:</B> hosting for relevant web pages where used.
          </li>
          <li>
            <B>Google Fonts:</B> fonts on the relevant confirmation page.
          </li>
        </List>
        <p>Providers may process information on HealFitMe&apos;s behalf under applicable contractual arrangements.</p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "7. International Transfers",
    body: (
      <>
        <p>Some service providers may process personal data outside the EEA or UK.</p>
        <p>
          Before relying on a transfer mechanism, we check the contractual and legal safeguards in place for that
          provider.
        </p>
        <p>Depending on the provider and circumstances, safeguards may include:</p>
        <List>
          <li>An adequacy decision</li>
          <li>EU-US Data Privacy Framework where applicable</li>
          <li>Standard Contractual Clauses</li>
          <li>UK Addendum where applicable</li>
          <li>Additional technical or organizational safeguards</li>
        </List>
        <p>
          PostHog, Inc., which receives crash reports and problem reports (section 20), stores them on servers in the
          United States. PostHog takes part in the EU-US Data Privacy Framework, and transfers to PostHog rely on it.
        </p>
        <p>You can email us to ask which safeguard applies to a specific provider.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "8. Retention",
    body: (
      <>
        <p>HealFitMe follows the principle that personal data should not be retained longer than necessary.</p>
        <p>Retention periods depend on the type of data and its purpose.</p>
        <List>
          <li>
            <B>Account and core profile data:</B> normally retained while the account remains active, subject to
            deletion requests and applicable legal requirements.
          </li>
          <li>
            <B>Health and recovery data:</B> retained only while necessary for the relevant service and subject to the
            applicable deletion process.
          </li>
          <li>
            <B>Individual entries:</B> in the App, under Stats, you can change or delete each check-in, quick-add
            activity and completed mission from the last 30 days (Your entries). Deleting an entry removes it from your
            account. For older data, or anything you cannot change in the App, email <Email /> and we will correct or
            delete it.
          </li>
          <li>
            <B>Community information:</B> community data is handled according to the applicable community and deletion
            controls.
          </li>
          <li>
            <B>Reports:</B> reports may need to remain available temporarily for moderation, safety, disputes, or legal
            purposes. They are deleted once they are no longer needed for those purposes.
          </li>
          <li>
            <B>Crash reports and problem reports:</B> kept by PostHog for up to 1 year, then deleted automatically. See
            section 20.
          </li>
          <li>
            <B>Technical and security logs:</B> technical and authentication logs may be retained according to the
            settings of the relevant infrastructure providers.
          </li>
          <li>
            <B>Backups:</B> backups may retain information for a limited period after account deletion according to the
            applicable provider&apos;s backup lifecycle.
          </li>
          <li>
            <B>Inactive accounts:</B> if an account remains inactive for 24 consecutive months, we may automatically
            delete the account and associated personal data, subject to applicable legal obligations. Where applicable,
            we will provide a 30 day advance warning before deletion.
          </li>
        </List>
        <p>You can email us to ask for the current retention period for any type of data.</p>
      </>
    ),
  },
  {
    id: "deletion",
    title: "9. Account Deletion",
    body: (
      <>
        <p>
          You can delete your account yourself in the App, under Profile (Delete account, which asks for your password),
          or by contacting HealFitMe at <Email />.
        </p>
        <p>Deletion is designed to remove the user&apos;s account and associated personal data from active systems.</p>
        <p>Some information may temporarily remain in:</p>
        <List>
          <li>Backups</li>
          <li>Security logs</li>
          <li>Legal records</li>
          <li>Moderation records</li>
        </List>
        <p>where retention is necessary and legally permitted.</p>
        <p>HealFitMe does not restore deleted account data into an active account.</p>
        <p>When we delete your data, we also delete information derived from it, such as your Recovery scores.</p>
      </>
    ),
  },
  {
    id: "rights",
    title: "10. Your Rights",
    body: (
      <>
        <p>Depending on applicable law, you may have the right to:</p>
        <List>
          <li>Access your personal data</li>
          <li>Correct inaccurate information</li>
          <li>Request deletion</li>
          <li>Request restriction of processing</li>
          <li>Receive portable data where applicable</li>
          <li>Object to certain processing</li>
          <li>Withdraw consent</li>
          <li>Request information about automated processing</li>
          <li>Request human review where applicable</li>
        </List>
        <p>
          You can use several of these rights directly in the App. Under Profile, Privacy and data, you can download a
          copy of your data as a file (Export my data, available once an hour), turn optional consents on or off, and
          withdraw consent, which deletes your account and your data. Under Stats, Your entries, you can correct or
          delete individual entries. For any other request, or if you cannot use these controls, email <Email />.
        </p>
        <p>
          To make a request: <Email />
        </p>
        <p>HealFitMe may need to verify your identity before completing a request.</p>
        <p>Requests will normally be handled within the applicable legal time period.</p>
      </>
    ),
  },
  {
    id: "automated",
    title: "11. Automated Recommendations",
    body: (
      <>
        <p>HealFitMe may use automated systems to personalize recovery recommendations.</p>
        <p>The current recommendation system is intended to provide general wellness/recovery guidance.</p>
        <p>It is not intended to make decisions with legal or similarly significant effects on users.</p>
        <p>Users remain free to ignore a recommendation.</p>
        <p>The recommendation system does not diagnose medical conditions.</p>
        <p>You can ask for a person to review a recommendation by emailing us.</p>
      </>
    ),
  },
  {
    id: "medical",
    title: "12. Medical Disclaimer",
    body: (
      <>
        <p>HealFitMe is a wellness and recovery application.</p>
        <p>It does not diagnose, treat, cure, or prevent medical conditions.</p>
        <p>
          Recovery scores and recommendations are general wellness information and do not replace a doctor,
          physiotherapist, or other qualified professional.
        </p>
        <p>
          If you have an injury, medical condition, significant pain, or other health concern, seek appropriate
          professional advice.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "13. Security",
    body: (
      <>
        <p>HealFitMe uses appropriate technical and organizational measures designed to protect personal data.</p>
        <p>Current measures include:</p>
        <List>
          <li>Encryption in transit</li>
          <li>Encryption at rest where supported</li>
          <li>Password hashing</li>
          <li>Secure authentication</li>
          <li>Database access controls</li>
          <li>Row-level security where implemented</li>
          <li>Restricted server-side credentials</li>
          <li>Least-privilege principles</li>
          <li>Access controls</li>
          <li>Security monitoring and logging</li>
        </List>
        <p>No system can guarantee absolute security.</p>
      </>
    ),
  },
  {
    id: "breaches",
    title: "14. Data Breaches",
    body: (
      <>
        <p>HealFitMe maintains a breach-response procedure.</p>
        <p>
          Where a personal-data breach creates a legally reportable risk, HealFitMe will assess the incident and notify
          the relevant supervisory authority and affected individuals where required by applicable law.
        </p>
        <p>The GDPR 72-hour requirement will be followed where applicable.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "15. Children",
    body: (
      <>
        <p>HealFitMe is currently intended for users aged 18 and over.</p>
        <p>The current App requires users to confirm that they are at least 18 before continuing.</p>
        <p>HealFitMe does not knowingly provide the service to children under 18.</p>
        <p>
          If HealFitMe discovers that an underage user has created an account, the account may be suspended and the
          applicable personal data deleted, subject to legal requirements.
        </p>
      </>
    ),
  },
  {
    id: "marketing",
    title: "16. Marketing and Tracking",
    body: (
      <>
        <p>HealFitMe does not currently sell personal data.</p>
        <p>The current product does not use personal data for cross-context behavioral advertising.</p>
        <p>
          The App does not include advertising trackers or analytics tools. It can send crash reports and problem
          reports to PostHog, only if you choose to, as described in section 20. The website uses anonymous, cookieless
          visit statistics, as described in section 19.
        </p>
        <p>
          If we add non-essential tracking or analytics, we will update this Privacy Policy first and ask for your
          consent where required.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "17. Changes",
    body: (
      <>
        <p>
          HealFitMe may update this Privacy Policy when the product, processing activities, vendors, or applicable legal
          requirements change.
        </p>
        <p>Material changes will be communicated through appropriate channels.</p>
        <p>Where the law requires renewed consent, HealFitMe will obtain it.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "18. Contact",
    body: (
      <>
        <p>
          Privacy questions and data requests: <Email />
        </p>
        <p className="rounded-[16px] bg-mist px-5 py-4 text-[15px]">
          <B>Current status:</B> This Privacy Policy remains subject to final legal review and verification against the
          production implementation before beta launch.
        </p>
      </>
    ),
  },
  {
    // Kept from the previous version: the website and waitlist are not covered by the app sections above.
    id: "website",
    title: "19. This Website and the Waitlist",
    body: (
      <>
        <p>
          This section covers the HealFitMe website (the &quot;Site&quot;), including the waitlist and the plan quiz.
        </p>
        <DataCard
          title="Waitlist signup"
          lead="This includes:"
          items={["Your name", "Your email address", "Where you heard about HealFitMe", "Which form on the Site you used"]}
          purpose="Putting you on the waitlist and emailing you about HealFitMe's launch, early access and waitlist perks."
          basis="Article 6(1)(a), your consent, given when you join the waitlist."
          recipient="Supabase (EU) and Vercel (hosting)."
        />
        <DataCard
          title="Quiz answers (optional)"
          lead="Only if you take the plan quiz and tick the box to save your answers:"
          items={[
            "What you train and how often",
            "Where you feel it most after training",
            "How much time you have for recovery",
            "What you want from recovery",
          ]}
          extra={<p>If you leave the box unticked, your answers are not saved.</p>}
          purpose="Saving the plan we showed you and tailoring your early access."
          basis="Article 6(1)(a) together with Article 9(2)(a), your explicit consent, because some answers describe how your body feels."
          recipient="Supabase (EU) and Vercel (hosting)."
        />
        <DataCard
          title="Website visits"
          lead="This includes:"
          items={[
            "IP address and request details in our hosting logs",
            "Anonymous visit statistics from Vercel Web Analytics: pages viewed, and whether the quiz was opened, finished or led to a signup. It uses no cookies and does not identify you.",
          ]}
          purpose="Keeping the Site running and secure, and seeing which pages and features are useful."
          basis="Article 6(1)(f), legitimate interests."
          recipient="Vercel."
        />
        <List>
          <li>
            <B>Browser storage:</B> the Site saves small notes in your own browser (whether you have joined the waitlist,
            and whether the quiz has been shown during this visit) so it does not keep showing you the quiz. They are not
            sent to us, and you can clear them in your browser settings.
          </li>
          <li>
            <B>Emails:</B> if you join the waitlist, we email you about HealFitMe&apos;s launch, early access and
            waitlist perks. You can ask us to stop, or to remove you from the waitlist, at any time by emailing{" "}
            <Email />.
          </li>
          <li>
            <B>Retention:</B> waitlist and quiz data are kept until you ask us to remove them, or until we no longer need
            the waitlist.
          </li>
          <li>
            <B>No cookies:</B> the Site does not set advertising or tracking cookies, and its fonts are served from our
            own host, not from Google.
          </li>
        </List>
      </>
    ),
  },
  {
    id: "crash-reports",
    title: "20. Crash Reports and Problem Reports",
    body: (
      <>
        <p>
          <B>What is sent.</B>
        </p>
        <List>
          <li>
            <em>Crash reports</em> are sent only if you turn on &quot;Send crash reports&quot; in Profile → Privacy and
            data. When the App crashes or hits an error, it sends the error message, where in the App&apos;s code it
            happened, your phone model and system version, the App version, your phone&apos;s language and time zone,
            and a random ID created for this installation.
          </li>
          <li>
            <em>Problem reports</em> are sent only when you write a note under Profile → Support → Report a problem and
            tap Send. A report contains your note, the App version and your phone&apos;s system. It is sent even if
            crash reports are off, because tapping Send is your choice to send that one report.
          </li>
        </List>
        <p>
          <B>What is never sent.</B> Your name, email address, account ID, or any health or profile data. Please do not
          include health details in a problem report note.
        </p>
        <p>
          <B>When the App contacts PostHog.</B> Not at all until you turn crash reports on or send a problem report.
          Like any internet request, these requests reach PostHog with your IP address. We ask PostHog not to work out
          your location from it.
        </p>
        <p>
          <B>Who receives it.</B> PostHog, Inc., our crash-reporting provider, on servers in the United States.
        </p>
        <p>
          <B>Why, and on what basis.</B> To find and fix bugs. The legal basis is your consent (GDPR Art. 6(1)(a)),
          which you give by turning crash reports on or by sending a report.
        </p>
        <p>
          <B>How long it is kept.</B> Up to 1 year, after which PostHog deletes it automatically.
        </p>
        <p>
          <B>Your choices.</B> You can turn crash reports off at any time in Profile → Privacy and data. Reports already
          waiting to be sent when you turn them off may still be delivered. To ask for a report to be deleted, email{" "}
          <Email />.
        </p>
      </>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      effective="13 December 2026 · Version 2.2"
      intro={
        <>
          <p>
            This Privacy Policy explains what personal data HealFitMe processes, why we process it, who receives it, how
            long we keep it, and the rights available to you.
          </p>
          <p className="mt-4">
            HealFitMe is a wellness and recovery application. It is designed to provide personalized recovery guidance
            based on information you provide and, where you choose to connect it, information from supported health
            platforms.
          </p>
          <p className="mt-4">
            This Privacy Policy is intended to address applicable GDPR and UK GDPR requirements. Because HealFitMe is
            currently pre-incorporation, certain legal and organizational details remain subject to final incorporation
            and legal review.
          </p>
        </>
      }
      sections={SECTIONS}
    />
  );
}
