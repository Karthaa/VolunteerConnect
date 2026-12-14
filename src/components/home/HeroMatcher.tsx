"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { demoOpportunities } from "@/lib/demo-data";
import { recommend } from "@/lib/match";
import { categoryShort } from "@/lib/constants";
import { IconCheck, IconPin } from "@/components/icons";

const CAUSES = ["education", "environment", "digital_literacy", "health", "animal_welfare", "women_child_welfare"] as const;
const SKILLS = ["Teaching", "Data entry", "Hindi", "Malayalam", "Gardening", "Photography"];
const CITIES = [
  { city: "Kochi", state: "Kerala" },
  { city: "Chennai", state: "Tamil Nadu" },
  { city: "Pune", state: "Maharashtra" },
  { city: "Jaipur", state: "Rajasthan" },
  { city: "Thrissur", state: "Kerala" },
];

/**
 * The real matching function, run in the browser against the sample listings,
 * so a visitor can see how recommendations are made before signing up.
 */
export function HeroMatcher({ demo }: { demo: boolean }) {
  const [causes, setCauses] = useState<string[]>(["education"]);
  const [skills, setSkills] = useState<string[]>(["Teaching"]);
  const [place, setPlace] = useState(0);
  const [remote, setRemote] = useState(true);

  const results = useMemo(() => {
    const p = CITIES[place]!;
    return recommend({ causes, skills, city: p.city, state: p.state, remote_ok: remote }, demoOpportunities, 3);
  }, [causes, skills, place, remote]);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  return (
    <section aria-label="Try the matching" className="relative rounded-3xl bg-white p-5 text-ink shadow-[0_30px_80px_-30px_rgb(11_14_31/0.55)] sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-lg font-bold">Find your match</p>
        <span className="rounded-full bg-coral-50 px-2.5 py-0.5 text-xs font-semibold text-coral-800">Sample listings</span>
      </div>

      <fieldset className="mt-4">
        <legend className="text-xs font-medium text-muted">Causes you care about</legend>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {CAUSES.map((c) => (
            <Chip key={c} on={causes.includes(c)} onClick={() => toggle(causes, setCauses, c)}>{categoryShort(c)}</Chip>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-3">
        <legend className="text-xs font-medium text-muted">Skills</legend>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {SKILLS.map((s) => <Chip key={s} on={skills.includes(s)} onClick={() => toggle(skills, setSkills, s)}>{s}</Chip>)}
        </div>
      </fieldset>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm">
          <IconPin className="h-4 w-4 shrink-0 text-muted" />
          <span className="sr-only">Your city</span>
          <select id="hm-city" value={place} onChange={(e) => setPlace(Number(e.target.value))} className="rounded-lg border border-line-strong bg-white px-2.5 py-1.5 text-sm font-medium focus:border-brand-600 focus:outline-none">
            {CITIES.map((c, i) => <option key={c.city} value={i}>{c.city}</option>)}
          </select>
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
          <input id="hm-remote" type="checkbox" checked={remote} onChange={(e) => setRemote(e.target.checked)} className="h-4 w-4 accent-brand-600" />
          Open to remote
        </label>
      </div>

      <ol className="mt-5 space-y-2.5" aria-live="polite">
        {results.length === 0 && (
          <li className="rounded-2xl bg-sand px-4 py-6 text-center text-sm text-muted">No sample listing fits yet. Pick a cause or a skill.</li>
        )}
        {results.map((r, i) => (
          <li key={r.opportunity.id} className="animate-rise rounded-2xl border border-line p-3.5" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted">{categoryShort(r.opportunity.category)} · {r.opportunity.mode === "remote" ? "Remote" : r.opportunity.city}</p>
                {demo ? (
                  <Link href={`/opportunities/${r.opportunity.slug}`} className="mt-0.5 block truncate font-semibold hover:text-brand-700">{r.opportunity.title}</Link>
                ) : (
                  <p className="mt-0.5 truncate font-semibold">{r.opportunity.title}</p>
                )}
              </div>
              <Score value={r.score} />
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {r.reasons.slice(0, 2).map((why) => (
                <li key={why} className="flex items-center gap-1 text-xs text-ink-soft"><IconCheck className="h-3.5 w-3.5 text-verified" />{why}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-muted">Fictional listings. Every match shows its reasons, so you can see why it was suggested.</p>
    </section>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors ${on ? "border-brand-600 bg-brand-600 text-white" : "border-line-strong bg-white text-ink-soft hover:border-ink-soft"}`}>
      {children}
    </button>
  );
}

function Score({ value }: { value: number }) {
  const pct = Math.min(100, value);
  return (
    <div className="flex shrink-0 flex-col items-end">
      <span className="font-display text-xl font-bold leading-none text-brand-700">{pct}</span>
      <span className="mt-1 block h-1.5 w-14 overflow-hidden rounded-full bg-brand-50" aria-hidden>
        <span className="block h-full rounded-full bg-coral-400 transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </span>
      <span className="sr-only">Match score {pct} out of 100</span>
    </div>
  );
}
