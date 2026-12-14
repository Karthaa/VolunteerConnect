import { z } from "zod";
import { CATEGORY_IDS } from "./constants";

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().transform((v) => (v ? v : null));

const csvList = (maxItems: number) =>
  z.string().optional().transform((v) =>
    (v ?? "").split(",").map((s) => s.trim()).filter(Boolean).slice(0, maxItems).map((s) => s.slice(0, 40)),
  );

export const profileSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name").max(120),
  headline: optionalText(160),
  bio: optionalText(2000),
  city: optionalText(80),
  state: optionalText(80),
  skills: csvList(30),
  causes: z.array(z.enum(CATEGORY_IDS)).max(10).default([]),
  availability: z.enum(["weekdays", "weekends", "evenings", "flexible"]).optional().nullable(),
  remote_ok: z.boolean(),
  is_adult_confirmed: z.boolean(),
});

export const organisationSchema = z.object({
  name: z.string().trim().min(2, "Enter the organisation's name").max(160),
  type: z.enum(["ngo", "community_group", "educational_institution", "social_enterprise", "csr_initiative", "government_programme", "other"]),
  tagline: optionalText(200),
  description: optionalText(5000),
  website: z.string().trim().max(300).optional()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || /^https?:\/\//i.test(v), "Website must start with http:// or https://"),
  contact_email: z.string().trim().max(200).optional()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), "Enter a valid email"),
  city: optionalText(80),
  state: optionalText(80),
  causes: z.array(z.enum(CATEGORY_IDS)).max(10).default([]),
  founded_year: z.coerce.number().int().min(1800).max(2100).optional().or(z.literal("").transform(() => undefined)),
  registration_reference: optionalText(120),
});

export const opportunitySchema = z
  .object({
    title: z.string().trim().min(4, "Title is too short").max(140),
    summary: z.string().trim().min(10, "Write a one-line summary (at least 10 characters)").max(300),
    description: z.string().trim().max(8000).default(""),
    category: z.enum(CATEGORY_IDS),
    mode: z.enum(["in_person", "remote", "hybrid"]),
    city: optionalText(80),
    state: optionalText(80),
    address: optionalText(300),
    starts_at: z.string().optional().transform((v) => (v ? new Date(v).toISOString() : null)),
    ends_at: z.string().optional().transform((v) => (v ? new Date(v).toISOString() : null)),
    commitment: optionalText(160),
    hours_per_session: z.coerce.number().positive().max(24).optional().or(z.literal("").transform(() => undefined)),
    volunteers_needed: z.coerce.number().int().min(1).max(10000).optional().or(z.literal("").transform(() => undefined)),
    skills: csvList(20),
    requirements: optionalText(2000),
    intent: z.enum(["draft", "publish"]),
  })
  .refine((v) => v.mode === "remote" || !!v.state, { message: "Choose a state for in-person or hybrid roles", path: ["state"] })
  .refine((v) => !v.starts_at || !v.ends_at || v.ends_at >= v.starts_at, { message: "End must be after start", path: ["ends_at"] });

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  topic: z.enum(["volunteer", "organisation", "partnership", "press", "other"]),
  message: z.string().trim().min(10, "Please write a little more").max(4000),
  website: z.string().max(0).optional(), // honeypot
});

export const reportSchema = z.object({
  target_type: z.enum(["opportunity", "organisation", "user"]),
  target_id: z.string().uuid(),
  reason: z.enum(["misleading", "unsafe", "fees_requested", "spam", "harassment", "impersonation", "other"]),
  details: optionalText(2000),
});

export const applicationSchema = z.object({
  opportunity_id: z.string().uuid(),
  motivation: optionalText(2000),
});

export const checkinSchema = z.object({
  session: z.string().uuid("This check-in link is not valid"),
  code: z.string().trim().regex(/^[0-9]{6}$/, "Enter the 6-digit code shown by the organiser"),
});

export const firstError = (e: z.ZodError) => e.issues[0]?.message ?? "Please check the form";
