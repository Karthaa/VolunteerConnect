import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Frequently asked questions", description: "Answers about volunteering, organisations, verification, certificates and privacy on Volunteer Connect.", alternates: { canonical: "/faq" } };

const FAQ: { q: string; a: string }[] = [
  { q: "Is Volunteer Connect free?", a: "Yes. Volunteers will never be charged. Organisations can use it free during early access." },
  { q: "Who can volunteer?", a: "Anyone in India aged 18 or over can create a volunteer profile. Under-18 participation needs parental consent and safeguards we have not built yet, so it is not supported for now." },
  { q: "Is Volunteer Connect an NGO?", a: "No. It is an early-stage technology initiative that connects volunteers with organisations. It is not a registered charity and has no government affiliation." },
  { q: "How do you check organisations?", a: "An administrator reviews each organisation’s details, such as its website or public page and any registration reference, before it can publish. The badge means we reviewed it; it is not a financial audit." },
  { q: "What makes a participation record “verified”?", a: "You check in with the organiser’s rotating code (or the organiser records you manually), and then the organisation confirms your hours. Only then is the record verified and a certificate issued." },
  { q: "Can a college or employer check my certificate?", a: "Yes. Every verified record has a 12-character code. Anyone can enter it on the certificate check page to confirm the details." },
  { q: "An organisation asked me to pay to volunteer. What should I do?", a: "Do not pay. Report the listing using the report option on the opportunity page, and we will review it." },
  { q: "Who can see my profile?", a: "Only you, administrators, and organisations you apply to. Your profile is never shown publicly. Your name appears on a certificate check only if someone has your certificate code." },
  { q: "Do you collect Aadhaar or ID numbers?", a: "No. We do not ask volunteers for government ID numbers." },
  { q: "Can I delete my account?", a: "Yes. Contact us from the email address on your account and we will delete it, along with your applications and records." },
];

export default function FaqPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageIntro eyebrow="FAQ" title="Frequently asked questions" />
      <div className="container-page py-12">
        <div className="max-w-3xl divide-y divide-line rounded-[var(--radius-card)] border border-line bg-surface">
          {FAQ.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                {f.q}
                <span aria-hidden className="text-xl text-peacock-700 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">Still have a question? <Link href="/contact" className="link">Contact us</Link>.</p>
      </div>
    </>
  );
}
