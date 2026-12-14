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
            className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-medium ${isActive(i.href) ? "bg-brand-600 text-white" : "text-ink-soft hover:bg-sand"}`}>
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
          className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${isActive(i.href) ? "bg-white/12 text-white shadow-[inset_3px_0_0_var(--color-coral-400)]" : "text-white/70 hover:bg-white/5 hover:text-white"}`}>
          {i.label}
          {!!i.badge && <span className="rounded-full bg-coral-400 px-2 text-xs font-bold text-ink">{i.badge}</span>}
        </Link>
      ))}
    </nav>
  );
}
