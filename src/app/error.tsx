"use client";
import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main" className="container-page grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <h1 className="display text-4xl text-ink">Something went wrong</h1>
        <p className="mt-3 text-muted">Please try again. If it keeps happening, let us know through the contact page.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={reset} className="btn-primary">Try again</button>
          <Link href="/" className="btn-secondary">Home</Link>
        </div>
      </div>
    </main>
  );
}
