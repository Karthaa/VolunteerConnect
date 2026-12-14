import { describe, expect, it } from "vitest";
import { recommend, scoreOpportunity } from "./match";
import type { Opportunity } from "./types";

const base: Opportunity = {
  id: "1", org_id: "o", slug: "s", title: "T", summary: "Summary text", description: "", category: "education",
  mode: "in_person", city: "Kochi", state: "Kerala", address: null, starts_at: null, ends_at: null,
  commitment: null, hours_per_session: 2, volunteers_needed: 5, skills: ["Teaching", "Malayalam"], requirements: null,
  min_age: 18, status: "published", published_at: null, is_demo: true, created_at: "",
};
const profile = { causes: ["education"], skills: ["teaching"], city: "kochi", state: "Kerala", remote_ok: true };

describe("scoreOpportunity", () => {
  it("explains every point it awards", () => {
    const r = scoreOpportunity(profile, base);
    expect(r.score).toBe(40 + 12 + 25);
    expect(r.reasons).toEqual(["Matches your cause: Education", "Uses your skills: Teaching", "In your city, Kochi"]);
  });
  it("prefers city over state and never double-counts", () => {
    const r = scoreOpportunity({ ...profile, city: "Thrissur" }, base);
    expect(r.reasons).toContain("In your state, Kerala");
    expect(r.score).toBe(40 + 12 + 12);
  });
  it("respects remote preference", () => {
    const remote = { ...base, mode: "remote" as const };
    expect(scoreOpportunity({ ...profile, remote_ok: false, causes: [], skills: [] }, remote).score).toBe(0);
    expect(scoreOpportunity({ ...profile, remote_ok: true, causes: [], skills: [] }, remote).score).toBe(15);
  });
});

describe("recommend", () => {
  it("drops unpublished, past and zero-score opportunities", () => {
    const now = new Date("2026-12-14T00:00:00Z");
    const list = [
      base,
      { ...base, id: "2", status: "draft" as const },
      { ...base, id: "3", ends_at: "2026-01-01T00:00:00Z" },
      { ...base, id: "4", category: "animal_welfare", skills: [], city: "Pune", state: "Maharashtra" },
    ];
    expect(recommend(profile, list, 10, now).map((r) => r.opportunity.id)).toEqual(["1"]);
  });
});
