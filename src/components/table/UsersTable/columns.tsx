"use client"

import { ColumnDef } from "@tanstack/react-table"
import { User, UserTypeGQL, IndividualUser, LegalEntityUser } from "@/types/User";
import { Checkbox } from "@/components/ui/checkbox"
import { format } from "date-fns"
import StatusBadge from "../cells"
import { NameEmailCell } from "../cells/NameEmailCell"
import { ActionsCell } from "../cells/ActionsCell"

export const columns: ColumnDef<User>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        id: "name",
        accessorFn: (row) => {
            if (row.userType === UserTypeGQL.INDIVIDUAL) {
                const user = row as IndividualUser;
                return `${user.firstName} ${user.lastName}`;
            }
            if (row.userType === UserTypeGQL.LEGAL_ENTITY) {
                const user = row as LegalEntityUser;
                return user.entityName;
            }
            return "";
        },
        header: "Name",
        cell: ({ row }) => <NameEmailCell user={row.original} />,
    },
    {
        accessorKey: "email",
        header: "Email",
    },
    {
        accessorKey: "createdAt",
        header: "Registration Date",
        cell: ({ row }) => format(new Date(row.getValue("createdAt")), "yyyy-MM-dd"),
    },
    {
        accessorKey: "accountStatus",
        header: "Status",
        cell: ({ row }) => <StatusBadge status={row.getValue("accountStatus")} />,
    },
    {
        id: "actions",
        cell: ({ row }) => <ActionsCell userId={row.original.id} />,
    },
]
