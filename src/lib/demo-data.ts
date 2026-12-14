/**
 * DEMONSTRATION DATA. Every organisation, person and opportunity in this file
 * is fictional and exists only so the interface can be explored before a
 * backend is connected. All of it is flagged is_demo and labelled on screen.
 * It is never used when Supabase is configured.
 */
import type {
  Application, AuditEntry, CheckinSession, Notification, Opportunity, Organisation, ParticipationRecord, Profile, Report,
} from "./types";

const day = 86_400_000;
const at = (days: number, hour = 10) => {
  const d = new Date(Date.now() + days * day);
  d.setUTCHours(hour - 5, 30, 0, 0); // hour in IST
  return d.toISOString();
};
const created = at(-30);

const org = (o: Partial<Organisation> & Pick<Organisation, "id" | "slug" | "name" | "type">): Organisation => ({
  tagline: null, description: null, website: null, contact_email: null, city: null, state: null, causes: [],
  founded_year: null, logo_path: null, verification_status: "verified", verified_at: at(-20), is_demo: true,
  created_at: created, registration_reference: null, verification_note: null, ...o,
});

export const demoOrganisations: Organisation[] = [
  org({
    id: "d0000000-0000-4000-8000-000000000001", slug: "demo-riverside-learning-collective",
    name: "Riverside Learning Collective (demo)", type: "community_group", city: "Kochi", state: "Kerala",
    tagline: "After-school reading and maths support run by neighbourhood volunteers.",
    description: "A fictional community group used to demonstrate Volunteer Connect. In this example, volunteers run small reading circles and maths clinics for children in rented community halls on weekends.",
    causes: ["education", "women_child_welfare"],
  }),
  org({
    id: "d0000000-0000-4000-8000-000000000002", slug: "demo-greenline-shore-care",
    name: "Greenline Shore Care (demo)", type: "ngo", city: "Chennai", state: "Tamil Nadu",
    tagline: "Coastal clean-ups with waste sorting and simple data logging.",
    description: "A fictional NGO used to demonstrate the platform. Its example opportunities show how an environmental group can describe safety requirements, timings and what volunteers should bring.",
    causes: ["environment", "community_development"],
  }),
  org({
    id: "d0000000-0000-4000-8000-000000000003", slug: "demo-saathi-digital-literacy",
    name: "Saathi Digital Literacy Network (demo)", type: "social_enterprise", city: "Pune", state: "Maharashtra",
    tagline: "Helping first-time smartphone users get comfortable with everyday digital services.",
    description: "A fictional social enterprise. Its sample listings illustrate remote and hybrid roles, skill requirements and multi-week commitments.",
    causes: ["digital_literacy", "rural_development"],
  }),
  org({
    id: "d0000000-0000-4000-8000-000000000004", slug: "demo-campus-care-circle",
    name: "Campus Care Circle (demo)", type: "educational_institution", city: "Jaipur", state: "Rajasthan",
    tagline: "A student volunteering cell coordinating health camps and animal shelter visits.",
    description: "A fictional college volunteering cell, included to show how institutions can coordinate student volunteers. This organisation is shown as pending verification in the admin demo.",
    causes: ["health", "animal_welfare"], verification_status: "pending", verified_at: null,
  }),
];

const opp = (o: Partial<Opportunity> & Pick<Opportunity, "id" | "org_id" | "slug" | "title" | "summary" | "category">): Opportunity => {
  const g = demoOrganisations.find((x) => x.id === o.org_id)!;
  return {
    description: "", mode: "in_person", city: g.city, state: g.state, address: null, starts_at: null, ends_at: null,
    commitment: null, hours_per_session: null, volunteers_needed: null, skills: [], requirements: null, min_age: 18,
    status: "published", published_at: at(-10), is_demo: true, created_at: created,
    organisation: { id: g.id, slug: g.slug, name: g.name, verification_status: g.verification_status, is_demo: true, city: g.city, state: g.state },
    ...o,
  };
};

export const demoOpportunities: Opportunity[] = [
  opp({
    id: "e0000000-0000-4000-8000-000000000001", org_id: demoOrganisations[0]!.id, slug: "demo-weekend-reading-circle",
    title: "Weekend reading circle facilitator", category: "education",
    summary: "Lead a small group of children aged 8 to 12 through a storybook and a short discussion.",
    description: "Each session has four to six children and two volunteers. You will read aloud, ask simple questions, and note which books the group enjoyed.\n\nThis is a fictional listing used to demonstrate the platform.",
    starts_at: at(6, 10), ends_at: at(6, 13), commitment: "Saturdays, 3 hours", hours_per_session: 3, volunteers_needed: 8,
    skills: ["Teaching", "Malayalam", "Storytelling"], requirements: "Comfortable reading aloud in Malayalam or English. Child-safety briefing before the first session.",
    address: "Community hall, Kadavanthra (sample address)",
  }),
  opp({
    id: "e0000000-0000-4000-8000-000000000002", org_id: demoOrganisations[0]!.id, slug: "demo-maths-clinic-volunteer",
    title: "Maths clinic volunteer", category: "education",
    summary: "Help secondary-school students practise maths problems in a quiet, one-to-one setting.",
    starts_at: at(9, 16), ends_at: at(9, 18), commitment: "Weekday evenings, 2 hours", hours_per_session: 2, volunteers_needed: 5,
    skills: ["Mathematics", "Teaching"],
  }),
  opp({
    id: "e0000000-0000-4000-8000-000000000003", org_id: demoOrganisations[1]!.id, slug: "demo-beach-clean-up-and-waste-audit",
    title: "Beach clean-up and waste audit", category: "environment",
    summary: "Collect and sort shoreline waste, then log quantities by type so the data can inform local action.",
    description: "Gloves, bags and tally sheets are provided in this example. Volunteers work in teams of five with a team lead.\n\nThis is a fictional listing used to demonstrate the platform.",
    starts_at: at(4, 6), ends_at: at(4, 9), commitment: "One morning", hours_per_session: 3, volunteers_needed: 40,
    skills: ["Teamwork", "Data entry"], requirements: "Closed shoes and a water bottle.",
  }),
  opp({
    id: "e0000000-0000-4000-8000-000000000004", org_id: demoOrganisations[1]!.id, slug: "demo-mangrove-nursery-helper",
    title: "Mangrove nursery helper", category: "environment",
    summary: "Fill grow bags, water saplings and help maintain a small mangrove nursery.",
    starts_at: at(13, 7), ends_at: at(13, 11), commitment: "Monthly, 4 hours", hours_per_session: 4, volunteers_needed: 12,
    skills: ["Gardening"],
  }),
  opp({
    id: "e0000000-0000-4000-8000-000000000005", org_id: demoOrganisations[2]!.id, slug: "demo-remote-digital-helpline-buddy",
    title: "Remote digital helpline buddy", category: "digital_literacy", mode: "remote", city: null, state: null,
    summary: "Answer video calls from first-time smartphone users and walk them through everyday tasks such as UPI payments.",
    commitment: "Two evenings a week for six weeks", hours_per_session: 1.5, volunteers_needed: 20,
    skills: ["Hindi", "Marathi", "Patience", "UPI"], requirements: "Stable internet and a quiet place to talk.",
  }),
  opp({
    id: "e0000000-0000-4000-8000-000000000006", org_id: demoOrganisations[2]!.id, slug: "demo-village-smartphone-workshop",
    title: "Village smartphone workshop assistant", category: "rural_development", mode: "hybrid",
    summary: "Help run a half-day workshop on safe phone use, including spotting payment scams.",
    starts_at: at(18, 10), ends_at: at(18, 14), commitment: "One day, plus one online briefing", hours_per_session: 4,
    volunteers_needed: 6, skills: ["Marathi", "Public speaking"], city: "Pune", state: "Maharashtra",
  }),
  opp({
    id: "e0000000-0000-4000-8000-000000000007", org_id: demoOrganisations[0]!.id, slug: "demo-community-library-cataloguing",
    title: "Community library cataloguing", category: "community_development",
    summary: "Catalogue donated books into a simple spreadsheet so the library can lend them.",
    commitment: "Flexible, about 2 hours a week", hours_per_session: 2, volunteers_needed: 3, skills: ["Spreadsheets", "Organisation"],
  }),
  opp({
    id: "e0000000-0000-4000-8000-000000000008", org_id: demoOrganisations[1]!.id, slug: "demo-flood-preparedness-kit-packing",
    title: "Flood preparedness kit packing", category: "disaster_relief",
    summary: "Pack and label household preparedness kits ahead of the monsoon season.",
    starts_at: at(25, 9), ends_at: at(25, 15), hours_per_session: 6, volunteers_needed: 25, skills: ["Teamwork"],
  }),
];

const profile = (p: Partial<Profile> & Pick<Profile, "id" | "role" | "full_name">): Profile => ({
  headline: null, bio: null, city: null, state: null, skills: [], causes: [], availability: "weekends", remote_ok: true,
  is_adult_confirmed: true, is_suspended: false, created_at: created, ...p,
});

export const demoProfiles: Profile[] = [
  profile({
    id: "f0000000-0000-4000-8000-000000000001", role: "volunteer", full_name: "Demo Volunteer",
    headline: "Engineering student who likes teaching", city: "Kochi", state: "Kerala",
    skills: ["Teaching", "Malayalam", "Spreadsheets"], causes: ["education", "environment", "digital_literacy"],
  }),
  profile({ id: "f0000000-0000-4000-8000-000000000002", role: "organisation", full_name: "Demo Coordinator", city: "Kochi", state: "Kerala" }),
  profile({ id: "f0000000-0000-4000-8000-000000000003", role: "admin", full_name: "Demo Administrator" }),
  profile({ id: "f0000000-0000-4000-8000-000000000004", role: "volunteer", full_name: "Sample Applicant A", city: "Kochi", state: "Kerala", skills: ["Storytelling"], causes: ["education"], headline: "Retired school teacher" }),
  profile({ id: "f0000000-0000-4000-8000-000000000005", role: "volunteer", full_name: "Sample Applicant B", city: "Ernakulam", state: "Kerala", skills: ["Mathematics"], causes: ["education"] }),
];

export const DEMO_PERSONAS = {
  volunteer: demoProfiles[0]!,
  organisation: demoProfiles[1]!,
  admin: demoProfiles[2]!,
} as const;
export type DemoPersona = keyof typeof DEMO_PERSONAS;

const app = (a: Partial<Application> & Pick<Application, "id" | "opportunity_id" | "volunteer_id" | "status">): Application => ({
  motivation: null, org_note: null, created_at: at(-5), updated_at: at(-3), ...a,
  opportunity: demoOpportunities.find((o) => o.id === a.opportunity_id),
  volunteer: demoProfiles.find((p) => p.id === a.volunteer_id),
});

export const demoApplications: Application[] = [
  app({ id: "a0000000-0000-4000-8000-000000000001", opportunity_id: demoOpportunities[0]!.id, volunteer_id: demoProfiles[0]!.id, status: "accepted", motivation: "I help my younger cousins with reading and would like to do this more regularly.", org_note: "Welcome aboard. Please arrive 15 minutes early for the briefing." }),
  app({ id: "a0000000-0000-4000-8000-000000000002", opportunity_id: demoOpportunities[2]!.id, volunteer_id: demoProfiles[0]!.id, status: "applied", motivation: "I would like to help with the waste audit data." }),
  app({ id: "a0000000-0000-4000-8000-000000000003", opportunity_id: demoOpportunities[0]!.id, volunteer_id: demoProfiles[3]!.id, status: "applied", motivation: "I taught primary classes for many years." }),
  app({ id: "a0000000-0000-4000-8000-000000000004", opportunity_id: demoOpportunities[1]!.id, volunteer_id: demoProfiles[4]!.id, status: "shortlisted" }),
  app({ id: "a0000000-0000-4000-8000-000000000005", opportunity_id: demoOpportunities[6]!.id, volunteer_id: demoProfiles[0]!.id, status: "accepted" }),
];

export const demoSavedIds = [demoOpportunities[4]!.id, demoOpportunities[3]!.id];

export const demoRecords: ParticipationRecord[] = [
  {
    id: "r0000000-0000-4000-8000-000000000001", opportunity_id: demoOpportunities[6]!.id, org_id: demoOrganisations[0]!.id,
    volunteer_id: demoProfiles[0]!.id, method: "qr_code", checked_in_at: at(-12, 15), hours: 2, status: "verified",
    org_note: null, verified_at: at(-11), certificate_code: "DEMO0000CAFE",
    opportunity: { id: demoOpportunities[6]!.id, title: demoOpportunities[6]!.title, slug: demoOpportunities[6]!.slug, category: "community_development", is_demo: true },
    organisation: { id: demoOrganisations[0]!.id, name: demoOrganisations[0]!.name, slug: demoOrganisations[0]!.slug },
    volunteer: { id: demoProfiles[0]!.id, full_name: demoProfiles[0]!.full_name },
  },
  {
    id: "r0000000-0000-4000-8000-000000000002", opportunity_id: demoOpportunities[6]!.id, org_id: demoOrganisations[0]!.id,
    volunteer_id: demoProfiles[0]!.id, method: "qr_code", checked_in_at: at(-5, 15), hours: null, status: "checked_in",
    org_note: null, verified_at: null, certificate_code: null,
    opportunity: { id: demoOpportunities[6]!.id, title: demoOpportunities[6]!.title, slug: demoOpportunities[6]!.slug, category: "community_development", is_demo: true },
    organisation: { id: demoOrganisations[0]!.id, name: demoOrganisations[0]!.name, slug: demoOrganisations[0]!.slug },
    volunteer: { id: demoProfiles[0]!.id, full_name: demoProfiles[0]!.full_name },
  },
];

export const demoSessions: CheckinSession[] = [
  {
    id: "s0000000-0000-4000-8000-000000000001", opportunity_id: demoOpportunities[0]!.id, label: "Saturday reading circle",
    opens_at: at(6, 9), closes_at: at(6, 14), created_at: at(-1),
    opportunity: { id: demoOpportunities[0]!.id, title: demoOpportunities[0]!.title, slug: demoOpportunities[0]!.slug },
  },
];

export const demoNotifications: Notification[] = [
  { id: "n1", title: "Your application for Weekend reading circle facilitator was accepted", body: "Welcome aboard. Please arrive 15 minutes early for the briefing.", link: "/dashboard/applications", read_at: null, created_at: at(-3) },
  { id: "n2", title: "Your participation in Community library cataloguing was verified", body: null, link: "/dashboard/history", read_at: at(-10), created_at: at(-11) },
];

export const demoReports: Report[] = [
  { id: "p0000000-0000-4000-8000-000000000001", reporter_id: demoProfiles[3]!.id, target_type: "opportunity", target_id: demoOpportunities[7]!.id, reason: "misleading", details: "Sample report: the listed timings differ from the organisation's own page.", status: "open", resolution_note: null, created_at: at(-2), resolved_at: null },
];

export const demoAudit: AuditEntry[] = [
  { id: 1, actor_id: demoProfiles[2]!.id, action: "organisation.verified", target_type: "organisation", target_id: demoOrganisations[0]!.id, details: { note: "Sample: checked public registration and website" }, created_at: at(-20) },
  { id: 2, actor_id: demoProfiles[2]!.id, action: "opportunity.published", target_type: "opportunity", target_id: demoOpportunities[7]!.id, details: {}, created_at: at(-9) },
];
