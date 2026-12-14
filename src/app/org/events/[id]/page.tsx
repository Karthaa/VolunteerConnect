import Link from "next/link";
import { notFound } from "next/navigation";
import { requireOrg } from "../../_org";
import { orgSession } from "@/lib/data/org";
import { closeCheckinSession } from "@/lib/actions/org";
import { SITE_URL } from "@/lib/config";
import { formatDateTime } from "@/lib/format";
import { LiveCode } from "./LiveCode";

export default async function LiveSession({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { viewer } = await requireOrg("/org/events");
  const s = await orgSession(viewer, id);
  if (!s) notFound();
  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/org/events" className="btn-ghost btn-sm">← Sessions</Link>
      <div className="card mt-4 p-8 text-center">
        <p className="eyebrow">Live check-in</p>
        <h1 className="display mt-2 text-3xl text-ink">{s.opportunity?.title}</h1>
        <p className="mt-1 text-sm text-muted">{s.label ? `${s.label} · ` : ""}open until {formatDateTime(s.closes_at)}</p>
        <LiveCode sessionId={s.id} siteUrl={SITE_URL} demo={viewer.isDemo} />
        <p className="mt-6 text-sm text-muted">Volunteers scan the code with their phone camera, or open <strong>{SITE_URL.replace(/^https?:\/\//, "")}/check-in</strong> and type the number. Only volunteers you accepted can check in.</p>
        <form action={closeCheckinSession} className="mt-6"><input type="hidden" name="id" value={s.id} /><button className="btn-secondary" disabled={viewer.isDemo}>Close session</button></form>
      </div>
    </div>
  );
}
