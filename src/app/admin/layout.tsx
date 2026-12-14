import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { requireViewer } from "@/lib/viewer";
import { adminCounts } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Administration", robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireViewer("/admin", ["admin"]);
  const c = await adminCounts(viewer);
  return (
    <AppShell viewer={viewer} area="Administration" nav={[
      { href: "/admin", label: "Overview" },
      { href: "/admin/organisations", label: "Organisation verification", badge: c.pendingOrgs },
      { href: "/admin/opportunities", label: "Opportunity moderation", badge: c.pendingOpps },
      { href: "/admin/reports", label: "Reports and complaints", badge: c.openReports },
      { href: "/admin/users", label: "Users" },
      { href: "/admin/activity", label: "Audit log" },
    ]}>{children}</AppShell>
  );
}
