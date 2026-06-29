
import { Badge } from "@/components/ui/badge";
import { AccountStatusGQL, SpecialityGQL } from "@/types/User";;

export const accountStatusMap: Record<AccountStatusGQL, { label: string; variant?: "default" | "secondary" | "destructive" | "outline" }> = {
  [AccountStatusGQL.ACTIVE]: { label: "Active" },
  [AccountStatusGQL.PENDING_VERIFICATION]: { label: "Pending", variant: "secondary" },
  [AccountStatusGQL.SUSPENDED]: { label: "Suspended", variant: "destructive" },
  [AccountStatusGQL.DEACTIVATED]: { label: "Deactivated", variant: "outline" },
};
export default function StatusBadge({ status }: { status: AccountStatusGQL }) {

  const cfg = accountStatusMap[status];
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>;
}
