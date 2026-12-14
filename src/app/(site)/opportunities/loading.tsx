import { OpportunityGridSkeleton } from "@/components/OpportunityCard";

export default function Loading() {
  return (
    <div className="container-page py-16">
      <div className="skeleton mb-8 h-10 w-72" />
      <OpportunityGridSkeleton />
    </div>
  );
}
