"use client";

import React, { useMemo } from "react";
import { useNavigation } from "@refinedev/core";
import { useTable } from "@refinedev/react-table";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Eye } from "lucide-react";

import { Group } from "@/types/Group";
import { SmartTable } from "@/components/ui/smart-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function renderUserName(user: Group["creator"]) {
    if (!user) return "Unknown";
    if (user.userType === "INDIVIDUAL") {
        return `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
    }
    return user.entityName || "Unknown";
}

export const GroupListPage: React.FC = () => {
    const { show } = useNavigation();

    const columns = useMemo<ColumnDef<Group>[]>(() => [
        {
            accessorKey: "name",
            header: "Name",
        },
        {
            accessorKey: "privacy",
            header: "Privacy",
            cell: ({ row }) => <Badge variant="outline">{row.original.privacy}</Badge>,
        },
        {
            accessorKey: "creator",
            header: "Creator",
            cell: ({ row }) => renderUserName(row.original.creator),
        },
        {
            id: "membersCount",
            header: "Members",
            cell: ({ row }) => row.original.members?.length ?? 0,
        },
        {
            accessorKey: "createdAt",
            header: "Created At",
            cell: ({ row }) => format(new Date(row.original.createdAt), "PP"),
        },
        {
            id: "actions",
            header: "",
            cell: ({ row }) => (
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => show("admin_groups", row.original._id)}
                >
                    <Eye className="mr-2 h-4 w-4" />
                    View
                </Button>
            ),
        },
    ], [show]);

    const table = useTable<Group>({
        refineCoreProps: {
            resource: "admin_groups",
            syncWithLocation: true,
            pagination: {
                pageSize: 10,
            },
        },
        columns,
    });

    return (
        <div className="space-y-section pb-page-y">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Groups</h2>
                <p className="text-muted-foreground">
                    Review platform groups and their membership state.
                </p>
            </div>

            <div className="rounded-xl border-0 shadow-md bg-card overflow-hidden py-6">
                <SmartTable
                    table={table}
                    columns={columns}
                    className="p-0 border-0 shadow-none rounded-none"
                    error={table.refineCore.tableQueryResult.error as { message: string } | null}
                />
            </div>
        </div>
    );
};
