"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "../supabase/server";
import { getViewer } from "../viewer";
import { firstError, opportunitySchema, organisationSchema } from "../validation";
import { slugify } from "../format";
import { dbError, demoBlocked, str, type FormState } from "./util";

async function orgViewer() {
  const v = await getViewer();
  if (!v) redirect("/login?next=/org");
  if (v.profile.role === "volunteer") redirect("/dashboard");
  return v;
}

function memberOrg(v: Awaited<ReturnType<typeof orgViewer>>, orgId: string | undefined) {
  const org = v.orgs.find((o) => o.id === orgId);
  if (!org) throw new Error("Not a member of this organisation");
  return org;
}

const uniqueSuffix = () => Math.random().toString(36).slice(2, 6);

function orgPayload(fd: FormData) {
  return organisationSchema.safeParse({
    name: str(fd, "name"), type: str(fd, "type"), tagline: str(fd, "tagline"), description: str(fd, "description"),
    website: str(fd, "website"), contact_email: str(fd, "contact_email"), city: str(fd, "city"), state: str(fd, "state"),
    causes: fd.getAll("causes"), founded_year: str(fd, "founded_year"), registration_reference: str(fd, "registration_reference"),
  });
}

export async function createOrganisation(_: FormState, fd: FormData): Promise<FormState> {
  const v = await orgViewer();
  if (v.isDemo) return demoBlocked();
  const parsed = orgPayload(fd);
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  const supabase = await createClient();
  const slug = `${slugify(parsed.data.name)}-${uniqueSuffix()}`;
  const { error } = await supabase.from("organisations").insert({ ...parsed.data, slug });
  if (error) return dbError(error);
  revalidatePath("/org", "layout");
  redirect("/org?created=1");
}

export async function updateOrganisation(_: FormState, fd: FormData): Promise<FormState> {
  const v = await orgViewer();
  if (v.isDemo) return demoBlocked();
  const org = memberOrg(v, str(fd, "org_id"));
  const parsed = orgPayload(fd);
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase.from("organisations").update(parsed.data).eq("id", org.id);
  if (error) return dbError(error);
  revalidatePath("/org", "layout");
  revalidatePath(`/organisations/${org.slug}`);
  const reReview = org.verification_status === "verified" && (parsed.data.name !== org.name || (parsed.data.registration_reference ?? null) !== (org.registration_reference ?? null));
  return { ok: true, message: reReview ? "Saved. Because the name or registration changed, the organisation is back in review." : "Organisation profile saved." };
}

export async function saveOpportunity(_: FormState, fd: FormData): Promise<FormState> {
  const v = await orgViewer();
  if (v.isDemo) return demoBlocked();
  const org = memberOrg(v, str(fd, "org_id"));
  const parsed = opportunitySchema.safeParse({
    title: str(fd, "title"), summary: str(fd, "summary"), description: str(fd, "description"), category: str(fd, "category"),
    mode: str(fd, "mode"), city: str(fd, "city"), state: str(fd, "state"), address: str(fd, "address"),
    starts_at: str(fd, "starts_at") ? `${str(fd, "starts_at")}:00+05:30` : undefined,
    ends_at: str(fd, "ends_at") ? `${str(fd, "ends_at")}:00+05:30` : undefined,
    commitment: str(fd, "commitment"), hours_per_session: str(fd, "hours_per_session"), volunteers_needed: str(fd, "volunteers_needed"),
    skills: str(fd, "skills"), requirements: str(fd, "requirements"), intent: str(fd, "intent"),
  });
  if (!parsed.success) return { ok: false, error: firstError(parsed.error) };
  const { intent, ...fields } = parsed.data;
  const status = intent === "publish" ? "published" : "draft";
  const row = { ...fields, status, state: fields.mode === "remote" ? fields.state : fields.state, hours_per_session: fields.hours_per_session ?? null, volunteers_needed: fields.volunteers_needed ?? null };
  const supabase = await createClient();
  const id = str(fd, "id");
  if (id) {
    const { error } = await supabase.from("opportunities").update(row).eq("id", id).eq("org_id", org.id);
    if (error) return dbError(error);
  } else {
    const slug = `${slugify(fields.title)}-${uniqueSuffix()}`;
    const { error } = await supabase.from("opportunities").insert({ ...row, org_id: org.id, slug });
    if (error) return dbError(error);
  }
  revalidatePath("/org", "layout");
  revalidatePath("/opportunities");
  redirect(`/org/opportunities?saved=${status === "published" && org.verification_status !== "verified" ? "review" : status}`);
}

export async function setOpportunityStatus(fd: FormData) {
  const v = await orgViewer();
  if (v.isDemo) return;
  const org = memberOrg(v, str(fd, "org_id"));
  const status = z.enum(["draft", "published", "closed"]).parse(str(fd, "status"));
  const supabase = await createClient();
  await supabase.from("opportunities").update({ status }).eq("id", str(fd, "id")!).eq("org_id", org.id);
  revalidatePath("/org", "layout");
  revalidatePath("/opportunities");
}

export async function deleteDraft(fd: FormData) {
  const v = await orgViewer();
  if (v.isDemo) return;
  const org = memberOrg(v, str(fd, "org_id"));
  const supabase = await createClient();
  await supabase.from("opportunities").delete().eq("id", str(fd, "id")!).eq("org_id", org.id).eq("status", "draft");
  revalidatePath("/org/opportunities");
}

export async function decideApplication(fd: FormData) {
  const v = await orgViewer();
  if (v.isDemo) return;
  const status = z.enum(["shortlisted", "accepted", "declined", "applied"]).parse(str(fd, "status"));
  const note = (str(fd, "org_note") ?? "").trim().slice(0, 1000) || null;
  const supabase = await createClient();
  await supabase.from("applications").update({ status, org_note: note }).eq("id", str(fd, "id")!);
  revalidatePath("/org", "layout");
}

export async function createCheckinSession(_: FormState, fd: FormData): Promise<FormState> {
  const v = await orgViewer();
  if (v.isDemo) return demoBlocked();
  const opp = str(fd, "opportunity_id");
  const hours = Math.min(24, Math.max(1, Number(str(fd, "duration_hours") ?? 3)));
  if (!opp) return { ok: false, error: "Choose an opportunity." };
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("checkin_sessions")
    .insert({ opportunity_id: opp, label: (str(fd, "label") ?? "").slice(0, 120) || null, closes_at: new Date(Date.now() + hours * 3_600_000).toISOString(), created_by: v.id })
    .select("id")
    .single();
  if (error) return dbError(error);
  redirect(`/org/events/${data.id}`);
}

export async function closeCheckinSession(fd: FormData) {
  const v = await orgViewer();
  if (v.isDemo) return;
  const supabase = await createClient();
  const now = new Date();
  // closes_at must stay after opens_at, so close one second from now.
  await supabase.from("checkin_sessions").update({ closes_at: new Date(now.getTime() + 1000).toISOString() }).eq("id", str(fd, "id")!);
  revalidatePath("/org/events");
  redirect("/org/events");
}

export async function verifyRecord(fd: FormData) {
  const v = await orgViewer();
  if (v.isDemo) return;
  const hours = Number(str(fd, "hours"));
  if (!(hours > 0 && hours <= 24)) return;
  const supabase = await createClient();
  await supabase.from("participation_records").update({ status: "verified", hours, org_note: (str(fd, "org_note") ?? "").slice(0, 1000) || null }).eq("id", str(fd, "id")!);
  revalidatePath("/org", "layout");
}

export async function rejectRecord(fd: FormData) {
  const v = await orgViewer();
  if (v.isDemo) return;
  const supabase = await createClient();
  await supabase.from("participation_records").update({ status: "rejected", org_note: (str(fd, "org_note") ?? "").slice(0, 1000) || "Attendance could not be confirmed" }).eq("id", str(fd, "id")!);
  revalidatePath("/org", "layout");
}

export async function addManualRecord(_: FormState, fd: FormData): Promise<FormState> {
  const v = await orgViewer();
  if (v.isDemo) return demoBlocked();
  const org = memberOrg(v, str(fd, "org_id"));
  const appId = str(fd, "application_id");
  const supabase = await createClient();
  const { data: app } = await supabase.from("applications").select("opportunity_id, volunteer_id").eq("id", appId ?? "").single();
  if (!app) return { ok: false, error: "Choose an accepted volunteer." };
  const when = str(fd, "date") ? new Date(`${str(fd, "date")}T12:00:00+05:30`).toISOString() : new Date().toISOString();
  const { error } = await supabase.from("participation_records").insert({
    opportunity_id: app.opportunity_id, volunteer_id: app.volunteer_id, org_id: org.id, application_id: appId, method: "manual", checked_in_at: when,
  });
  if (error) return dbError(error);
  revalidatePath("/org/records");
  return { ok: true, message: "Attendance recorded. Confirm the hours below to verify it." };
}
