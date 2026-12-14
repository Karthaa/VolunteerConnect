import Link from "next/link";

export function Tabs({ base, tabs, current }: { base: string; tabs: readonly (readonly [string, string])[]; current: string }) {
  return (
    <nav aria-label="Filter" className="mb-6 flex flex-wrap gap-2">
      {tabs.map(([s, label]) => (
        <Link key={s} href={`${base}?status=${s}`} aria-current={current === s ? "page" : undefined} className={`rounded-full px-3 py-1.5 text-sm font-medium ${current === s ? "bg-ink text-white" : "border border-line bg-surface text-ink-soft"}`}>{label}</Link>
      ))}
    </nav>
  );
}
