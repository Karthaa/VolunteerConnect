import type { Metadata } from "next";
import Link from "next/link";
import { FOUNDER, FOUNDER_LINKS } from "@/lib/config";
import { PageIntro } from "@/components/ui";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "About Volunteer Connect", description: `Volunteer Connect is an early-stage initiative founded by ${FOUNDER} to make volunteering in India easier to find, organise and verify.`, alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="An early-stage initiative with a pan-India ambition">
        Volunteer Connect is an early-stage initiative founded by {FOUNDER}, built around a simple belief: meaningful change becomes possible when people who want to help can connect with the communities and organisations that need them.
      </PageIntro>
      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1fr_320px]">
        <Prose>
          <h2>Why it started</h2>
          <p>
            Volunteer Connect began as a student project by {FOUNDER}, a B.Tech Computer Science (AI and ML) student in Kerala. The starting observation was simple: people who wanted to help often did not know where to start, and when they did volunteer there was rarely a reliable record of it. Organisations, for their part, coordinated volunteers through phone calls, messaging groups and paper sign-in sheets.
          </p>
          <p>
            The first version of the idea was ambitious and technical: identity checks, machine-learned matching, tamper-proof credentials and a trust score. {FOUNDER} wrote it up as a provisional patent draft and presented the concept at a Pitchathon at college.
          </p>
          <h2>What changed</h2>
          <p>
            Turning that concept into a product meant asking what a first version could do honestly and well. The answer was to start with the basics that the rest depends on: organisations that have been reviewed, listings that say clearly what volunteers will do, a simple way to apply and be selected, and attendance that an organisation confirms rather than one a volunteer simply claims. The more advanced ideas are still on the roadmap, and they will be built once there is real usage to learn from.
          </p>
          <h2>Where we are now</h2>
          <ul>
            <li><strong>Stage:</strong> early stage. The platform is built and in early access.</li>
            <li><strong>Partners:</strong> we are looking for our first partner organisations. We do not have any formal partnerships yet.</li>
            <li><strong>Legal status:</strong> Volunteer Connect is not a registered charity, and it has no government affiliation.</li>
            <li><strong>Funding:</strong> self-funded. Volunteers will never pay to use it.</li>
          </ul>
          <p>If you run an organisation and want to try it, or want to help build it, <Link href="/contact">get in touch</Link>.</p>
        </Prose>
        <aside className="space-y-4">
          <div className="card p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/founder.jpg" alt={`Portrait of ${FOUNDER}`} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
            <p className="eyebrow mt-5">Founder</p>
            <p className="display mt-2 text-2xl text-ink">{FOUNDER}</p>
            <p className="mt-1 text-sm text-muted">Founder, product and engineering · Kerala, India</p>
            <div className="mt-3 flex flex-wrap gap-4">
              <a href={FOUNDER_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="link text-sm">LinkedIn</a>
              <a href={FOUNDER_LINKS.github} target="_blank" rel="noopener noreferrer" className="link text-sm">GitHub</a>
            </div>
          </div>
          <div className="card p-6 text-sm">
            <p className="font-semibold text-ink">Read more</p>
            <ul className="mt-3 space-y-2">
              <li><Link href="/mission" className="link">Mission, vision and roadmap</Link></li>
              <li><Link href="/case-study" className="link">Project case study</Link></li>
              <li><Link href="/trust" className="link">How verification works</Link></li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
