import { toggleSave } from "@/lib/actions/volunteer";
import { IconBookmark } from "./icons";

export function SaveButton({ opportunityId, saved, back }: { opportunityId: string; saved: boolean; back: string }) {
  return (
    <form action={toggleSave}>
      <input type="hidden" name="opportunity_id" value={opportunityId} />
      <input type="hidden" name="saved" value={saved ? "1" : "0"} />
      <input type="hidden" name="back" value={back} />
      <button className="btn-secondary w-full" aria-pressed={saved}>
        <IconBookmark className="h-4 w-4" filled={saved} /> {saved ? "Saved" : "Save for later"}
      </button>
    </form>
  );
}
