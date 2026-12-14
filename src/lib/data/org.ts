import "server-only";
import { createClient } from "../supabase/server";
import { demoApplications, demoOpportunities, demoRecords, demoSessions } from "../demo-data";
import type { Application, CheckinSession, Opportunity, ParticipationRecord, Viewer } from "../types";

export async function orgOpportunities(v: Viewer, orgId: string): Promise<Opportunity[]> {
  if (v.isDemo) return demoOpportunities.filter((o) => o.org_id === orgId);
  const supabase = await createClient();
  const { data } = await supabase.from("opportunities").select("*").eq("org_id", orgId).order("created_at", { ascending: false });
  return (data ?? []) as Opportunity[];
}

export async function orgOpportunity(v: Viewer, orgId: string, id: string): Promise<Opportunity | null> {
  if (v.isDemo) return demoOpportunities.find((o) => o.org_id === orgId && o.id === id) ?? null;
  const supabase = await createClient();
  const { data } = await supabase.from("opportunities").select("*").eq("org_id", orgId).eq("id", id).maybeSingle();
  return (data as Opportunity) ?? null;
}

export async function orgApplications(v: Viewer, orgId: string): Promise<Application[]> {
  if (v.isDemo) return demoApplications.filter((a) => a.opportunity?.org_id === orgId);
  const supabase = await createClient();
  const { data } = await supabase
    .from("applications")
    .select("*, opportunity:opportunities!inner(id,title,slug,org_id,starts_at,category,status,is_demo), volunteer:profiles(id,full_name,city,state,skills,causes,headline)")
    .eq("opportunity.org_id", orgId)
    .order("created_at", { ascending: false });
  return (data ?? []) as unknown as Application[];
}

export async function orgSessions(v: Viewer, orgId: string): Promise<CheckinSession[]> {
  if (v.isDemo) return demoSessions;
  const supabase = await createClient();
  const { data } = await supabase
    .from("checkin_sessions")
    .select("*, opportunity:opportunities!inner(id,title,slug,org_id)")
    .eq("opportunity.org_id", orgId)
    .order("opens_at", { ascending: false })
    .limit(50);
  return (data ?? []) as unknown as CheckinSession[];
}

export async function orgSession(v: Viewer, id: string): Promise<CheckinSession | null> {
  if (v.isDemo) return demoSessions.find((s) => s.id === id) ?? null;
  const supabase = await createClient();
  const { data } = await supabase.from("checkin_sessions").select("*, opportunity:opportunities(id,title,slug)").eq("id", id).maybeSingle();
  return (data as unknown as CheckinSession) ?? null;
}

export async function orgRecords(v: Viewer, orgId: string): Promise<ParticipationRecord[]> {
  if (v.isDemo) return demoRecords.filter((r) => r.org_id === orgId);
  const supabase = await createClient();
  const { data } = await supabase
    .from("participation_records")
    .select("*, opportunity:opportunities(id,title,slug,category,is_demo), volunteer:profiles(id,full_name)")
    .eq("org_id", orgId)
    .order("checked_in_at", { ascending: false })
    .limit(500);
  return (data ?? []) as ParticipationRecord[];
}
