import Link from "next/link";

/**
 * The mark: a check (a verified hour) whose long stroke becomes a raised arm,
 * with a coral head at its end. Read it as "someone putting their hand up",
 * or as "done and confirmed". Both are the product.
 */
export function LogoMark({ className = "h-8 w-8", tone = "brand" }: { className?: string; tone?: "brand" | "white" }) {
  const tile = tone === "white" ? "#ffffff" : "#2f3fe0";
  const stroke = tone === "white" ? "#2f3fe0" : "#ffffff";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M12 0H28A12 12 0 0 1 40 12V28A12 12 0 0 1 28 40H0V12A12 12 0 0 1 12 0Z" fill={tile} />
      <path d="M9 21.5 L16 28.5 L25.2 17" fill="none" stroke={stroke} strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="29.4" cy="11.4" r="4.4" fill="#ff6b45" />
    </svg>
  );
}

export function Logo({ href = "/", tone = "ink" }: { href?: string; tone?: "ink" | "white" }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2.5 rounded-lg" aria-label="Volunteer Connect home">
      <LogoMark tone={tone === "white" ? "white" : "brand"} />
      <span className={`font-display text-[18px] font-bold tracking-[-0.02em] ${tone === "white" ? "text-white" : "text-ink"}`}>
        Volunteer Connect
      </span>
    </Link>
  );
}
