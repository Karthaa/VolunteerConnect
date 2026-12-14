import Link from "next/link";
import { Logo } from "./Logo";
import { AccountLinks, MobileNav } from "./SiteHeaderClient";

export const NAV = [
  { href: "/opportunities", label: "Opportunities" },
  { href: "/organisations", label: "Organisations" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/trust", label: "Trust and safety" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <div className="container-page flex h-16 items-center gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden flex-1 items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full px-3 py-2 text-[15px] font-medium text-ink-soft transition-colors hover:bg-sand hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <AccountLinks />
          <MobileNav items={NAV} />
        </div>
      </div>
    </header>
  );
}
