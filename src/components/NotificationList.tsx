import Link from "next/link";
import { markAllRead } from "@/lib/actions/volunteer";
import { DashHeader } from "./AppShell";
import { EmptyState } from "./ui";
import { formatDateTime } from "@/lib/format";
import type { Notification } from "@/lib/types";

export function NotificationList({ items, disabled }: { items: Notification[]; disabled: boolean }) {
  return (
    <>
      <DashHeader title="Notifications" actions={items.some((n) => !n.read_at) && <form action={markAllRead}><button className="btn-secondary btn-sm" disabled={disabled}>Mark all as read</button></form>} />
      {items.length ? (
        <ul className="card divide-y divide-line">
          {items.map((n) => (
            <li key={n.id} className="flex gap-3 px-5 py-4">
              <span aria-hidden className={`mt-2 h-2 w-2 shrink-0 rounded-full ${n.read_at ? "bg-transparent" : "bg-marigold-400"}`} />
              <div className="min-w-0">
                <p className={`text-sm ${n.read_at ? "text-ink-soft" : "font-semibold text-ink"}`}>{n.link ? <Link href={n.link} className="hover:underline">{n.title}</Link> : n.title}</p>
                {n.body && <p className="mt-0.5 text-sm text-muted">{n.body}</p>}
                <p className="mt-1 text-xs text-muted">{formatDateTime(n.created_at)}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : <EmptyState title="You are all caught up" />}
    </>
  );
}
