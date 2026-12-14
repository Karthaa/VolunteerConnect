import "server-only";
import { isDemoMode } from "../config";
import { createClient } from "../supabase/server";
import { demoApplications, demoNotifications, demoOpportunities, demoRecords, demoSavedIds } from "../demo-data";
import type { Application, Notification, Opportunity, ParticipationRecord, Viewer } from "../types";

const OPP_SELECT = "*, organisation:organisations(id,slug,name,verification_status,is_demo,city,state)";

export async function myApplications(v: Viewer): Promise<Application[]> {
  if (v.isDemo) return demoApplications.filter((a) => a.volunteer_id === v.id);
  const supabase = await createClient();
  const { data } = await supabase
    .from("applications")
    .select(`*, opportunity:opportunities(${OPP_SELECT})`)
    .eq("volunteer_id", v.id)
    .order("created_at", { ascending: false });
  return (data ?? []) as Application[];
}

export async function mySavedIds(v: Viewer | null): Promise<string[]> {
  if (!v) return [];
  if (v.isDemo) return demoSavedIds;
  const supabase = await createClient();
  const { data } = await supabase.from("saved_opportunities").select("opportunity_id").eq("user_id", v.id);
  return (data ?? []).map((r) => r.opportunity_id as string);
}

export async function mySaved(v: Viewer): Promise<Opportunity[]> {
  if (v.isDemo) return demoOpportunities.filter((o) => demoSavedIds.includes(o.id));
  const supabase = await createClient();
  const { data } = await supabase
    .from("saved_opportunities")
    .select(`opportunity:opportunities(${OPP_SELECT})`)
    .eq("user_id", v.id)
    .order("created_at", { ascending: false });
  return (data ?? []).map((r) => (r as unknown as { opportunity: Opportunity }).opportunity).filter(Boolean);
}

export async function myRecords(v: Viewer): Promise<ParticipationRecord[]> {
  if (v.isDemo) return demoRecords.filter((r) => r.volunteer_id === v.id);
  const supabase = await createClient();
  const { data } = await supabase
    .from("participation_records")
    .select("*, opportunity:opportunities(id,title,slug,category,is_demo), organisation:organisations(id,name,slug)")
    .eq("volunteer_id", v.id)
    .order("checked_in_at", { ascending: false });
  return (data ?? []) as ParticipationRecord[];
}

export async function myNotifications(v: Viewer): Promise<Notification[]> {
  if (v.isDemo) return demoNotifications;
  const supabase = await createClient();
  const { data } = await supabase.from("notifications").select("*").eq("user_id", v.id).order("created_at", { ascending: false }).limit(50);
  return (data ?? []) as Notification[];
}

export async function applicationFor(v: Viewer | null, opportunityId: string): Promise<Application | null> {
  if (!v) return null;
  if (v.isDemo) return demoApplications.find((a) => a.volunteer_id === v.id && a.opportunity_id === opportunityId) ?? null;
  const supabase = await createClient();
  const { data } = await supabase.from("applications").select("*").eq("volunteer_id", v.id).eq("opportunity_id", opportunityId).maybeSingle();
  return (data as Application) ?? null;
}

export async function openOpportunities(): Promise<Opportunity[]> {
  if (isDemoMode()) return demoOpportunities;
  const supabase = await createClient();
  const { data } = await supabase
    .from("opportunities")
    .select(`*, organisation:organisations!inner(id,slug,name,verification_status,is_demo,city,state)`)
    .eq("status", "published")
    .eq("organisation.verification_status", "verified")
    .limit(200);
  return (data ?? []) as Opportunity[];
}
