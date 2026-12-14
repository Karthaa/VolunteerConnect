import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { Avatar } from "./ui";
import { AppNav, type NavItem } from "./AppNav";
import { signOut } from "@/lib/actions/auth";
import type { Viewer } from "@/lib/types";

export function AppShell({ viewer, nav, area, children }: { viewer: Viewer; nav: NavItem[]; area: string; children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-sand">
      {viewer.isDemo && (
        <div className="bg-coral-50 text-coral-800">
          <p className="px-5 py-2 text-center text-[13px]"><strong>Demo dashboard</strong> with fictional sample data. Buttons that would change data are switched off. <Link href="/demo" className="font-semibold underline">Switch role</Link></p>
        </div>
      )}
      <div className="flex">
        <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col bg-brand-950 px-4 py-6 text-white lg:flex">
          <div className="px-2"><Logo tone="white" /></div>
          <p className="mt-8 px-3 text-xs font-semibold text-brand-300">{area}</p>
          <AppNav items={nav} />
          <div className="mt-auto border-t border-white/10 pt-4">
            <div className="flex items-center gap-3 px-2">
              <Avatar name={viewer.profile.full_name || "You"} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{viewer.profile.full_name || "Your account"}</p>
                <p className="truncate text-xs capitalize text-brand-200">{viewer.profile.role}</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2 px-2">
              <Link href="/" className="btn btn-sm text-white/75 hover:bg-white/10 hover:text-white">Site</Link>
              <form action={signOut}><button className="btn btn-sm text-white/75 hover:bg-white/10 hover:text-white">{viewer.isDemo ? "Exit demo" : "Log out"}</button></form>
            </div>
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-surface/95 px-4 py-3 backdrop-blur lg:hidden">
            <Logo />
            <form action={signOut} className="ml-auto"><button className="btn-ghost btn-sm">{viewer.isDemo ? "Exit" : "Log out"}</button></form>
          </header>
          <div className="border-b border-line bg-surface px-4 lg:hidden"><AppNav items={nav} mobile /></div>
          <main id="main" className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">{children}</main>
        </div>
      </div>
    </div>
  );
}

export function DashHeader({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="display text-3xl text-ink sm:text-[2.5rem] sm:leading-tight">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, action, children, className = "" }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`card p-6 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="font-display text-lg font-bold text-ink">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
