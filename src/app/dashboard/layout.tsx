import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { requireViewer } from "@/lib/viewer";
import { myNotifications } from "@/lib/data/volunteer";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false } };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireViewer("/dashboard", ["volunteer"]);
  const unread = (await myNotifications(viewer)).filter((n) => !n.read_at).length;
  return (
    <AppShell viewer={viewer} area="Volunteer" nav={[
      { href: "/dashboard", label: "Overview" },
      { href: "/dashboard/recommended", label: "Recommended" },
      { href: "/dashboard/applications", label: "Applications" },
      { href: "/dashboard/saved", label: "Saved" },
      { href: "/dashboard/history", label: "Participation" },
      { href: "/dashboard/certificates", label: "Certificates" },
      { href: "/dashboard/notifications", label: "Notifications", badge: unread },
      { href: "/dashboard/profile", label: "Profile" },
    ]}>
      {children}
    </AppShell>
  );
}
