import type { Opportunity, Profile } from "./types";
import { categoryShort } from "./constants";

export interface MatchResult {
  opportunity: Opportunity;
  score: number;
  reasons: string[];
}

const norm = (s: string) => s.trim().toLowerCase();

/**
 * Transparent, rule-based matching. Every point is explained to the volunteer,
 * so recommendations can be understood and challenged. Weights are deliberately
 * simple; see docs/research/03-rnd-and-patentability.md for the roadmap towards
 * learned ranking once real outcome data exists.
 */
export function scoreOpportunity(profile: Pick<Profile, "causes" | "skills" | "city" | "state" | "remote_ok">, opp: Opportunity, now = new Date()): MatchResult {
  let score = 0;
  const reasons: string[] = [];

  if (profile.causes.includes(opp.category)) {
    score += 40;
    reasons.push(`Matches your cause: ${categoryShort(opp.category)}`);
  }

  const mySkills = new Set(profile.skills.map(norm));
  const shared = opp.skills.filter((s) => mySkills.has(norm(s)));
  if (shared.length) {
    score += Math.min(30, shared.length * 12);
    reasons.push(`Uses your skills: ${shared.slice(0, 3).join(", ")}`);
  }

  if (opp.mode === "remote") {
    if (profile.remote_ok) {
      score += 15;
      reasons.push("Remote, and you are open to remote work");
    }
  } else if (profile.city && opp.city && norm(profile.city) === norm(opp.city)) {
    score += 25;
    reasons.push(`In your city, ${opp.city}`);
  } else if (profile.state && opp.state && norm(profile.state) === norm(opp.state)) {
    score += 12;
    reasons.push(`In your state, ${opp.state}`);
  }

  if (opp.starts_at) {
    const days = (new Date(opp.starts_at).getTime() - now.getTime()) / 86_400_000;
    if (days >= 0 && days <= 21) {
      score += 5;
      reasons.push("Starts within three weeks");
    }
  }

  return { opportunity: opp, score, reasons };
}

export function recommend(profile: Parameters<typeof scoreOpportunity>[0], opps: Opportunity[], limit = 6, now = new Date()) {
  return opps
    .filter((o) => o.status === "published" && (!o.ends_at || new Date(o.ends_at) >= now))
    .map((o) => scoreOpportunity(profile, o, now))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.opportunity.title.localeCompare(b.opportunity.title))
    .slice(0, limit);
}
