"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isDemoMode } from "../config";
import { DEMO_PERSONAS, type DemoPersona } from "../demo-data";
import { DEMO_COOKIE, homeFor } from "../viewer";

export async function choosePersona(fd: FormData) {
  if (!isDemoMode()) redirect("/login");
  const p = fd.get("persona") as DemoPersona;
  if (!(p in DEMO_PERSONAS)) redirect("/demo");
  (await cookies()).set(DEMO_COOKIE, p, { httpOnly: false, sameSite: "lax", path: "/", maxAge: 60 * 60 * 4 });
  redirect(homeFor(DEMO_PERSONAS[p].role));
}
