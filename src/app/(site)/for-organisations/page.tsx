import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { Prose } from "@/components/Prose";
import { SOURCES } from "@/content/research";

export const metadata: Metadata = { title: "For organisations", description: "Publish volunteer roles, manage applications, run QR check-in and confirm hours on Volunteer Connect. Free while we are in early access.", alternates: { canonical: "/for-organisations" } };

export default function ForOrganisations() {
  return (
    <>
      <PageIntro eyebrow="For organisations" title="Volunteer coordination without the spreadsheet chase" actions={<><Link href="/signup?as=organisation" className="btn-primary">Register your organisation</Link><Link href="/contact" className="btn-secondary">Talk to us first</Link></>}>
        Built for NGOs, community groups, colleges and CSR teams that run volunteer activities but do not have a full-time volunteer manager.
      </PageIntro>
      <div className="container-page py-14">
        <Prose>
          <p>
            In a survey of Indian nonprofits by GivingTuesday India, about a quarter said they had no dedicated volunteer management team, and lack of awareness of opportunities was one of the main reasons people did not volunteer (<a href={SOURCES.givingTuesday} target="_blank" rel="noreferrer">source</a>). Volunteer Connect is designed for that situation: a light tool that one coordinator can run alongside everything else.
          </p>
          <h2>What you can do today</h2>
          <ul>
            <li><strong>Organisation profile</strong> with causes, location and a verified badge after review.</li>
            <li><strong>Opportunity listings</strong> with dates, format, location, time per session, places, skills and requirements. Save as draft, publish, close or reopen.</li>
            <li><strong>Application queue</strong> showing each applicant’s note, skills and city. Shortlist, accept or decline with a message, and the volunteer is notified.</li>
            <li><strong>QR check-in sessions</strong> with a code that changes every minute. Only accepted volunteers can check in.</li>
            <li><strong>Manual attendance</strong> for volunteers without a smartphone.</li>
            <li><strong>Hour confirmation</strong>, which turns a check-in into a verified record with a public certificate link.</li>
            <li><strong>Participation overview</strong> totalling verified hours and volunteers by opportunity.</li>
          </ul>
          <h2>What it costs</h2>
          <p>
            Nothing during early access. Volunteers will never be charged. In future we may offer paid tools for larger institutions and CSR programmes, such as reporting exports and multi-team management, but core listing and coordination for small organisations are intended to stay free.
          </p>
          <h2>What we ask of you</h2>
          <ul>
            <li>Accurate details for review: a website or public page, and a registration reference if you have one (for example an NGO Darpan ID, trust or society registration).</li>
            <li>Honest listings. Never charge volunteers a fee to take part.</li>
            <li>Only confirm hours for people who actually took part.</li>
          </ul>
        </Prose>
      </div>
    </>
  );
}
