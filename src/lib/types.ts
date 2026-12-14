export type Role = "volunteer" | "organisation" | "admin";
export type VerificationStatus = "pending" | "verified" | "rejected" | "suspended";
export type OpportunityStatus = "draft" | "pending_review" | "published" | "closed" | "rejected";
export type ApplicationStatus = "applied" | "shortlisted" | "accepted" | "declined" | "withdrawn";
export type ParticipationStatus = "checked_in" | "verified" | "rejected";

export interface Profile {
  id: string;
  role: Role;
  full_name: string;
  headline: string | null;
  bio: string | null;
  city: string | null;
  state: string | null;
  skills: string[];
  causes: string[];
  availability: string | null;
  remote_ok: boolean;
  is_adult_confirmed: boolean;
  is_suspended: boolean;
  created_at: string;
}

export interface Organisation {
  id: string;
  slug: string;
  name: string;
  type: string;
  tagline: string | null;
  description: string | null;
  website: string | null;
  contact_email: string | null;
  city: string | null;
  state: string | null;
  causes: string[];
  founded_year: number | null;
  registration_reference?: string | null;
  logo_path: string | null;
  verification_status: VerificationStatus;
  verification_note?: string | null;
  verified_at: string | null;
  is_demo: boolean;
  created_at: string;
}

export interface Opportunity {
  id: string;
  org_id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: string;
  mode: "in_person" | "remote" | "hybrid";
  city: string | null;
  state: string | null;
  address: string | null;
  starts_at: string | null;
  ends_at: string | null;
  commitment: string | null;
  hours_per_session: number | null;
  volunteers_needed: number | null;
  skills: string[];
  requirements: string | null;
  min_age: number;
  status: OpportunityStatus;
  moderation_note?: string | null;
  published_at: string | null;
  is_demo: boolean;
  created_at: string;
  organisation?: Pick<Organisation, "id" | "slug" | "name" | "verification_status" | "is_demo" | "city" | "state">;
}

export interface Application {
  id: string;
  opportunity_id: string;
  volunteer_id: string;
  motivation: string | null;
  status: ApplicationStatus;
  org_note: string | null;
  created_at: string;
  updated_at: string;
  opportunity?: Opportunity;
  volunteer?: Pick<Profile, "id" | "full_name" | "city" | "state" | "skills" | "causes" | "headline">;
}

export interface CheckinSession {
  id: string;
  opportunity_id: string;
  label: string | null;
  opens_at: string;
  closes_at: string;
  created_at: string;
  opportunity?: Pick<Opportunity, "id" | "title" | "slug">;
}

export interface ParticipationRecord {
  id: string;
  opportunity_id: string;
  org_id: string;
  volunteer_id: string;
  method: "qr_code" | "manual";
  checked_in_at: string;
  hours: number | null;
  status: ParticipationStatus;
  org_note: string | null;
  verified_at: string | null;
  certificate_code: string | null;
  opportunity?: Pick<Opportunity, "id" | "title" | "slug" | "category" | "is_demo">;
  organisation?: Pick<Organisation, "id" | "name" | "slug">;
  volunteer?: Pick<Profile, "id" | "full_name">;
}

export interface Report {
  id: string;
  reporter_id: string | null;
  target_type: "opportunity" | "organisation" | "user";
  target_id: string;
  reason: string;
  details: string | null;
  status: "open" | "reviewing" | "resolved" | "dismissed";
  resolution_note: string | null;
  created_at: string;
  resolved_at: string | null;
}

export interface Notification {
  id: string;
  title: string;
  body: string | null;
  link: string | null;
  read_at: string | null;
  created_at: string;
}

export interface AuditEntry {
  id: number;
  actor_id: string | null;
  action: string;
  target_type: string;
  target_id: string | null;
  details: Record<string, unknown>;
  created_at: string;
}

export interface Viewer {
  id: string;
  email: string | null;
  profile: Profile;
  orgs: Organisation[];
  isDemo: boolean;
}

export type ActionResult = { ok: true; message?: string } | { ok: false; error: string };
