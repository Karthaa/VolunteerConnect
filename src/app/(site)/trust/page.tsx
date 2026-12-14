import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Trust and safety", description: "How Volunteer Connect reviews organisations, moderates listings, verifies attendance and handles reports.", alternates: { canonical: "/trust" } };

export default function TrustPage() {
  return (
    <>
      <PageIntro eyebrow="Trust and safety" title="What “verified” means on Volunteer Connect">
        We would rather show fewer, trustworthy listings than many unchecked ones. This page explains each check, what it proves, and what it does not.
      </PageIntro>
      <div className="container-page py-14">
        <Prose>
          <h2>1. Organisation review</h2>
          <p>Every organisation starts as <strong>pending</strong>. An administrator reviews the details provided, which can include a website or public page, a contact email, and a registration reference such as an NGO Darpan unique ID or a trust or society registration. Only then can the organisation publish opportunities.</p>
          <p>The verified badge means our team checked that the organisation appears to be what it says it is. It is not an audit of its finances or a government certification. If an organisation changes its name or registration reference, it goes back to pending automatically.</p>

          <h2>2. Opportunity moderation</h2>
          <p>Verified organisations can publish directly. Listings from organisations that are not yet verified go into a review queue instead. Administrators can reject or close any listing, and every moderation decision is recorded in an audit log.</p>

          <h2>3. Attendance check-in</h2>
          <p>When a session starts, the organiser opens a check-in window and shows a QR code. The code is a six-digit value derived from a secret and the current minute, similar to the codes used by authenticator apps. It changes every 60 seconds, so a screenshot shared later stops working. The database only accepts a check-in from a volunteer whose application the organisation accepted.</p>
          <p>This makes casual misuse difficult. It is not proof of physical presence on its own, which is why the next step exists.</p>

          <h2>4. Organisation-confirmed hours</h2>
          <p>A check-in is recorded as <strong>awaiting verification</strong>. It becomes <strong>verified</strong> only when someone from the organisation confirms the hours. Volunteers cannot mark their own records verified, and the rule is enforced in the database, not only in the interface. Certificates are issued only for verified records.</p>

          <h2>5. Public certificate check</h2>
          <p>Each verified record has a 12-character code. Anyone can enter it at <Link href="/verify">volunteerconnect / verify</Link> to see the volunteer’s name, the opportunity, the organisation, the date and the hours. If an organisation later withdraws a record, the check page says so.</p>

          <h2>6. Reports and disputes</h2>
          <p>Anyone signed in can report an opportunity or organisation, for example if it asks for a fee, seems unsafe, or impersonates another group. Reports go to administrators, who can investigate, suspend an organisation, close a listing or suspend an account. Volunteers who disagree with a decision about their record can contact us, and we will review it with the organisation.</p>

          <h2>7. Your data</h2>
          <p>Volunteer profiles are private. Organisations see a volunteer’s profile only after that person applies to them. We do not collect Aadhaar or other government ID numbers from volunteers. See the <Link href="/privacy">privacy notice</Link>.</p>

          <h2>What we are still building</h2>
          <ul>
            <li>Document upload for organisation review, with private storage visible only to administrators.</li>
            <li>Optional location check for in-person sessions, with the volunteer’s consent.</li>
            <li>A volunteer feedback step after each session, so organisations are accountable too.</li>
          </ul>
        </Prose>
      </div>
    </>
  );
}
