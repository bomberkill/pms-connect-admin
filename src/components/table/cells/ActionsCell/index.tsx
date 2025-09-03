
import { Button } from "@/components/ui/button";
import { useNavigation } from "@refinedev/core";
// import Link from "next/link";

export function ActionsCell({ userId }: { userId: string }) {
    const { show } = useNavigation()
  return (
    <div className="flex items-center justify-end gap-2">
      {/* <Link href={`/admin/users/${userId}`}>
      </Link> */}
        <Button variant="link" onClick={() => show("users", userId)} className="px-0 cursor-pointer">View Profile</Button>
      {/* Add more actions (Suspend, Activate…) via dropdown if needed */}
    </div>
  );
}
