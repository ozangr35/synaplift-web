import {
  LegalLink,
  LegalList,
  LegalPage,
  LegalSection,
} from "@/components/LegalPage";
import {
  companyName,
  companyCountry,
  kvkLegalFooter,
  kvkNumber,
  supportEmail,
} from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | SynapLift",
  description:
    "How SynapLift collects, uses, and protects your data, including AI Coach and Scan AI.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" lastUpdated="30 December 2026">
      <LegalSection title="1. Who we are">
        <p>
          <strong className="text-white">{companyName}</strong> (&quot;we&quot;, &quot;us&quot;)
          operates SynapLift, a strength-training mobile application with workout
          logging, progress tracking, and AI-powered coaching features. We are
          established in the{" "}
          <strong className="text-white">{companyCountry}</strong> (KVK: {kvkNumber}).
        </p>
        <p>
          Privacy contact:{" "}
          <LegalLink href={`mailto:${supportEmail}`}>{supportEmail}</LegalLink>
        </p>
        <p>
          This policy describes how we process personal data when you use the
          SynapLift mobile app and this website. It is designed to meet{" "}
          <strong className="text-white">GDPR / AVG</strong> (EU) transparency
          requirements and aligns with Apple App Store privacy expectations for
          health &amp; fitness apps.
        </p>
      </LegalSection>

      <LegalSection title="2. Data we collect">
        <p>Depending on how you use SynapLift, we may process:</p>
        <LegalList
          items={[
            "Account data: email address (when provided by Apple or Google sign-in), display name, and sign-in identifiers. Sign-in is required before you can use the app (there is no guest mode), via Sign in with Apple or Google. SynapLift Pro is tied to your account.",
            "Training data: goals, experience level, training preferences, and workout history (exercises, sets, reps, volume, personal records).",
            "Body profile (optional): age, gender, height and latest body weight. These are stored in your account only if you consent to health data processing. You can skip gender, height and weight and use the app without them. We ask your age to confirm you are 18 or older; this step is required.",
            "Kept on your phone only: your body measurements and your body-weight history.",
            "AI Coach data: text messages you send to the coach and optional photos you attach in chat. Your Coach chat history is stored on your phone, not on our servers.",
            "Subscription status: whether you have SynapLift Pro (billing is handled by Apple; we do not store your payment card details).",
            "Technical data: app version and device type; your device's vendor identifier (IDFV) and IP address, which our subscription partner receives; app attestation checks that confirm requests come from the genuine SynapLift app; and usage and rate-limit records linked to your account, used to apply fair use and protect our services.",
          ]}
        />
        <p>
          Health and fitness-related data may qualify as{" "}
          <strong className="text-white">special category data</strong> under
          GDPR Article 9. We process your body profile only with your{" "}
          <strong className="text-white">explicit consent</strong>, which is
          optional and separate from creating an account. AI features ask for
          their own consent before any data is sent. You can withdraw health
          consent in{" "}
          <strong className="text-white">Settings → Health data</strong>: your
          age, height, weight and gender are then deleted from our servers, and
          your workouts stay.
        </p>
        <p>
          <strong className="text-white">Apple Health (optional, iPhone):</strong>{" "}
          if you turn on Settings → Apple Health, SynapLift writes each finished
          workout to Apple Health as strength training, with its start and end
          time. SynapLift does not read any data from Apple Health. Nothing from
          Apple Health is sent to our servers, to Google&apos;s AI, or to any other
          third party, and it is never used for advertising or marketing. You can
          turn this off in the app at any time, or remove SynapLift&apos;s access
          in the Health app.
        </p>
      </LegalSection>

      <LegalSection title="3. AI processing and image data (Scan AI & Coach)">
        <p>
          To provide personalized coaching and physique analysis (including{" "}
          <strong className="text-white">Scan AI</strong> and photo messages in
          AI Coach), SynapLift requires access to your device&apos;s{" "}
          <strong className="text-white">camera and photo library</strong> when
          you choose to upload images.
        </p>
        <LegalList
          items={[
            "Google's AI: AI Coach and Scan AI send your messages, recent chat and photos through our servers to Google's AI, processed in the United States and possibly other countries where Google operates, to write a reply. To personalize replies we also send your goals, experience level, training days and a summary of your last 30 workouts, and, if you gave health consent, your age, height, weight and gender. We do not send your name, email or device ID.",
            "How long Google keeps it: Google may keep what is sent and the replies for a limited time (55 days under its current policy), only to detect and prevent abuse and to meet legal requirements.",
            "No biometric identification: SynapLift does not use your photos for facial recognition, biometric identity verification, or permanent user tracking.",
            "Data retention & protection: We do not store your photos or Scan AI results on our servers. Photos you send in Coach stay on your phone until you clear the chat. They are not sold or used for advertising.",
            "User control: You can revoke camera or photo-library permissions at any time in your iPhone Settings. Without permission, you can still use text-based coaching where available.",
            "Age confirmation: Before your first scan you confirm \"I am 18 or older and this is a photo of me.\" Scan may refuse a photo of someone who appears to be under 18. Use one adult per photo.",
          ]}
        />
        <p>
          <strong className="text-white">Third-party AI (Apple Guideline 5.1.2):</strong>{" "}
          Before your content is sent for AI analysis, the SynapLift app shows you
          an in-app disclosure naming the provider and asking for{" "}
          <strong className="text-white">explicit permission</strong>. A general
          terms checkbox alone is not sufficient. You must consent to AI
          sharing inside the app.
        </p>
      </LegalSection>

      <LegalSection title="4. Why we use your data (legal bases)">
        <LegalList
          items={[
            "Contract: to provide workout logging, sync your data, and operate your account.",
            "Explicit consent: for your body profile (optional), and for AI Coach and Scan AI.",
            "Legitimate interests: security, fraud prevention, and improving app stability (balanced against your rights).",
            "Legal obligation: where we must retain limited records (e.g. tax-related billing metadata from platforms).",
          ]}
        />
      </LegalSection>

      <LegalSection title="5. Who we share data with">
        <p>We do not sell your personal data. We use trusted processors:</p>
        <LegalList
          items={[
            "Google: sign-in, database and server functions (Google Cloud), and Google's AI for AI Coach and Scan AI (processing may occur in the EU, the United States and other countries where Google operates).",
            "Our subscription partner: manages subscriptions. It receives your account ID and purchase history to confirm whether you have SynapLift Pro (Apple handles payment).",
            "The Apple App Store: in-app purchases and subscriptions (we do not receive your full card details).",
          ]}
        />
        <p>
          Each processor is bound by contractual data-protection obligations.
          Links to their policies are available on request.
        </p>
      </LegalSection>

      <LegalSection title="6. Retention">
        <LegalList
          items={[
            "Account & workout data: kept while your account is active. You may delete your account in Settings.",
            "After account deletion: personal data is removed from active systems within a reasonable period; copies in Google's systems, including backups, are deleted within 180 days.",
            "AI photos: not stored on our servers. Google may keep them for a limited time, only to detect and prevent abuse and to meet legal requirements. Coach photos stay on your phone until you clear the chat.",
            "Support emails: up to 24 months unless a longer period is required by law.",
          ]}
        />
      </LegalSection>

      <LegalSection title="7. Your rights (GDPR / AVG)">
        <p>If you are in the EEA (including the Netherlands), you may:</p>
        <LegalList
          items={[
            "Access, correct, or delete your personal data.",
            "Restrict or object to certain processing.",
            "Withdraw consent at any time: health data in Settings → Health data, AI features in Settings → Privacy & AI (Coach and Scan then stay off until you allow them again).",
            "Request data portability where applicable.",
            "Lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens) at autoriteitpersoonsgegevens.nl.",
          ]}
        />
        <p>
          To exercise your rights, email{" "}
          <LegalLink href="mailto:synaplift@outlook.com">synaplift@outlook.com</LegalLink>{" "}
          or delete your account in the app (Settings → Delete account).
        </p>
      </LegalSection>

      <LegalSection title="8. Account deletion">
        <p>
          You can delete your SynapLift account from{" "}
          <strong className="text-white">Settings → Delete account</strong> in
          the app. This removes your profile and workout data from our active
          systems and signs you out of linked services.
        </p>
        <p>
          <strong className="text-white">Important:</strong> Deleting your
          account does <em>not</em> cancel an active SynapLift Pro subscription
          billed through the Apple App Store. Cancel subscriptions in{" "}
          <strong className="text-white">
            iOS Settings → your name → Subscriptions
          </strong>.
        </p>
      </LegalSection>

      <LegalSection title="9. Children">
        <p>
          SynapLift is not intended for users under{" "}
          <strong className="text-white">18 years of age</strong>. We do not
          knowingly collect data from minors. Contact us if you believe a minor
          has created an account.
        </p>
      </LegalSection>

      <LegalSection title="10. International transfers">
        <p>
          Some processors (e.g. Google) may process data in the United States or
          other countries. We rely on appropriate safeguards such as Standard
          Contractual Clauses where required by GDPR.
        </p>
      </LegalSection>

      <LegalSection title="11. Security">
        <p>
          We use encryption in transit, access controls, and additional checks on
          AI features. No method of transmission over the internet is 100% secure;
          we work to protect your data using industry-standard measures.
        </p>
      </LegalSection>

      <LegalSection title="12. Changes">
        <p>
          We may update this policy. Material changes will be reflected on this
          page with a new &quot;Last updated&quot; date. Continued use of SynapLift
          after changes constitutes acceptance where permitted by law.
        </p>
      </LegalSection>

      <LegalSection title="13. Contact">
        <p>
          {kvkLegalFooter}
          <br />
          <LegalLink href="mailto:synaplift@outlook.com">synaplift@outlook.com</LegalLink>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
