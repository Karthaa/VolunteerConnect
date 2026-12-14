import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { requireViewer } from "@/lib/viewer";
import { orgApplications } from "@/lib/data/org";
import { myNotifications } from "@/lib/data/volunteer";

export const metadata: Metadata = { title: "Organisation dashboard", robots: { index: false } };

export default async function OrgLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireViewer("/org", ["organisation", "admin"]);
  const org = viewer.orgs[0];
  const [apps, notes] = await Promise.all([org ? orgApplications(viewer, org.id) : [], myNotifications(viewer)]);
  const nav = org
    ? [
        { href: "/org", label: "Overview" },
        { href: "/org/opportunities", label: "Opportunities" },
        { href: "/org/applications", label: "Applications", badge: apps.filter((a) => a.status === "applied").length },
        { href: "/org/volunteers", label: "Volunteers" },
        { href: "/org/events", label: "Check-in sessions" },
        { href: "/org/records", label: "Participation records" },
        { href: "/org/impact", label: "Impact" },
        { href: "/org/notifications", label: "Notifications", badge: notes.filter((n) => !n.read_at).length },
        { href: "/org/profile", label: "Organisation profile" },
      ]
    : [{ href: "/org", label: "Set up organisation" }];
  return <AppShell viewer={viewer} area={org?.name ?? "Organisation"} nav={nav}>{children}</AppShell>;
}
