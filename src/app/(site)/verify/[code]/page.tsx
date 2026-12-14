import type { Metadata } from "next";
import Link from "next/link";
import { verifyCertificate } from "@/lib/data/public";
import { formatDate, formatHours } from "@/lib/format";
import { DemoBadge } from "@/components/ui";
import { IconCheck, IconX } from "@/components/icons";

export const metadata: Metadata = { title: "Certificate check", robots: { index: false } };

export default async function VerifyCode({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const r = await verifyCertificate(code);
  const valid = r?.status === "verified";
  return (
    <div className="container-page py-16">
      <div className="mx-auto max-w-xl">
        <div className={`card overflow-hidden ${valid ? "" : "border-danger/30"}`}>
          <div className={`flex items-center gap-3 px-6 py-5 ${valid ? "bg-verified-50 text-verified" : "bg-danger-50 text-danger"}`}>
            {valid ? <IconCheck className="h-6 w-6" /> : <IconX className="h-6 w-6" />}
            <p className="font-semibold">{valid ? "This certificate is valid" : r ? "This record has been withdrawn by the organisation" : "No certificate matches this code"}</p>
            {r?.is_demo && <DemoBadge className="ml-auto" />}
          </div>
          {r && (
            <dl className="grid gap-4 p-6 text-sm sm:grid-cols-2">
              <Item label="Volunteer">{r.volunteer_name}</Item>
              <Item label="Hours confirmed">{formatHours(r.hours)}</Item>
              <Item label="Opportunity">{r.opportunity_title}</Item>
              <Item label="Organisation"><Link href={`/organisations/${r.organisation_slug}`} className="link">{r.organisation_name}</Link></Item>
              <Item label="Date">{formatDate(r.participated_on)}</Item>
              <Item label="Confirmed on">{formatDate(r.verified_at)}</Item>
              <Item label="Attendance method">{r.method === "qr_code" ? "Rotating-code check-in" : "Recorded by the organisation"}</Item>
              <Item label="Code"><span className="font-mono">{code.toUpperCase()}</span></Item>
            </dl>
          )}
          {!r && <p className="p-6 text-sm text-muted">Check the code for typing mistakes. Codes are 12 characters, using the digits 0–9 and letters A–F.</p>}
        </div>
        <p className="mt-6 text-center text-sm text-muted"><Link href="/verify" className="link">Check another code</Link> · <Link href="/trust" className="link">How records are verified</Link></p>
      </div>
    </div>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><dt className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</dt><dd className="mt-1 text-ink">{children}</dd></div>;
}
