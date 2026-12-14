import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PageIntro } from "@/components/ui";
import { isDemoMode } from "@/lib/config";

export const metadata: Metadata = { title: "Check a certificate", description: "Confirm a Volunteer Connect participation certificate using its 12-character code.", alternates: { canonical: "/verify" } };

async function go(fd: FormData) {
  "use server";
  const code = String(fd.get("code") ?? "").replace(/[^0-9a-z]/gi, "").toUpperCase().slice(0, 12);
  redirect(`/verify/${code || "invalid"}`);
}

export default function VerifyIndex() {
  return (
    <>
      <PageIntro eyebrow="Certificate check" title="Check a participation certificate">
        Enter the 12-character code printed on the certificate. You will see the details exactly as the host organisation confirmed them.
      </PageIntro>
      <div className="container-page py-12">
        <form action={go} className="card flex max-w-xl flex-col gap-3 p-6 sm:flex-row">
          <label className="flex-1"><span className="sr-only">Certificate code</span><input name="code" required maxLength={20} className="input font-mono uppercase tracking-widest" placeholder="e.g. 3F9A12C0B7DE" autoComplete="off" /></label>
          <button className="btn-primary rounded-xl">Check</button>
        </form>
        {isDemoMode() && <p className="mt-4 text-sm text-muted">Demonstration build: try the sample code <span className="font-mono">DEMO0000CAFE</span>.</p>}
      </div>
    </>
  );
}
