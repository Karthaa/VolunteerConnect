import Link from "next/link";
import { isDemoMode } from "@/lib/config";

export function DemoBanner() {
  if (!isDemoMode()) return null;
  return (
    <div className="border-b border-marigold-400/40 bg-marigold-50 text-marigold-800">
      <p className="container-page py-2 text-center text-[13px]">
        <strong className="font-semibold">Demonstration build.</strong> Organisations and opportunities shown here are fictional sample data. Sign-up and saving are switched off.{" "}
        <Link href="/demo" className="font-semibold underline underline-offset-2">Explore the dashboards</Link>
      </p>
    </div>
  );
}
