export const SITE_NAME = "Volunteer Connect";
export const FOUNDER = "Sreehari S. Kartha";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const SITE_DESCRIPTION =
  "Volunteer Connect is an early-stage platform that helps people across India find volunteering opportunities with organisations that have been checked, and keep a verified record of their contribution.";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

/** Demo mode: no backend configured. The site shows labelled sample data and disables all writes. */
export const isDemoMode = () => !SUPABASE_URL || !SUPABASE_ANON_KEY;

export const DEMO_WRITE_MESSAGE =
  "This is a demonstration build. Changes are not saved. Connect a Supabase project to enable accounts and data.";

export const FOUNDER_LINKS = {
  linkedin: "https://www.linkedin.com/in/sreehariskartha/",
  github: "https://github.com/Karthaa",
} as const;
