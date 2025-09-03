
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { UsersTable } from "../table/UsersTable";
import { FiltersBar, FiltersState } from "../FiltersBar";
import { AccountStatusGQL, User, UserTypeGQL } from "@/pages/users/types";
import { Plus } from "lucide-react";

type Props = {
  initialUsers: User[];
};

export default function UsersPageClient({ initialUsers }: Props) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<FiltersState>({
    sortBy: "createdAt_desc",
    status: "ALL",
  });

  // Example: client-side filter/sort for now.
  // Replace with server-side params (query, filters) in your real fetcher.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let rows = initialUsers;

    if (q) {
      rows = rows.filter((u) => {
        const name =
          u.userType === UserTypeGQL.INDIVIDUAL
            ? `${u.firstName} ${u.lastName}`
            : (u as any).entityName;
        return (
          name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
        );
      });
    }

    if (filters.status !== "ALL") {
      rows = rows.filter((u) => u.accountStatus === filters.status);
    }

    const compareDate = (a: User, b: User) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();

    switch (filters.sortBy) {
      case "createdAt_asc":
        rows = [...rows].sort(compareDate);
        break;
      case "createdAt_desc":
      default:
        rows = [...rows].sort((a, b) => compareDate(b, a));
        break;
    }

    return rows;
  }, [initialUsers, query, filters]);

  return (
    <div>
      <header className="mb-6">
        {/* <h1 className="text-2xl font-semibold tracking-tight">Users</h1> */}
        <p className="text-sm text-muted-foreground">
          Manage all users in the network
        </p>
      </header>

      <div className="flex flex-col gap-4 rounded-lg border bg-card p-4">
        {/* Search + actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Input
              placeholder="Search users"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full"
            />
          </div>
          {/* <div className="flex items-center gap-2">
            <Button variant="outline">Export</Button>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New User
            </Button>
          </div> */}
        </div>

        <Separator />

        {/* Filters */}
        <FiltersBar value={filters} onChange={setFilters} />

        {/* Data table */}
        <UsersTable rows={filtered} />
      </div>
    </div>
  );
}
