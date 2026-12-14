/**
 * Researched facts shown on the site. Each one has a public source. Figures
 * are quoted as the source states them, including its own caveats.
 * Add a fact here only with a link someone else can check.
 */
export interface Fact {
  figure: string;
  claim: string;
  caveat?: string;
  source: string;
  href: string;
}

export const FACTS: Fact[] = [
  {
    figure: "31%",
    claim: "of adults surveyed in India said they had volunteered in the previous 30 days.",
    caveat: "Phone survey of 1,000 people, March to April 2025. The authors call the figures indicative, not national statistics.",
    source: "UN Volunteers, Comparative findings on volunteerism (2026)",
    href: "https://knowledge.unv.org/system/files/2026-07/V5%20Comparative%20Findings%20on%20Volunteerism.pdf",
  },
  {
    figure: "~88%",
    claim: "of that volunteering in India was informal: organised by people themselves rather than through an organisation.",
    caveat: "Same survey; 317 of 361 reported volunteering activities.",
    source: "UN Volunteers, Comparative findings on volunteerism (2026)",
    href: "https://knowledge.unv.org/system/files/2026-07/V5%20Comparative%20Findings%20on%20Volunteerism.pdf",
  },
  {
    figure: "24%",
    claim: "of nonprofits surveyed had no dedicated volunteer management team, and lack of awareness of opportunities was a leading recruitment barrier.",
    source: "GivingTuesday India, Udarta: findings on volunteer engagement",
    href: "https://www.givingtuesday.org/india/udarta-eg/report/volunteering/",
  },
  {
    figure: "70%",
    claim: "of nonprofits surveyed actively engage volunteers, and 93% rate that engagement as worthwhile.",
    source: "GivingTuesday India, Udarta: findings on volunteer engagement",
    href: "https://www.givingtuesday.org/india/udarta-eg/report/volunteering/",
  },
];

export const SOURCES = {
  unv: FACTS[0]!.href,
  givingTuesday: FACTS[2]!.href,
};
