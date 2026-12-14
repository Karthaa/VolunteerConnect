import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui";
import { IconAward, IconCheck, IconQr, IconSearch, IconUsers, IconBuilding, IconShield, IconChart } from "@/components/icons";

export const metadata: Metadata = { title: "How it works", description: "How volunteers and organisations use Volunteer Connect, from discovery to verified participation.", alternates: { canonical: "/how-it-works" } };

const VOLUNTEER = [
  [IconUsers, "Create a profile", "Add your causes, skills, city and when you are usually free. You must be 18 or older. Your profile is private: organisations only see it when you apply to them."],
  [IconSearch, "Find a role", "Search and filter by cause, state and format. Recommendations explain why they were suggested, for example “in your city” or “uses your skills: teaching”."],
  [IconCheck, "Apply and get a decision", "Send a short note. The organisation can shortlist, accept or decline, and you get a notification each time."],
  [IconQr, "Check in on the day", "Scan the QR code the organiser shows, or type the 6-digit code. It changes every minute and only works for accepted volunteers."],
  [IconAward, "Receive a verified record", "After the session the organisation confirms your hours. Your record becomes verified and gets a certificate link anyone can check."],
] as const;

const ORG = [
  [IconBuilding, "Register and get reviewed", "Create an organisation profile with your registration details. An administrator reviews it before your listings go public."],
  [IconSearch, "Publish clear opportunities", "Describe what volunteers will do, when, where, for how long, and any requirements. You can save drafts first."],
  [IconUsers, "Choose your volunteers", "Review applications with each person’s note, skills and city. Shortlist, accept or decline with an optional message."],
  [IconQr, "Run check-in", "Open a check-in session and show the rotating code on a phone or laptop. If a volunteer has no phone, record them manually."],
  [IconShield, "Confirm hours", "Enter the hours each person contributed. Only confirmed records count, and you can reject a check-in that was not genuine."],
  [IconChart, "See your participation", "Your dashboard totals verified hours and volunteers by opportunity, from records you confirmed."],
] as const;

export default function HowItWorks() {
  return (
    <>
      <PageIntro eyebrow="How it works" title="Simple for volunteers. Structured for organisations.">
        Volunteer Connect covers the full cycle: discovery, application, selection, attendance and verification. Here is what each side does.
      </PageIntro>
      <div className="container-page grid gap-16 py-16 lg:grid-cols-2">
        <Steps title="If you want to volunteer" steps={VOLUNTEER} cta={<Link href="/signup?as=volunteer" className="btn-primary">Create a volunteer profile</Link>} />
        <Steps title="If your organisation needs volunteers" steps={ORG} cta={<Link href="/signup?as=organisation" className="btn-primary">Register your organisation</Link>} />
      </div>
    </>
  );
}

function Steps({ title, steps, cta }: { title: string; steps: readonly (readonly [typeof IconUsers, string, string])[]; cta: React.ReactNode }) {
  return (
    <section>
      <h2 className="display text-3xl text-ink">{title}</h2>
      <ol className="mt-8 space-y-0">
        {steps.map(([Icon, t, d], i) => (
          <li key={t} className="relative flex gap-5 pb-8 last:pb-0">
            {i < steps.length - 1 && <span aria-hidden className="absolute left-5 top-11 h-[calc(100%-2.75rem)] w-px bg-line-strong" />}
            <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-peacock-700"><Icon className="h-5 w-5" /></span>
            <div>
              <h3 className="font-semibold text-ink">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8">{cta}</div>
    </section>
  );
}
