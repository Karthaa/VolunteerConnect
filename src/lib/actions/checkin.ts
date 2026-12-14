"use server";
import { createClient } from "../supabase/server";
import { getViewer } from "../viewer";

export async function getCheckinCode(sessionId: string): Promise<{ ok: true; code: string; seconds: number } | { ok: false; error: string }> {
  const v = await getViewer();
  if (!v || v.isDemo) return { ok: false, error: "Not available." };
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("current_checkin_code", { p_session: sessionId }).single<{ code: string; seconds_remaining: number }>();
  if (error || !data) return { ok: false, error: error?.message.includes("not open") ? "This session is closed." : "Could not load the code." };
  return { ok: true, code: data.code, seconds: data.seconds_remaining };
}
