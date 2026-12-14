import { requireViewer } from "@/lib/viewer";
import { myNotifications } from "@/lib/data/volunteer";
import { NotificationList } from "@/components/NotificationList";

export default async function Notifications() {
  const v = await requireViewer("/dashboard/notifications", ["volunteer"]);
  return <NotificationList items={await myNotifications(v)} disabled={v.isDemo} />;
}
