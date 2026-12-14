import Link from "next/link";
import { LogoMark } from "./Logo";
import { FOUNDER } from "@/lib/config";

const COLS = [
  { title: "Volunteer", links: [["/opportunities", "Explore opportunities"], ["/how-it-works", "How it works"], ["/signup?as=volunteer", "Create a volunteer profile"], ["/verify", "Check a certificate"]] },
  { title: "Organisations", links: [["/for-organisations", "Why list with us"], ["/signup?as=organisation", "Register an organisation"], ["/trust", "Verification process"], ["/organisations", "Browse organisations"]] },
  { title: "Volunteer Connect", links: [["/about", "About and founder"], ["/mission", "Mission and vision"], ["/impact", "Impact and community"], ["/faq", "FAQ"], ["/contact", "Contact"]] },
];

export function SiteFooter() {
  return (
    <footer className="bg-brand-950 text-white/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark tone="white" />
            <span className="font-display text-lg font-bold tracking-tight text-white">Volunteer Connect</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
            An early-stage initiative, founded by {FOUNDER}, to make volunteering in India easier to find, better organised and verifiable.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <p className="text-sm font-semibold text-white">{c.title}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {c.links.map(([href, label]) => (
                <li key={href}><Link href={href!} className="text-white/65 hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Volunteer Connect. Early-stage project; not a registered charity.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/case-study" className="hover:text-white">Project case study</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
