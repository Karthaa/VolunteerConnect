import Link from "next/link";

/** The mark: two linked rings (a volunteer and a cause) with a marigold point where they meet. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#0e6b74" />
      <circle cx="16" cy="20" r="7.5" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="24" cy="20" r="7.5" fill="none" stroke="#fff" strokeWidth="3" strokeOpacity="0.72" />
      <circle cx="20" cy="14.4" r="2.6" fill="#f2a93b" />
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2.5 rounded-lg" aria-label="Volunteer Connect home">
      <LogoMark />
      <span className="text-[17px] font-semibold tracking-tight text-ink">
        Volunteer <span className="text-peacock-700">Connect</span>
      </span>
    </Link>
  );
}
