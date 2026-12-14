import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { requireViewer } from "@/lib/viewer";
import { myRecords } from "@/lib/data/volunteer";
import { formatDate, formatHours } from "@/lib/format";
import { SITE_URL } from "@/lib/config";
import { LogoMark } from "@/components/Logo";
import { PrintButton } from "@/components/PrintButton";

export default async function CertificatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const v = await requireViewer("/dashboard/certificates", ["volunteer"]);
  const r = (await myRecords(v)).find((x) => x.id === id && x.status === "verified");
  if (!r?.certificate_code) notFound();
  const url = `${SITE_URL}/verify/${r.certificate_code}`;
  const qr = await QRCode.toString(url, { type: "svg", margin: 0, color: { dark: "#0f1c2b", light: "#00000000" } });
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2 print:hidden">
        <Link href="/dashboard/certificates" className="btn-ghost btn-sm">← Certificates</Link>
        <PrintButton />
      </div>
      <article className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-line bg-surface p-10 shadow-[var(--shadow-card)] print:border-0 print:shadow-none sm:p-14">
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[36px] border-peacock-50" />
        <div className="relative flex items-center gap-3"><LogoMark className="h-10 w-10" /><span className="font-semibold text-ink">Volunteer Connect</span></div>
        <p className="relative mt-12 eyebrow">Certificate of participation</p>
        <h1 className="display relative mt-3 text-4xl text-ink sm:text-5xl">{v.profile.full_name}</h1>
        <p className="relative mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
          contributed <strong className="text-ink">{formatHours(r.hours)}</strong> as a volunteer for <strong className="text-ink">{r.opportunity?.title}</strong> with <strong className="text-ink">{r.organisation?.name}</strong> on {formatDate(r.checked_in_at)}.
        </p>
        <p className="relative mt-3 text-sm text-muted">Attendance {r.method === "qr_code" ? "recorded with a rotating check-in code" : "recorded by the organisation"} and hours confirmed by the organisation on {formatDate(r.verified_at)}.</p>
        {r.opportunity?.is_demo && <p className="relative mt-4 inline-block rounded-full bg-marigold-50 px-3 py-1 text-xs font-semibold text-marigold-800">Sample certificate from demonstration data</p>}
        <div className="relative mt-12 flex items-end justify-between gap-6 border-t border-line pt-6">
          <div className="text-sm">
            <p className="text-muted">Verify at</p>
            <p className="font-medium text-ink">{url.replace(/^https?:\/\//, "")}</p>
            <p className="mt-2 font-mono text-ink-soft">{r.certificate_code}</p>
          </div>
          <div className="h-24 w-24 shrink-0" dangerouslySetInnerHTML={{ __html: qr }} aria-label="QR code linking to the verification page" role="img" />
        </div>
      </article>
    </>
  );
}
