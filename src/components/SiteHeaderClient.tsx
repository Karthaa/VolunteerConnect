"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { IconMenu, IconX } from "./icons";
import { isDemoMode } from "@/lib/config";

type Account = { href: string; label: string } | null;

/** Reads sign-in state in the browser so public pages can stay statically rendered. */
function useAccount(): Account | undefined {
  const [account, setAccount] = useState<Account | undefined>(undefined);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (isDemoMode()) {
        const persona = document.cookie.match(/(?:^|; )vc_demo_persona=([^;]+)/)?.[1];
        const map: Record<string, Account> = {
          volunteer: { href: "/dashboard", label: "Demo dashboard" },
          organisation: { href: "/org", label: "Demo dashboard" },
          admin: { href: "/admin", label: "Demo admin" },
        };
        if (!cancelled) setAccount(persona ? map[persona] ?? null : null);
        return;
      }
      const { createClient } = await import("@/lib/supabase/browser");
      const supabase = createClient();
      const { data } = await supabase.auth.getSession();
      if (!data.session) return !cancelled && setAccount(null);
      const { data: profile } = await supabase.from("profiles").select("role").eq("id", data.session.user.id).maybeSingle();
      const href = profile?.role === "admin" ? "/admin" : profile?.role === "organisation" ? "/org" : "/dashboard";
      if (!cancelled) setAccount({ href, label: "Dashboard" });
    })().catch(() => !cancelled && setAccount(null));
    return () => { cancelled = true; };
  }, []);
  return account;
}

export function AccountLinks() {
  const account = useAccount();
  if (account === undefined) return <span className="hidden h-9 w-40 sm:block" aria-hidden />;
  if (account) return <Link href={account.href} className="btn-primary btn-sm hidden sm:inline-flex">{account.label}</Link>;
  return (
    <div className="hidden items-center gap-1 sm:flex">
      <Link href={isDemoMode() ? "/demo" : "/login"} className="btn-ghost btn-sm">{isDemoMode() ? "Try the demo" : "Log in"}</Link>
      <Link href="/signup" className="btn-primary btn-sm">Join</Link>
    </div>
  );
}

export function MobileNav({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const account = useAccount();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <div className="lg:hidden">
      <button type="button" className="btn-ghost btn-sm" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
        {open ? <IconX /> : <IconMenu />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      {open && (
        <div id="mobile-nav" className="absolute inset-x-0 top-16 border-b border-line bg-paper shadow-lg">
          <nav aria-label="Mobile" className="container-page flex flex-col py-3">
            {items.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-sand">{n.label}</Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-line pt-4">
              {account ? (
                <Link href={account.href} className="btn-primary flex-1">{account.label}</Link>
              ) : (
                <>
                  <Link href={isDemoMode() ? "/demo" : "/login"} className="btn-secondary flex-1">{isDemoMode() ? "Try the demo" : "Log in"}</Link>
                  <Link href="/signup" className="btn-primary flex-1">Join</Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
