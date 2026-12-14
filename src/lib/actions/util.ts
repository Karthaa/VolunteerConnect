import "server-only";
import { DEMO_WRITE_MESSAGE } from "../config";
import type { ActionResult } from "../types";

export type FormState = ActionResult | null;

export const demoBlocked = (): ActionResult => ({ ok: false, error: DEMO_WRITE_MESSAGE });

/** Maps database errors to messages a person can act on, without leaking internals. */
export function dbError(e: { message?: string; code?: string } | null | undefined, fallback = "Something went wrong. Please try again."): ActionResult {
  if (!e) return { ok: false, error: fallback };
  if (e.code === "23505") return { ok: false, error: "That already exists. Try a different name or check your existing entries." };
  // Messages raised deliberately by our triggers are written for people; pass them through.
  if ((e.code === "42501" || e.code === "P0001" || e.code === "23514") && e.message && !/row-level security|permission denied/i.test(e.message)) {
    return { ok: false, error: e.message };
  }
  if (e.code === "42501") return { ok: false, error: "You do not have permission to do that." };
  console.error("[db]", e.code, e.message);
  return { ok: false, error: fallback };
}

export const str = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return typeof v === "string" ? v : undefined;
};

/** Only allow same-site relative redirects. */
export function safeNext(next: string | undefined, fallback: string) {
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : fallback;
}
