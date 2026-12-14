import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Privacy notice", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <>
      <PageIntro eyebrow="Privacy" title="Privacy notice">Plain-language summary of what we collect and why. Last updated 14 December 2026.</PageIntro>
      <div className="container-page py-12">
        <Prose>
          <p>This notice is written to follow the principles of India’s Digital Personal Data Protection Act, 2023. It is a draft for an early-stage service and will be reviewed before wider launch.</p>
          <h2>What we collect</h2>
          <ul>
            <li><strong>Account:</strong> your name, email address and password (stored by our authentication provider, never in plain text).</li>
            <li><strong>Profile (volunteers):</strong> optional headline, bio, city, state, skills, causes and availability, plus your confirmation that you are 18 or older.</li>
            <li><strong>Activity:</strong> applications, saved opportunities, check-ins, confirmed hours and notifications.</li>
            <li><strong>Organisations:</strong> details you provide for review, including an optional registration reference that is visible only to administrators.</li>
            <li><strong>Contact form:</strong> your name, email and message.</li>
          </ul>
          <p>We do not collect Aadhaar numbers, other government ID numbers, biometric data or precise location.</p>
          <h2>Why we use it</h2>
          <p>To run the service you sign up for: showing opportunities, sending your application to the organisation you choose, recording attendance and confirming hours, issuing certificates, and keeping the platform safe through moderation.</p>
          <h2>Who sees it</h2>
          <ul>
            <li>Organisations see your profile and note only when you apply to them, and your attendance records for their own opportunities.</li>
            <li>Anyone with your certificate code can see the details on that certificate: your name, the opportunity, the organisation, the date and the hours.</li>
            <li>Administrators can see account data to review reports and keep the service safe. Their actions are logged.</li>
          </ul>
          <p>We do not sell personal data or use it for advertising.</p>
          <h2>Where it is stored</h2>
          <p>Data is stored with our database and hosting providers (Supabase and Cloudflare). Access is restricted by row-level security rules in the database.</p>
          <h2>Your choices</h2>
          <p>You can edit your profile at any time, withdraw applications, and ask us to correct or delete your data through the contact page. When we delete an account we also delete its applications and records, which removes any certificates linked to it.</p>
        </Prose>
      </div>
    </>
  );
}
