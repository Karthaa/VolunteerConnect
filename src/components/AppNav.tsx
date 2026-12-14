"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavItem { href: string; label: string; badge?: number }

export function AppNav({ items, mobile }: { items: NavItem[]; mobile?: boolean }) {
  const path = usePathname();
  const isActive = (href: string) => path === href || (href.split("/").length > 2 && path.startsWith(`${href}/`));
  if (mobile) {
    return (
      <nav aria-label="Dashboard" className="-mx-1 flex gap-1 overflow-x-auto py-2">
        {items.map((i) => (
          <Link key={i.href} href={i.href} aria-current={isActive(i.href) ? "page" : undefined}
            className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-medium ${isActive(i.href) ? "bg-peacock-600 text-white" : "text-ink-soft hover:bg-sand"}`}>
            {i.label}{i.badge ? ` (${i.badge})` : ""}
          </Link>
        ))}
      </nav>
    );
  }
  return (
    <nav aria-label="Dashboard" className="mt-2 flex flex-col gap-0.5">
      {items.map((i) => (
        <Link key={i.href} href={i.href} aria-current={isActive(i.href) ? "page" : undefined}
          className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${isActive(i.href) ? "bg-peacock-50 text-peacock-700" : "text-ink-soft hover:bg-sand hover:text-ink"}`}>
          {i.label}
          {!!i.badge && <span className="rounded-full bg-marigold-400 px-2 text-xs font-bold text-ink">{i.badge}</span>}
        </Link>
      ))}
    </nav>
  );
}
