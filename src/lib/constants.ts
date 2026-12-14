export const CATEGORIES = [
  { id: "education", label: "Education and teaching", short: "Education" },
  { id: "environment", label: "Environmental conservation", short: "Environment" },
  { id: "health", label: "Healthcare and community welfare", short: "Health and welfare" },
  { id: "disaster_relief", label: "Disaster relief", short: "Disaster relief" },
  { id: "animal_welfare", label: "Animal welfare", short: "Animal welfare" },
  { id: "rural_development", label: "Rural development", short: "Rural development" },
  { id: "women_child_welfare", label: "Women and child welfare", short: "Women and children" },
  { id: "digital_literacy", label: "Technology and digital literacy", short: "Digital literacy" },
  { id: "community_development", label: "Community development", short: "Community" },
  { id: "other", label: "Other social impact", short: "Other" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];
export const CATEGORY_IDS = CATEGORIES.map((c) => c.id) as [CategoryId, ...CategoryId[]];
export const categoryLabel = (id: string) => CATEGORIES.find((c) => c.id === id)?.label ?? "Other";
export const categoryShort = (id: string) => CATEGORIES.find((c) => c.id === id)?.short ?? "Other";

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi",
  "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
] as const;

export const ORG_TYPES = [
  { id: "ngo", label: "NGO or nonprofit" },
  { id: "community_group", label: "Community group" },
  { id: "educational_institution", label: "Educational institution" },
  { id: "social_enterprise", label: "Social enterprise" },
  { id: "csr_initiative", label: "CSR initiative" },
  { id: "government_programme", label: "Government programme" },
  { id: "other", label: "Other initiative" },
] as const;
export const orgTypeLabel = (id: string) => ORG_TYPES.find((t) => t.id === id)?.label ?? "Organisation";

export const MODES = [
  { id: "in_person", label: "In person" },
  { id: "remote", label: "Remote" },
  { id: "hybrid", label: "Hybrid" },
] as const;
export const modeLabel = (id: string) => MODES.find((m) => m.id === id)?.label ?? id;

export const AVAILABILITY = [
  { id: "weekdays", label: "Weekdays" },
  { id: "weekends", label: "Weekends" },
  { id: "evenings", label: "Evenings" },
  { id: "flexible", label: "Flexible" },
] as const;

export const REPORT_REASONS = [
  { id: "misleading", label: "Misleading or false information" },
  { id: "fees_requested", label: "Asks volunteers to pay a fee" },
  { id: "unsafe", label: "Unsafe activity or location" },
  { id: "impersonation", label: "Pretends to be another organisation" },
  { id: "harassment", label: "Harassment or abuse" },
  { id: "spam", label: "Spam" },
  { id: "other", label: "Something else" },
] as const;

export const APPLICATION_STATUS_LABEL: Record<string, string> = {
  applied: "Applied",
  shortlisted: "Shortlisted",
  accepted: "Accepted",
  declined: "Not selected",
  withdrawn: "Withdrawn",
};
