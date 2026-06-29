
import { Button } from "@/components/ui/button";
import { useNavigation } from "@refinedev/core";
// import Link from "next/link";

export function ActionsCell({ userId, resource = "users" }: { userId: string, resource?: string }) {
  const { show } = useNavigation()
  return (
    <div className="flex items-center justify-end gap-2">
      <Button variant="link" onClick={() => show(resource, userId)} className="px-0 cursor-pointer">View Profile</Button>
    </div>
  );
}
