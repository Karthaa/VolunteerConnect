/**
 * AI-powered volunteer-to-event matching algorithm.
 *
 * Scoring factors (total = 100):
 *  - Skill overlap        : 60 pts
 *  - Location match       : 20 pts
 *  - Trust score bonus    : 20 pts
 */

export function computeMatchScore(params: {
  volunteerSkills: string[];
  requiredSkills: string[];
  volunteerLocation: string;
  eventLocation: string;
  eventRemote: boolean;
  volunteerTrustScore: number;
}): number {
  const {
    volunteerSkills,
    requiredSkills,
    volunteerLocation,
    eventLocation,
    eventRemote,
    volunteerTrustScore,
  } = params;

  // Normalize skill strings to lowercase for comparison
  const vSkills = volunteerSkills.map((s) => s.toLowerCase().trim());
  const rSkills = requiredSkills.map((s) => s.toLowerCase().trim());

  // Skill overlap score (0–60)
  let skillScore = 0;
  if (rSkills.length === 0) {
    skillScore = 50; // no specific skills required → base score
  } else {
    const matched = vSkills.filter((vs) =>
      rSkills.some(
        (rs) =>
          rs.includes(vs) ||
          vs.includes(rs) ||
          levenshteinSimilarity(vs, rs) > 0.75
      )
    );
    skillScore = Math.round((matched.length / rSkills.length) * 60);
  }

  // Location score (0–20)
  let locationScore = 0;
  if (eventRemote) {
    locationScore = 20; // remote events are accessible to everyone
  } else {
    const vLoc = volunteerLocation.toLowerCase();
    const eLoc = eventLocation.toLowerCase();
    if (vLoc && eLoc && (vLoc.includes(eLoc) || eLoc.includes(vLoc))) {
      locationScore = 20;
    } else {
      // Partial city/state match
      const vParts = vLoc.split(/[\s,]+/);
      const eParts = eLoc.split(/[\s,]+/);
      const overlap = vParts.filter((p) => p.length > 2 && eParts.includes(p));
      locationScore = Math.min(overlap.length * 10, 20);
    }
  }

  // Trust score contribution (0–20)
  const trustBonus = Math.round((volunteerTrustScore / 100) * 20);

  const total = Math.min(100, skillScore + locationScore + trustBonus);
  return total;
}

/**
 * Levenshtein-based string similarity (0–1).
 */
function levenshteinSimilarity(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0 || n === 0) return 0;
  const dp: number[][] = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  const dist = dp[m][n];
  return 1 - dist / Math.max(m, n);
}
