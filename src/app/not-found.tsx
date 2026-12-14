import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="container-page grid min-h-[60vh] place-items-center py-20 text-center">
        <div>
          <p className="eyebrow">404</p>
          <h1 className="display mt-3 text-4xl text-ink">We could not find that page</h1>
          <p className="mt-3 text-muted">The listing may have closed, or the link may be mistyped.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/opportunities" className="btn-primary">Browse opportunities</Link>
            <Link href="/" className="btn-secondary">Home</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
