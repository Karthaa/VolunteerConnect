import { requireViewer } from "@/lib/viewer";
import { myNotifications } from "@/lib/data/volunteer";
import { NotificationList } from "@/components/NotificationList";

export default async function OrgNotifications() {
  const v = await requireViewer("/org/notifications", ["organisation", "admin"]);
  const items = v.isDemo ? [{ id: "o1", title: "New application: Weekend reading circle facilitator", body: null, link: "/org/applications", read_at: null, created_at: new Date().toISOString() }] : await myNotifications(v);
  return <NotificationList items={items} disabled={v.isDemo} />;
}
