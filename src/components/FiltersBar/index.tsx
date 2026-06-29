
import { Dispatch, SetStateAction } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserTypeGQL, AccountStatusGQL } from "@/types/User";

export type FiltersState = {
  sortBy: "createdAt_desc" | "createdAt_asc";
  status: "ALL" | AccountStatusGQL;
};

export function FiltersBar({
  value,
  onChange,
}: {
  value: FiltersState;
  onChange: Dispatch<SetStateAction<FiltersState>>;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <Select
        value={value.sortBy}
        onValueChange={(v: FiltersState["sortBy"]) =>
          onChange((s) => ({ ...s, sortBy: v }))
        }
      >
        <SelectTrigger className="w-full sm:w-56">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="createdAt_desc">Registration Date (new → old)</SelectItem>
          <SelectItem value="createdAt_asc">Registration Date (old → new)</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={value.status}
        onValueChange={(v: FiltersState["status"]) =>
          onChange((s) => ({ ...s, status: v }))
        }
      >
        <SelectTrigger className="w-full sm:w-56">
          <SelectValue placeholder="Activity Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ALL">All statuses</SelectItem>
          <SelectItem value={AccountStatusGQL.ACTIVE}>Active</SelectItem>
          <SelectItem value={AccountStatusGQL.PENDING_VERIFICATION}>Pending verification</SelectItem>
          <SelectItem value={AccountStatusGQL.SUSPENDED}>Suspended</SelectItem>
          <SelectItem value={AccountStatusGQL.DEACTIVATED}>Deactivated</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
