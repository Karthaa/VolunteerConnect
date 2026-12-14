"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "../supabase/server";
import { getViewer } from "../viewer";
import { applicationSchema, checkinSchema, contactSchema, firstError, profileSchema, reportSchema } from "../validation";
import { isDemoMode } from "../config";
import { dbError, demoBlocked, str, type FormState } from "./util";

async function signedIn() {
  const v = await getViewer();
  if (!v) redirect("/login");
  return v;
}

export async function updateProfile(_: FormState, fd: FormData): Promise<FormState> {
  const v = await signedIn();
  if (v.isDemo) return demoBlocked();
  const parsed = profileSchema.safeParse({
    full_name: str(fd, "full_name"), headline: str(fd, "headline"), bio: str(fd, "bio"), city: str(fd, "city"),
    state: str(fd, "state"), skills: str(fd, "skills"), causes: fd.getAll("causes"),
    availability: str(fd, "availability") || null, remote_ok: fd.get("remote_ok") === "on",
    is_adult_confirmed: fd.get("is_adult_confirmed") === "on",
  });
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update(parsed.data).eq("id", v.id);
  if (error) return dbError(error);
  revalidatePath("/dashboard", "layout");
  return { ok: true, message: "Profile saved." };
}

export async function applyToOpportunity(_: FormState, fd: FormData): Promise<FormState> {
  const v = await getViewer();
  if (!v) return { ok: false, error: "Please log in to apply." };
  if (v.isDemo) return demoBlocked();
  if (v.profile.role !== "volunteer") return { ok: false, error: "Applications are made from a volunteer account." };
  const parsed = applicationSchema.safeParse({ opportunity_id: str(fd, "opportunity_id"), motivation: str(fd, "motivation") });
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase.from("applications").insert({ ...parsed.data, volunteer_id: v.id });
  if (error) return dbError(error);
  revalidatePath("/dashboard", "layout");
  revalidatePath(`/opportunities/${str(fd, "slug") ?? ""}`);
  return { ok: true, message: "Application sent. The organisation will be notified, and you can follow its status in your dashboard." };
}

export async function withdrawApplication(fd: FormData) {
  const v = await signedIn();
  if (v.isDemo) return;
  const supabase = await createClient();
  await supabase.from("applications").update({ status: "withdrawn" }).eq("id", str(fd, "id")!).eq("volunteer_id", v.id);
  revalidatePath("/dashboard", "layout");
}

export async function toggleSave(fd: FormData) {
  const v = await getViewer();
  const id = str(fd, "opportunity_id")!;
  if (!v) redirect(`/login?next=${encodeURIComponent(str(fd, "back") ?? "/opportunities")}`);
  if (v.isDemo) return;
  const supabase = await createClient();
  if (fd.get("saved") === "1") {
    await supabase.from("saved_opportunities").delete().eq("user_id", v.id).eq("opportunity_id", id);
  } else {
    await supabase.from("saved_opportunities").insert({ user_id: v.id, opportunity_id: id });
  }
  revalidatePath("/dashboard/saved");
  revalidatePath(str(fd, "back") ?? "/opportunities");
}

export async function markAllRead() {
  const v = await signedIn();
  if (v.isDemo) return;
  const supabase = await createClient();
  await supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("user_id", v.id).is("read_at", null);
  revalidatePath("/dashboard", "layout");
}

export async function checkIn(_: FormState, fd: FormData): Promise<FormState> {
  const v = await getViewer();
  if (!v) return { ok: false, error: "Please log in first, then enter the code." };
  if (v.isDemo) return demoBlocked();
  const parsed = checkinSchema.safeParse({ session: str(fd, "session"), code: str(fd, "code") });
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase.rpc("check_in", { p_session: parsed.data.session, p_code: parsed.data.code });
  if (error) return dbError(error, "Check-in failed. Please try again.");
  revalidatePath("/dashboard/history");
  return { ok: true, message: "You are checked in. The organisation will confirm your hours after the session, and the record then becomes verified." };
}

export async function submitReport(_: FormState, fd: FormData): Promise<FormState> {
  const v = await getViewer();
  if (!v) return { ok: false, error: "Please log in to report a listing, so we can follow up with you." };
  if (v.isDemo) return demoBlocked();
  const parsed = reportSchema.safeParse({
    target_type: str(fd, "target_type"), target_id: str(fd, "target_id"), reason: str(fd, "reason"), details: str(fd, "details"),
  });
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase.from("reports").insert({ ...parsed.data, reporter_id: v.id });
  if (error) return dbError(error);
  return { ok: true, message: "Thank you. An administrator will review this report." };
}

export async function submitContact(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = contactSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  if (isDemoMode()) return demoBlocked();
  const { website: _hp, ...row } = parsed.data;
  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert(row);
  if (error) return dbError(error);
  return { ok: true, message: "Thanks for writing. We read every message and reply by email." };
}
