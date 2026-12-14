import Link from "next/link";
import { requireViewer } from "@/lib/viewer";
import { myRecords } from "@/lib/data/volunteer";
import { DashHeader } from "@/components/AppShell";
import { EmptyState, DemoBadge } from "@/components/ui";
import { formatDate, formatHours } from "@/lib/format";
import { IconAward } from "@/components/icons";

export default async function Certificates() {
  const v = await requireViewer("/dashboard/certificates", ["volunteer"]);
  const certs = (await myRecords(v)).filter((r) => r.status === "verified" && r.certificate_code);
  return (
    <>
      <DashHeader title="Certificates and verified records" description="Issued only for participation the organisation confirmed. Share the code or link with anyone who needs to check it." />
      {certs.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {certs.map((r) => (
            <Link key={r.id} href={`/dashboard/certificates/${r.id}`} className="card flex gap-4 p-5 hover:shadow-[var(--shadow-lift)]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-marigold-50 text-marigold-600"><IconAward className="h-6 w-6" /></span>
              <div>
                <p className="font-semibold text-ink">{r.opportunity?.title} {r.opportunity?.is_demo && <DemoBadge />}</p>
                <p className="text-sm text-muted">{r.organisation?.name} · {formatDate(r.checked_in_at)} · {formatHours(r.hours)}</p>
                <p className="mt-1 font-mono text-xs text-ink-soft">{r.certificate_code}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : <EmptyState title="No certificates yet">Certificates appear after an organisation confirms your hours.</EmptyState>}
    </>
  );
}
