import type { Metadata } from "next";
import Link from "next/link";
import { Email, LegalPage, List, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | HealFitMe",
  description:
    "What personal data HealFitMe and this website collect, why, who receives it, how long we keep it, and your rights.",
};

interface DataItem {
  name: string;
  what: string;
  why: string;
  basis: string;
  shared: string;
}

const APP_DATA: DataItem[] = [
  {
    name: "Account",
    what: "Email, password (stored as a hash), display name, user ID (UUID), session tokens.",
    why: "Create and secure your account, sign you in, show your name to your club (section 6).",
    basis: "Contract, Art. 6(1)(b).",
    shared: "Supabase; other members of your club (display name only).",
  },
  {
    name: "Technical logs",
    what: "IP address and request metadata in Supabase Auth, database and Edge Function logs.",
    why: "Security, fraud and abuse prevention, fixing errors.",
    basis: "Legitimate interests, Art. 6(1)(f).",
    shared: "Supabase.",
  },
  {
    name: "Profile",
    what:
      "Birth year and month, height, time zone, distance unit, reminder settings, “Recovery Wrapped” alert setting, and the “usual week” you give at the start (usual sleep hours, soreness and energy), used as your starting baseline.",
    why:
      "Check you are 18 or older, calculate your Recovery score and BMI, keep “today” right for your time zone, send the reminders you set.",
    basis:
      "Contract, Art. 6(1)(b). The usual-week answers describe your health and are covered by your health consent, Art. 9(2)(a).",
    shared: "Supabase.",
  },
  {
    name: "Sex (optional)",
    what: "You can leave it blank.",
    why: "Stored on your profile. We do not currently use it to calculate anything, and it is never sent to the AI provider.",
    basis: "Your explicit consent, Art. 9(2)(a).",
    shared: "Supabase.",
  },
  {
    name: "Fitness profile",
    what: "Sports, goal, training days a week, recovery types you prefer, session length, equipment.",
    why: "Build your daily recovery mission.",
    basis: "Contract, Art. 6(1)(b).",
    shared: "Supabase; AI provider (section 5).",
  },
  {
    name: "Health data you enter (special category)",
    what:
      "Injured body areas, morning check-ins (sleep hours, soreness, energy, pain yes/no, minutes available), activities (type, minutes, effort, distance, water, breaks), Recovery score history, missions (which one was chosen, skip reasons, how it felt, how hard it was) and, if you choose to log them, weight, body fat %, muscle mass, meals and calories.",
    why: "Provide check-ins, your Recovery score, missions and your stats.",
    basis: "Your explicit consent, Art. 9(2)(a).",
    shared:
      "Supabase; AI provider for the items listed in section 5 (weight, body fat, muscle mass, meals and calories are not sent to it).",
  },
  {
    name: "Apple Health data (special category)",
    what:
      "Only if you tap Connect Apple Health: sleep, sleep quality, resting heart rate, HRV, steps and active minutes, for the last 14 days each time you open the App. We only read, never write.",
    why: "Improve your Recovery score.",
    basis:
      "Your explicit consent, Art. 9(2)(a), given by ticking the Apple Health storage choice or by tapping Connect Apple Health, which says the readings are saved to your account. You also grant access in the iOS Health permission prompt.",
    shared:
      "Supabase. The raw readings are not sent to the AI provider, but they affect your Recovery score, and the score is sent (section 5).",
  },
  {
    name: "Clubs and community",
    what:
      "Which club you joined, your check-in streak (shown to your club only if you choose), posts you choose to share (score, missions done, session title, minutes, intensity, how it felt), reactions, comments (free text), blocks, hidden posts, reports.",
    why: "Run clubs, show members each other’s streaks and posts, keep the community safe.",
    basis:
      "Contract for club features; your explicit consent (the streak choice, and tapping share) for streaks and posts that reveal health information; legitimate interests for moderation.",
    shared: "Supabase; other members of your club (section 6).",
  },
  {
    name: "Consent record",
    what: "Which version of the consent text you accepted, and every time you turn one of the three optional choices on or off, with the time.",
    why: "Prove that you consented.",
    basis: "Legal obligation and legitimate interests, Art. 6(1)(c) and (f).",
    shared: "Supabase.",
  },
  {
    name: "Inactivity warning",
    what: "Your email address and the date we last saw activity on your account.",
    why: "Tell you before we delete an account that has not been used for 24 months (section 9).",
    basis: "Legitimate interests, Art. 6(1)(f), to keep data only as long as it is needed.",
    shared: "Resend (sends the email), Supabase.",
  },
  {
    name: "Subscription status",
    what: "Your app user ID and whether you have an active subscription. Payments are handled by Apple, so we never see your card details.",
    why: "Give you access to paid features.",
    basis: "Contract, Art. 6(1)(b).",
    shared: "RevenueCat, Apple.",
  },
  {
    name: "Push notification token",
    what: "A device token that lets us send you notifications, if you allow them.",
    why: "Deliver notifications and app updates.",
    basis: "Contract, Art. 6(1)(b).",
    shared: "Expo, Apple.",
  },
  {
    name: "Email confirmation page",
    what: "Visitor IP address, and the same IP sent to Google Fonts because the page loads two fonts from Google.",
    why: "Show the page that opens when you confirm your email, and keep it secure.",
    basis: "Legitimate interests, Art. 6(1)(f).",
    shared: "Our web hosts (Vercel and Expo’s EAS Hosting); Google (fonts).",
  },
];

const WEBSITE_DATA: DataItem[] = [
  {
    name: "Waitlist signup",
    what: "Your name, email address, where you heard about HealFitMe, and which form on the site you used.",
    why: "Put you on the waitlist and email you about HealFitMe’s launch, early access and waitlist perks.",
    basis: "Your consent, Art. 6(1)(a), given when you join the waitlist.",
    shared: "Supabase (EU), Vercel (hosting).",
  },
  {
    name: "Quiz answers (optional)",
    what:
      "If you take the plan quiz and tick the box to save your answers: what you train, how often, where you feel it most after training, how much time you have, and what you want from recovery.",
    why: "Save the plan we showed you and tailor your early access.",
    basis:
      "Your explicit consent, Art. 9(2)(a), because some answers describe how your body feels. If you leave the box unticked, your answers are not saved.",
    shared: "Supabase (EU), Vercel (hosting).",
  },
  {
    name: "Website visits",
    what:
      "IP address and request details in our hosting logs, and anonymous visit statistics (pages viewed, and whether the quiz was opened, finished or led to a signup) from Vercel Web Analytics, which uses no cookies and does not identify you.",
    why: "Keep the site running and secure, and see which pages and features are useful.",
    basis: "Legitimate interests, Art. 6(1)(f).",
    shared: "Vercel.",
  },
  {
    name: "Browser storage",
    what:
      "Small notes saved in your own browser, not sent to us: whether you have joined the waitlist, and whether the quiz has already been shown during this visit.",
    why: "Avoid showing you the quiz pop-up again after you have joined, or more than once per visit.",
    basis: "Strictly necessary for features you use; legitimate interests, Art. 6(1)(f).",
    shared: "No one. You can clear it in your browser settings.",
  },
];

function DataList({ items }: { items: DataItem[] }) {
  return (
    <ul className="space-y-3">
      {items.map((d) => (
        <li key={d.name} className="rounded-[16px] bg-mist px-5 py-4">
          <p className="font-medium text-ink">{d.name}</p>
          <p className="mt-1">{d.what}</p>
          <dl className="mt-3 grid gap-1.5 text-[15px] sm:grid-cols-[110px_1fr] sm:gap-x-4">
            <dt className="text-ink-soft">Why</dt>
            <dd>{d.why}</dd>
            <dt className="text-ink-soft">Legal basis</dt>
            <dd>{d.basis}</dd>
            <dt className="text-ink-soft">Shared with</dt>
            <dd>{d.shared}</dd>
          </dl>
        </li>
      ))}
    </ul>
  );
}

const B = ({ children }: { children: React.ReactNode }) => <strong className="font-medium text-ink">{children}</strong>;

const SECTIONS: LegalSection[] = [
  {
    id: "who",
    title: "1. Who we are",
    body: (
      <List>
        <li>
          <B>Data controllers:</B> Sean Shnidmeser and Isaiah Shoemaker (&quot;we&quot;), as joint controllers. You
          can use your rights against either of us, and one email to the address below reaches both.
        </li>
        <li>
          <B>Contact for all privacy questions and requests:</B> <Email />. Email us for anything privacy-related.
        </li>
      </List>
    ),
  },
  {
    id: "collect",
    title: "2. What the App collects, why, and our legal basis",
    body: (
      <>
        <p>
          You need an account to use the App. Your email, password and display name are required. Your health and
          profile answers are needed for the features that use them, and you give your consent for them on the
          &quot;Before you start&quot; screen (section 4).
        </p>
        <DataList items={APP_DATA} />
        <p>
          <B>&quot;Recovery Wrapped&quot; image:</B> created on your device only when you choose to share it. We do
          not receive it, and nobody gets it unless you share it.
        </p>
        <p>
          We do not sell your personal data. We do not use it for advertising or marketing profiles. The App has no
          advertising or analytics tools, and we do not track you across other apps or websites.
        </p>
      </>
    ),
  },
  {
    id: "website",
    title: "3. This website and the waitlist",
    body: (
      <>
        <p>
          This section covers healfitme-website.vercel.app and any other HealFitMe website (the &quot;Site&quot;),
          including the waitlist and the plan quiz.
        </p>
        <DataList items={WEBSITE_DATA} />
        <List>
          <li>
            <B>Emails:</B> if you join the waitlist, we email you about HealFitMe&apos;s launch, early access and
            waitlist perks. You can ask us to stop, or to remove you from the waitlist, at any time by emailing{" "}
            <Email />.
          </li>
          <li>
            <B>How long we keep it:</B> until you ask us to remove you, or until we no longer need the waitlist. If
            you then create an app account, sections 2 and 9 apply to your account.
          </li>
          <li>
            <B>No cookies:</B> the Site does not set advertising or tracking cookies. Fonts are served from our own
            host, not from Google.
          </li>
        </List>
      </>
    ),
  },
  {
    id: "consent",
    title: "4. Health data and your explicit consent",
    body: (
      <>
        <p>
          Data about your health, such as sleep, soreness, pain, injuries, heart rate and body measurements, is
          &quot;special category&quot; data under GDPR. We only process it with your explicit consent.
        </p>
        <List>
          <li>
            <B>Required consent:</B> on the &quot;Before you start&quot; screen, before anything is saved, you tick
            three boxes and all three are required: that you are 18 or older, that you understand HealFitMe gives
            recovery guidance and not medical advice, and that you agree to us processing your health and profile
            data to give you recovery guidance. The App saves none of your health or profile answers until you have
            ticked them. If you do not agree, you cannot use the App, because the Recovery score and mission need
            this data.
          </li>
          <li>
            <B>Three optional choices,</B> each its own tick on the same screen and unticked by default. They are
            independent of each other, and you can only turn one on after the required consent:
            <ol className="mt-2 list-decimal space-y-1 pl-5">
              <li>Let an AI (Anthropic&apos;s Claude) pick your daily video (section 5).</li>
              <li>Store your Apple Health readings on your account.</li>
              <li>Show your check-in streak to the members of your club (section 6).</li>
            </ol>
            <span className="mt-2 block">
              If you leave them off, the App still works: fixed rules pick your video, your Recovery score uses only
              what you enter, and your streak stays private. Nothing is read from Apple Health until you tap Connect
              Apple Health and allow access in iOS, and nothing is posted to a club until you tap share.
            </span>
          </li>
          <li>
            You can change or withdraw any of them at any time in Profile &gt; Privacy and data. Turning off Apple
            Health storage there, or tapping Disconnect Apple Health in Profile &gt; Devices, deletes the readings we
            saved from it. If you take back access in the iOS Health settings, the App treats that the same way and
            deletes them. To turn Apple Health storage on later, tap Connect Apple Health in Profile &gt; Devices.
            You can withdraw the required consent by deleting your account (Profile &gt; Delete account), or by
            emailing us, and then we stop using your data and delete it within 30 days. Withdrawing does not affect
            what we did before.
          </li>
          <li>
            <B>Apple Health:</B> you control which categories we can read in the iOS Health settings. We never use
            Apple Health data for advertising, marketing or data brokering, and we never sell it.
          </li>
          <li>
            We keep a record of which consent version you accepted and when. If we change the wording, we ask you
            again, and your optional choices stay as they were unless you change them.
          </li>
        </List>
      </>
    ),
  },
  {
    id: "ai",
    title: "5. AI features",
    body: (
      <>
        <p>
          HealFitMe uses AI to pick the recovery video for your daily mission and to write the one-line reason under
          it. The reason is shown with the label &quot;Chosen because&quot;. There is no chat with the AI.
        </p>
        <List>
          <li>
            <B>Provider:</B> Claude, made by Anthropic, located in the United States. It acts as our processor under
            a data processing agreement.
          </li>
          <li>
            <B>What is sent:</B> numbers and categories only: your Recovery scores for the last 14 days; today&apos;s
            check-in (sleep hours, soreness, energy, pain yes/no); today&apos;s activities (type, minutes, effort,
            distance, water, breaks, sleep hours); how many sessions you did today; your sports, goal, age band (for
            example 30 to 39, never your birth year), training days a week, preferred recovery types, preferred
            session length and minutes available today; injured body areas; equipment; which videos you watched in
            the last 14 days; counts of sessions you finished, stopped and skipped (with the skip reason) over the
            last 14 days; and for your last three rated sessions the type, intensity, how you felt and how hard it
            was. We also send the list of videos it can pick from.
          </li>
          <li>
            <B>What is not sent:</B> your name, email address, user ID, birth year or month, sex, height, weight,
            body fat, muscle mass, meals, calories, raw Apple Health readings, club activity, or anything you type.
          </li>
          <li>
            <B>Only with your consent.</B> Nothing is sent unless you turned on the AI choice in section 4, and the
            server checks that every time. You can turn it off in Profile &gt; Privacy and data. When it is off, or
            when the AI is unavailable or its answer fails our checks, the App picks a video with fixed rules
            instead.
          </li>
          <li>
            <B>No training, limited storage.</B> Under Anthropic&apos;s commercial terms, it does not use data sent
            through its API to train its models, and it keeps it only for a limited period for safety and abuse
            checks. See Anthropic&apos;s current terms for the exact period.
          </li>
          <li>
            <B>No automated decisions with legal effect.</B> Your Recovery score is a fixed formula, not AI. The AI
            only chooses one video from a list that has already been filtered for safety, for example around your
            pain and injuries. None of this has legal or similarly significant effects on you, and you can ignore it.
            You can ask for a person to review any output by emailing us.
          </li>
          <li>
            <B>AI can be wrong.</B> Outputs are not medical advice. See the{" "}
            <Link href="/terms" className="text-blue-deep underline underline-offset-2">
              Terms
            </Link>
            .
          </li>
        </List>
      </>
    ),
  },
  {
    id: "clubs",
    title: "6. Clubs and community",
    body: (
      <List>
        <li>
          <B>What other club members see when you join:</B> your display name and that you are in the club. The App
          tells you this before you join. You can leave your club at any time.
        </li>
        <li>
          <B>Your streak is opt-in.</B> Only if you turn on &quot;Show my streak to my club&quot; (when you sign up
          or later in Profile &gt; Privacy and data) do the members of your club see how many days in a row you
          checked in, and never what you answered. It is not shown to people who have blocked you or whom you
          blocked. A streak can reveal when you train, so only turn it on if you are comfortable with that. Turning
          it off hides it straight away.
        </li>
        <li>
          <B>Posts are opt-in.</B> Nothing is posted unless you tap share, and you can post once a day per club. A
          post shows your display name, score, missions done, the session you did, its minutes and intensity, and
          how it felt. This is health-related information, so only post what you are comfortable sharing.
        </li>
        <li>
          <B>Reactions and comments.</B> Other members can react to your posts and comment. Comments are free text
          up to 280 characters. They are checked by a fixed word list (no AI) for links, contact details and blocked
          words. Do not include health or personal details about other people.
        </li>
        <li>
          <B>Blocks and hidden posts</B> are stored so the App can apply them. People you block cannot see your posts
          and you cannot see theirs.
        </li>
        <li>
          <B>Reports:</B> when you report a post or comment, we store your user ID, the reported person&apos;s ID,
          the reason, and a copy of the post or comment text so we can review it, even if the original is later
          removed. We review reports ourselves. We keep a report for 12 months after we have reviewed it, then
          delete it.
        </li>
        <li>
          <B>When you delete your account,</B> your profile, posts, reactions, comments, blocks and hidden posts are
          deleted straight away. Reports about you by other people are kept for the period above, with the
          reporter&apos;s link removed. Comments you remove yourself are hidden from other people at once and deleted
          from our database 30 days later.
        </li>
      </List>
    ),
  },
  {
    id: "sharing",
    title: "7. Who we share data with",
    body: (
      <>
        <p>
          We share personal data only with the service providers below, who process it on our behalf under data
          processing terms (GDPR Art. 28), and with other users where described in section 6.
        </p>
        <List>
          <li>
            <B>Supabase:</B> database, sign-in, server functions, confirmation emails, logs and the waitlist.
            Receives all data in sections 2 and 3 except the Wrapped image, the data Google gets, and website
            statistics. Our project is hosted in the EU. Supabase&apos;s parent company is in the United States.
          </li>
          <li>
            <B>Anthropic (Claude):</B> picks your mission video. Receives only the data described in section 5.
            Location: United States.
          </li>
          <li>
            <B>Resend:</B> sends the one email we send before deleting an unused account. Receives your email address
            and the message. Location: United States.
          </li>
          <li>
            <B>RevenueCat:</B> manages subscriptions. Receives your app user ID and subscription status. Location:
            United States.
          </li>
          <li>
            <B>Apple:</B> App Store billing, Apple Health on your device, push delivery and TestFlight. Apple
            receives purchase and device data under its own policies. Apple Health data stays on your device until
            you connect it to HealFitMe. Worldwide.
          </li>
          <li>
            <B>Expo:</B> builds the App, delivers app updates and push notifications, and hosts the email
            confirmation page. Receives your device push token and, on that page, visitor IP addresses. It does not
            receive your health or profile data. Location: United States.
          </li>
          <li>
            <B>Vercel:</B> hosts this website and the email confirmation page, receives visitor IP addresses, and
            provides the anonymous website statistics in section 3. Location: United States.
          </li>
          <li>
            <B>Google (Fonts):</B> receives the IP address of anyone who opens the email confirmation page.
          </li>
        </List>
        <p>
          We may also disclose data when the law requires it, such as a court order, or when needed to protect
          someone&apos;s safety or investigate fraud. We may use data that has been anonymised so it can no longer
          identify you to improve the App. We do not sell your data.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "8. International transfers",
    body: (
      <>
        <p>
          Our database is in the EU. Some of our providers process data outside the EEA and the UK, including in the
          United States (Anthropic, Vercel, and Supabase&apos;s parent company), and Google and Apple operate
          worldwide. When your data leaves the EEA or UK, we rely on one of these safeguards:
        </p>
        <List>
          <li>The provider is certified under the EU-US Data Privacy Framework (an EU adequacy decision), or</li>
          <li>
            The provider has signed the European Commission&apos;s Standard Contractual Clauses (and the UK Addendum
            where needed) in its data processing terms, together with extra safeguards such as encryption in transit.
          </li>
        </List>
        <p>You can email us for a copy of the safeguards that apply to a specific provider.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "9. How long we keep your data",
    body: (
      <>
        <List>
          <li>
            <B>Account, profile, fitness profile, health data, Apple Health data, club data and consent record:</B>{" "}
            until you delete your account. Deleting your account removes them from our database immediately. Backups
            made by Supabase are overwritten on its normal schedule. We never restore a deleted account&apos;s data.
          </li>
          <li>
            <B>Individual entries:</B> the App does not yet let you delete past check-ins, activities or Apple Health
            days one by one. Email us and we will delete or correct them within 30 days.
          </li>
          <li>
            <B>Reports and moderation records:</B> deleted automatically 12 months after the report is reviewed.
          </li>
          <li>
            <B>Comments you removed:</B> deleted automatically 30 days after you remove them.
          </li>
          <li>
            <B>Waitlist and quiz answers:</B> as described in section 3.
          </li>
          <li>
            <B>Technical logs (IP address, request metadata):</B> held by Supabase, Expo, Vercel and Google under
            their standard settings, which we have not changed.
          </li>
          <li>
            <B>Subscription records:</B> as long as tax and accounting law requires, held by Apple and RevenueCat.
          </li>
          <li>
            <B>Deletion records:</B> we keep a count of when an account was deleted (a date only, with nothing that
            identifies you), to show deletions happen.
          </li>
          <li>
            <B>Anonymised data:</B> indefinitely, because it can no longer identify you.
          </li>
          <li>
            <B>Inactive accounts:</B> if you do not use the App for 24 months (no sign-in, no open app session,
            nothing logged), we email you to say the account will be deleted in 30 days. If you open the App and
            sign in before then, the warning is cancelled. If you do not, the account and everything in it is
            deleted the way Profile &gt; Delete account does it. This runs automatically every day. We never delete
            an account without having sent that email first.
          </li>
        </List>
        <p>We keep data longer only if the law requires it or we need it to handle a legal claim.</p>
      </>
    ),
  },
  {
    id: "rights",
    title: "10. Your rights",
    body: (
      <>
        <p>You have the right to:</p>
        <List>
          <li>
            <B>Access</B> the personal data we hold about you and get a copy.
          </li>
          <li>
            <B>Correct</B> data that is wrong or incomplete.
          </li>
          <li>
            <B>Delete</B> your data (&quot;right to be forgotten&quot;).
          </li>
          <li>
            <B>Restrict</B> how we use your data while a dispute is resolved.
          </li>
          <li>
            <B>Port</B> your data: get it in a common, machine-readable format, or have it sent to another service.
          </li>
          <li>
            <B>Object</B> to processing based on our legitimate interests.
          </li>
          <li>
            <B>Withdraw consent</B> at any time, as described in sections 3 and 4.
          </li>
          <li>
            <B>Not be subject to solely automated decisions</B> with legal or similarly significant effects, and ask
            for human review.
          </li>
        </List>
        <p>
          <B>How to use them:</B> you can edit your profile answers, leave your club, switch the three optional
          choices on or off, disconnect Apple Health (which deletes the readings we stored) and delete your account
          in the App. For everything else (a copy of your data, deleting or correcting past entries, leaving the
          waitlist, objecting, restricting) email <Email />. The App does not yet have an export button, so we send
          you your data by email as a file in JSON format. We reply within one month (extendable by two months for
          complex requests, and we will tell you if so). It is free. We may ask you to confirm your identity first.
        </p>
        <p>
          <B>Complaints:</B> you can complain to the data protection authority in the country where you live or
          work. EU authorities are listed on the EDPB website. In the UK, contact the Information Commissioner&apos;s
          Office.
        </p>
        <p>
          <B>California residents (CCPA/CPRA):</B> you can ask what personal information we collect, ask us to delete
          or correct it, limit use of sensitive personal information, and you will not be treated differently for
          using these rights. We do not sell or share personal information for cross-context behavioural
          advertising. Email us to make a request.
        </p>
        <p>
          <B>Other US states:</B> some states, such as Washington, give extra rights over consumer health data. Email
          us and we will honour them.
        </p>
      </>
    ),
  },
  {
    id: "other",
    title: "11. Children, security, and other details",
    body: (
      <>
        <p>
          <B>Children.</B> HealFitMe is for adults aged 18 and over. We ask for your birth year and month and for you
          to confirm you are 18 or older, and the App does not let you continue if you are under 18. We cannot check
          your age independently. If we learn that a child has an account or is on the waitlist, we delete their
          data. Parents who think this has happened can email us.
        </p>
        <p>
          <B>Security.</B> Everything is stored in one Supabase project. Every database table has row-level
          security, so each person can only reach their own data and what the club features show. Data is encrypted
          in transit, and Supabase encrypts its storage at rest. Passwords are hashed and your sign-in is kept in the
          iPhone keychain. The server keys that can read all data are kept only in server functions, never in the
          App or the browser. No system is perfectly secure, so please use a strong, unique password.
        </p>
        <p>
          <B>Data breaches.</B> If a breach puts your rights at risk, we notify the data protection authority within
          72 hours where required. If the risk to you is high, we also tell you without undue delay, explaining what
          happened and what we are doing about it.
        </p>
        <p>
          <B>Emails.</B> The App sends service emails only, such as account confirmation, password reset, and the one
          warning before an unused account is deleted. Reminders you turn on are notifications created on your own
          phone, not emails. The only other emails we send go to people who joined the waitlist (section 3).
        </p>
        <p>
          <B>Cookies and tracking.</B> The App has no advertising trackers, analytics, or crash reporting. The email
          confirmation page loads fonts from Google, as described in section 2. The Site uses cookieless, anonymous
          statistics as described in section 3. If we add anything non-essential, we will ask for your consent first.
        </p>
        <p>
          <B>Changes.</B> If we make material changes, we will tell you in the App or by email at least 30 days
          beforehand, and ask for your consent again where the law requires it. Earlier versions are available on
          request.
        </p>
        <p>
          <B>Contact.</B> Questions or requests: <Email />
        </p>
      </>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      effective="27 November 2026"
      intro={
        <p>
          This policy explains what personal data the HealFitMe iPhone app and this website collect, why, who
          receives it, how long we keep it, and what rights you have. It applies to the HealFitMe app, the email
          confirmation page and this website, including the waitlist (together, the &quot;App&quot; and the
          &quot;Site&quot;). It is written to meet the EU and UK GDPR and applies to everyone, wherever you live.
        </p>
      }
      sections={SECTIONS}
    />
  );
}
