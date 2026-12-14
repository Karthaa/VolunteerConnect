"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { isDemoMode, SITE_URL } from "../config";
import { createClient } from "../supabase/server";
import { homeFor } from "../viewer";
import { demoBlocked, safeNext, str, type FormState } from "./util";
import type { Role } from "../types";

const signUpSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Enter a valid email address").max(200),
  password: z.string().min(10, "Use at least 10 characters for your password").max(72),
  account_type: z.enum(["volunteer", "organisation"]),
  is_adult: z.literal("on", { message: "You must be 18 or older to create an account" }),
  terms: z.literal("on", { message: "Please accept the terms and privacy notice" }),
});

export async function signUp(_: FormState, fd: FormData): Promise<FormState> {
  if (isDemoMode()) return demoBlocked();
  const parsed = signUpSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]!.message };
  const { email, password, full_name, account_type } = parsed.data;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${SITE_URL}/auth/callback?next=${account_type === "organisation" ? "/org" : "/dashboard"}`,
      data: { full_name, account_type, is_adult_confirmed: true },
    },
  });
  if (error) return { ok: false, error: error.message };
  if (data.session) redirect(account_type === "organisation" ? "/org" : "/dashboard/profile?welcome=1");
  return { ok: true, message: `Check ${email} for a confirmation link to finish creating your account.` };
}

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  if (isDemoMode()) return demoBlocked();
  const email = str(fd, "email")?.trim() ?? "";
  const password = str(fd, "password") ?? "";
  if (!email || !password) return { ok: false, error: "Enter your email and password." };
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, error: "Those details did not match an account, or the email is not confirmed yet." };
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", data.user.id).single<{ role: Role }>();
  redirect(safeNext(str(fd, "next"), homeFor(profile?.role ?? "volunteer")));
}

export async function requestPasswordReset(_: FormState, fd: FormData): Promise<FormState> {
  if (isDemoMode()) return demoBlocked();
  const email = str(fd, "email")?.trim() ?? "";
  if (!z.string().email().safeParse(email).success) return { ok: false, error: "Enter a valid email address." };
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${SITE_URL}/auth/callback?next=/reset-password/update` });
  // Same response whether or not the account exists, to avoid revealing who is registered.
  return { ok: true, message: "If an account exists for that email, a reset link is on its way." };
}

export async function updatePassword(_: FormState, fd: FormData): Promise<FormState> {
  if (isDemoMode()) return demoBlocked();
  const password = str(fd, "password") ?? "";
  if (password.length < 10) return { ok: false, error: "Use at least 10 characters." };
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { ok: false, error: error.message };
  return { ok: true, message: "Password updated." };
}

export async function signOut() {
  if (!isDemoMode()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } else {
    const { cookies } = await import("next/headers");
    (await cookies()).delete("vc_demo_persona");
  }
  redirect("/");
}
