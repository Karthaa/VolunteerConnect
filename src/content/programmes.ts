/**
 * Established volunteering programmes in India, from each organisation's own
 * public pages. Volunteer Connect is not affiliated with any of them and does
 * not take applications for them: every entry links to where you apply.
 * Re-check each entry before relying on it; details can change.
 */
import type { Opportunity } from "@/lib/types";

export const PROGRAMMES_CHECKED = "14 December 2026";

export interface Programme {
  id: string;
  org: string;
  title: string;
  summary: string;
  category: string;
  mode: Opportunity["mode"];
  where: string;
  /** For matching: cities with in-person work, as "City, State". */
  places: string[];
  commitment: string;
  skills: string[];
  apply: string;
  source: string;
}

export const PROGRAMMES: Programme[] = [
  {
    id: "goonj",
    org: "Goonj",
    title: "Sort, process and run collection drives",
    summary: "Sort material at a Goonj Center of Circularity, join collection camps, or lend skills such as design, IT, translation or video.",
    category: "community_development",
    mode: "hybrid",
    where: "Delhi, Mumbai, Hyderabad, Chennai, Kolkata, Kochi, Dehradun, Rishikesh; remote after orientation",
    places: ["Delhi, Delhi", "Mumbai, Maharashtra", "Hyderabad, Telangana", "Chennai, Tamil Nadu", "Kolkata, West Bengal", "Kochi, Kerala"],
    commitment: "No minimum commitment; open to all ages",
    skills: ["Teamwork", "Design", "Translation", "Photography"],
    apply: "https://goonj.org/volunteer/",
    source: "goonj.org/volunteer",
  },
  {
    id: "mad",
    org: "Make A Difference (MAD)",
    title: "Teach or mentor children in shelter homes",
    summary: "Weekly classes for small groups of children, foundational skills or subject support from Grade 5 to 12, with monthly training. Other roles cover mentoring, fundraising and campaigns.",
    category: "education",
    mode: "in_person",
    where: "Several Indian cities, including Kochi",
    places: ["Kochi, Kerala"],
    commitment: "Weekly classes, typically over an academic year",
    skills: ["Teaching", "Mathematics", "English", "Mentoring"],
    apply: "https://makeadiff.in/",
    source: "makeadiff.in/apprenticeship/roles.html",
  },
  {
    id: "bhumi",
    org: "Bhumi",
    title: "Join a Bhumi volunteer club near you",
    summary: "Get matched to a local club working on education, environment, animals or community welfare, after a short in-person orientation.",
    category: "education",
    mode: "in_person",
    where: "Clubs in several cities; headquartered in Chennai",
    places: ["Chennai, Tamil Nadu"],
    commitment: "Matched to your time and interests",
    skills: ["Teaching", "Teamwork", "Event planning"],
    apply: "https://bhumi.ngo/join/volunteer",
    source: "bhumi.ngo/join/volunteer",
  },
  {
    id: "bluecross",
    org: "Blue Cross of India",
    title: "Care for rescued animals at the Guindy shelter",
    summary: "Walk and bathe dogs, hand-feed puppies and kittens, help with disinfection and large-animal care. Remote options include design, writing and school awareness workshops.",
    category: "animal_welfare",
    mode: "hybrid",
    where: "Chennai (on site); anywhere for remote roles",
    places: ["Chennai, Tamil Nadu"],
    commitment: "Regular shifts on site, or flexible remote help",
    skills: ["Animal care", "Design", "Writing"],
    apply: "https://bluecrossofindia.org/Volunteer.html",
    source: "bluecrossofindia.org/Volunteer.html",
  },
  {
    id: "redcross",
    org: "Indian Red Cross Society",
    title: "Volunteer in first aid, blood donation and disaster response",
    summary: "Support blood donation camps, first aid training, health projects and disaster management through your state or district branch.",
    category: "disaster_relief",
    mode: "in_person",
    where: "State and district branches across India",
    places: [],
    commitment: "Varies by branch and programme",
    skills: ["First aid", "Teamwork", "Logistics"],
    apply: "https://indianredcross.org/ircs/node/21",
    source: "indianredcross.org",
  },
  {
    id: "storyweaver",
    org: "StoryWeaver (Pratham Books)",
    title: "Translate children's storybooks into your language",
    summary: "Translate or create openly licensed picture books on StoryWeaver so children can read in their mother tongue. Work online, at your own pace.",
    category: "education",
    mode: "remote",
    where: "Online",
    places: [],
    commitment: "Self-paced, one story at a time",
    skills: ["Translation", "Malayalam", "Hindi", "Writing"],
    apply: "https://storyweaver.org.in/",
    source: "storyweaver.org.in",
  },
  {
    id: "nss",
    org: "National Service Scheme (NSS)",
    title: "Community service through your college NSS unit",
    summary: "A Government of India scheme for college students: regular community work through the year plus a residential special camp, organised by your college's NSS unit.",
    category: "community_development",
    mode: "in_person",
    where: "Participating colleges and universities across India",
    places: [],
    commitment: "Typically about 120 hours a year over two years, plus a camp",
    skills: ["Teamwork", "Leadership", "Teaching"],
    apply: "https://en.wikipedia.org/wiki/National_Service_Scheme",
    source: "Your college's NSS programme officer",
  },
  {
    id: "mybharat",
    org: "MY Bharat",
    title: "Find youth volunteering events on MY Bharat",
    summary: "The Ministry of Youth Affairs and Sports portal lists volunteering events and experiential learning programmes for young people across India.",
    category: "community_development",
    mode: "in_person",
    where: "Across India",
    places: [],
    commitment: "Event by event",
    skills: ["Teamwork", "Leadership"],
    apply: "https://mybharat.gov.in/",
    source: "mybharat.gov.in",
  },
];

/** Adapts a programme to the shape the matching function scores. */
export function programmeAsOpportunity(p: Programme, near?: { city: string; state: string }): Opportunity {
  const parsed = p.places.map((x) => { const [city, state] = x.split(", "); return { city: city!, state: state! }; });
  const place = (near && (parsed.find((x) => x.city === near.city) ?? parsed.find((x) => x.state === near.state))) || parsed[0] || null;
  return {
    id: p.id, org_id: p.id, slug: p.id, title: p.title, summary: p.summary, description: p.summary, category: p.category,
    mode: p.mode, city: place?.city ?? null, state: place?.state ?? null, address: null,
    starts_at: null, ends_at: null, commitment: p.commitment, hours_per_session: null, volunteers_needed: null,
    skills: p.skills, requirements: null, min_age: 0, status: "published", published_at: null, is_demo: false,
    created_at: "2026-12-14T00:00:00Z",
  };
}
