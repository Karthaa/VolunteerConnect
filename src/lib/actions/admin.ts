"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "../supabase/server";
import { getViewer } from "../viewer";
import { str } from "./util";

async function admin() {
  const v = await getViewer();
  if (!v || v.profile.role !== "admin") redirect("/login?next=/admin");
  return v;
}

export async function setOrgVerification(fd: FormData) {
  const v = await admin();
  if (v.isDemo) return;
  const status = z.enum(["verified", "rejected", "suspended", "pending"]).parse(str(fd, "status"));
  const supabase = await createClient();
  await supabase.from("organisations").update({ verification_status: status, verification_note: (str(fd, "note") ?? "").slice(0, 2000) || null }).eq("id", str(fd, "id")!);
  revalidatePath("/admin", "layout");
  revalidatePath("/organisations");
}

export async function moderateOpportunity(fd: FormData) {
  const v = await admin();
  if (v.isDemo) return;
  const status = z.enum(["published", "rejected", "closed"]).parse(str(fd, "status"));
  const supabase = await createClient();
  await supabase.from("opportunities").update({ status, moderation_note: (str(fd, "note") ?? "").slice(0, 2000) || null }).eq("id", str(fd, "id")!);
  revalidatePath("/admin", "layout");
  revalidatePath("/opportunities");
}

export async function resolveReport(fd: FormData) {
  const v = await admin();
  if (v.isDemo) return;
  const status = z.enum(["reviewing", "resolved", "dismissed"]).parse(str(fd, "status"));
  const supabase = await createClient();
  await supabase.from("reports").update({ status, resolution_note: (str(fd, "note") ?? "").slice(0, 2000) || null }).eq("id", str(fd, "id")!);
  revalidatePath("/admin", "layout");
}

export async function setUserAccess(fd: FormData) {
  const v = await admin();
  if (v.isDemo) return;
  const id = str(fd, "id")!;
  if (id === v.id) return; // never lock yourself out
  const role = z.enum(["volunteer", "organisation", "admin"]).optional().parse(str(fd, "role") || undefined);
  const suspended = str(fd, "suspended");
  const patch: Record<string, unknown> = {};
  if (role) patch.role = role;
  if (suspended === "1" || suspended === "0") patch.is_suspended = suspended === "1";
  const supabase = await createClient();
  await supabase.from("profiles").update(patch).eq("id", id);
  revalidatePath("/admin/users");
}
