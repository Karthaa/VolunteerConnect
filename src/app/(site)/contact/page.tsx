import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Volunteer Connect about volunteering, listing an organisation or partnerships.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Talk to us">
        Questions about volunteering, listing your organisation, partnering with a college or CSR programme, or reporting a problem. We read every message.
      </PageIntro>
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr]">
        <ContactForm />
        <aside className="space-y-4 text-sm text-ink-soft">
          <div className="card p-6">
            <p className="font-semibold text-ink">Reporting a listing?</p>
            <p className="mt-1">Use the “Report this opportunity” option on the listing itself. It goes straight to our review queue with the details attached.</p>
          </div>
          <div className="card p-6">
            <p className="font-semibold text-ink">Response times</p>
            <p className="mt-1">We are a small early-stage team. We aim to reply within a few working days.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
