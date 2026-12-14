import "server-only";
import { redirect } from "next/navigation";
import { requireViewer } from "@/lib/viewer";

/** Viewer plus their (first) organisation. Sends them to setup if they have none yet. */
export async function requireOrg(path: string) {
  const viewer = await requireViewer(path, ["organisation", "admin"]);
  const org = viewer.orgs[0];
  if (!org) redirect("/org");
  return { viewer, org };
}
