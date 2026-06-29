"use client"

import { ColumnDef } from "@tanstack/react-table"
import { AdminUser } from "@/types/Admin"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { ActionsCell } from "@/components/table/cells/ActionsCell" // Reusing generic ActionsCell if possible or create specific one

export const columns: ColumnDef<AdminUser>[] = [
    {
        accessorKey: "name",
        header: "Name",
    },
    {
        accessorKey: "email",
        header: "Email",
    },
    {
        accessorKey: "roles",
        header: "Roles",
        cell: ({ row }) => (
            <div className="flex flex-wrap gap-1">
                {row.original.roles.map((role) => (
                    <Badge key={role} variant="outline">
                        {role.replace("_", " ")}
                    </Badge>
                ))}
            </div>
        ),
    },
    {
        accessorKey: "isActive",
        header: "Status",
        cell: ({ row }) => (
            <Badge variant={row.original.isActive ? "default" : "secondary"}>
                {row.original.isActive ? "Active" : "Inactive"}
            </Badge>
        ),
    },
    {
        accessorKey: "createdAt",
        header: "Created At",
        cell: ({ row }) => format(new Date(row.getValue("createdAt")), "yyyy-MM-dd"),
    },
    {
        id: "actions",
        cell: ({ row }) => <ActionsCell userId={row.original._id} resource="admins" />, // This currently links to /users/:id usually.. check ActionsCell
    },
]
