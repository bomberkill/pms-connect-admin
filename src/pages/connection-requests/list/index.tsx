"use client";

import React, { useMemo } from "react";
import { useTable } from "@refinedev/react-table";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";

import { ConnectionRequest } from "@/types/ConnectionRequest";
import { SmartTable } from "@/components/ui/smart-table";
import { Badge } from "@/components/ui/badge";

function renderUserName(user: ConnectionRequest["requester"] | ConnectionRequest["recipient"]) {
    if (!user) return "Unknown";
    if (user.userType === "INDIVIDUAL") {
        return `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
    }
    return user.entityName || "Unknown";
}

export const ConnectionRequestListPage: React.FC = () => {
    const columns = useMemo<ColumnDef<ConnectionRequest>[]>(() => [
        {
            accessorKey: "requester",
            header: "Requester",
            cell: ({ row }) => renderUserName(row.original.requester),
        },
        {
            accessorKey: "recipient",
            header: "Recipient",
            cell: ({ row }) => renderUserName(row.original.recipient),
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => <Badge variant="outline">{row.original.status}</Badge>,
        },
        {
            accessorKey: "createdAt",
            header: "Created At",
            cell: ({ row }) => format(new Date(row.original.createdAt), "PP p"),
        },
        {
            accessorKey: "updatedAt",
            header: "Updated At",
            cell: ({ row }) => format(new Date(row.original.updatedAt), "PP p"),
        },
    ], []);

    const table = useTable<ConnectionRequest>({
        refineCoreProps: {
            resource: "admin_connection_requests",
            syncWithLocation: true,
            pagination: {
                pageSize: 20,
            },
        },
        columns,
    });

    return (
        <div className="space-y-section pb-page-y">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Connection Requests</h2>
                <p className="text-muted-foreground">
                    Inspect connection requests and their lifecycle across the platform.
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
