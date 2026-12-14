import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Terms of use", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <>
      <PageIntro eyebrow="Terms" title="Terms of use">Draft terms for early access. Last updated 14 December 2026.</PageIntro>
      <div className="container-page py-12">
        <Prose>
          <h2>The service</h2>
          <p>Volunteer Connect is an early-stage platform that lists volunteering opportunities published by organisations and helps them coordinate volunteers. We are not the organiser of any opportunity, and we are not a party to the arrangement between a volunteer and an organisation.</p>
          <h2>Eligibility</h2>
          <p>You must be 18 or older to create an account.</p>
          <h2>Volunteers agree to</h2>
          <ul>
            <li>Provide accurate profile information.</li>
            <li>Check in only for sessions they actually attend.</li>
            <li>Follow the safety and conduct instructions of the host organisation.</li>
          </ul>
          <h2>Organisations agree to</h2>
          <ul>
            <li>Provide accurate details for review and keep them up to date.</li>
            <li>Publish honest listings and never charge volunteers a fee to take part.</li>
            <li>Confirm hours only for people who took part, and handle volunteer data only for coordinating their activities.</li>
            <li>Take responsibility for the safety arrangements of their activities.</li>
          </ul>
          <h2>Moderation</h2>
          <p>We may decline, suspend or remove any organisation, listing or account that breaks these terms or puts others at risk, and we may withdraw records that were not genuine.</p>
          <h2>No warranty</h2>
          <p>The service is provided as it is during early access. Verification reduces risk but cannot remove it. Please use your own judgement before attending any activity.</p>
        </Prose>
      </div>
    </>
  );
}
