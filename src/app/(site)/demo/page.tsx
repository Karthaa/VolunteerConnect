import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/config";
import { choosePersona } from "@/lib/actions/demo";
import { PageIntro } from "@/components/ui";
import { IconBuilding, IconShield, IconUser } from "@/components/icons";

export const metadata: Metadata = { title: "Explore the demo", robots: { index: false } };

const PERSONAS = [
  { id: "volunteer", icon: IconUser, title: "Volunteer", body: "Profile, recommended opportunities with reasons, applications, saved roles, participation history and certificates." },
  { id: "organisation", icon: IconBuilding, title: "Organisation coordinator", body: "Opportunities, the application queue, check-in sessions with a live rotating QR code, and hour confirmation." },
  { id: "admin", icon: IconShield, title: "Administrator", body: "Organisation verification queue, listing moderation, reports, user management and the audit log." },
];

export default function DemoPage() {
  if (!isDemoMode()) redirect("/login");
  return (
    <>
      <PageIntro eyebrow="Demonstration" title="Explore Volunteer Connect from every side">
        This build is not connected to a live database. Pick a role to open its dashboard with fictional sample data. Nothing you do here is saved.
      </PageIntro>
      <div className="container-page grid gap-5 py-12 md:grid-cols-3">
        {PERSONAS.map((p) => (
          <form key={p.id} action={choosePersona} className="card flex flex-col p-6">
            <input type="hidden" name="persona" value={p.id} />
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-peacock-50 text-peacock-700"><p.icon className="h-6 w-6" /></span>
            <h2 className="mt-4 text-lg font-semibold text-ink">{p.title}</h2>
            <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{p.body}</p>
            <button className="btn-primary mt-6">Open {p.title.toLowerCase()} view</button>
          </form>
        ))}
      </div>
    </>
  );
}
