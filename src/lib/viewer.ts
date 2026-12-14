import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isDemoMode } from "./config";
import { createClient } from "./supabase/server";
import { DEMO_PERSONAS, demoOrganisations, type DemoPersona } from "./demo-data";
import type { Organisation, Profile, Role, Viewer } from "./types";

export const DEMO_COOKIE = "vc_demo_persona";

/** The signed-in user (or the chosen demo persona), or null. Cached per request. */
export const getViewer = cache(async (): Promise<Viewer | null> => {
  if (isDemoMode()) {
    const persona = (await cookies()).get(DEMO_COOKIE)?.value as DemoPersona | undefined;
    if (!persona || !(persona in DEMO_PERSONAS)) return null;
    const profile = DEMO_PERSONAS[persona];
    return {
      id: profile.id,
      email: null,
      profile,
      orgs: persona === "organisation" ? [demoOrganisations[0]!] : [],
      isDemo: true,
    };
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single<Profile>();
  if (!profile) return null;
  let orgs: Organisation[] = [];
  if (profile.role !== "volunteer") {
    const { data } = await supabase
      .from("organisation_members")
      .select("organisation:organisations(*)")
      .eq("user_id", user.id);
    orgs = (data ?? []).map((r) => (r as unknown as { organisation: Organisation }).organisation).filter(Boolean);
  }
  return { id: user.id, email: user.email ?? null, profile, orgs, isDemo: false };
});

export async function requireViewer(next: string, roles?: Role[]) {
  const viewer = await getViewer();
  if (!viewer) redirect(`/login?next=${encodeURIComponent(next)}`);
  if (viewer.profile.is_suspended) redirect("/login?error=suspended");
  if (roles && !roles.includes(viewer.profile.role)) redirect(homeFor(viewer.profile.role));
  return viewer;
}

export const homeFor = (role: Role) => (role === "admin" ? "/admin" : role === "organisation" ? "/org" : "/dashboard");
