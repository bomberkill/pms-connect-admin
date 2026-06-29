"use client";

import React, { useMemo } from "react";
import { useTable } from "@refinedev/react-table";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";

import { NotificationItem } from "@/types/Notification";
import { SmartTable } from "@/components/ui/smart-table";
import { Badge } from "@/components/ui/badge";

function renderUserName(user: NotificationItem["sender"] | NotificationItem["recipient"]) {
    if (!user) return "Unknown";
    if (user.userType === "INDIVIDUAL") {
        return `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
    }
    return user.entityName || "Unknown";
}

export const NotificationListPage: React.FC = () => {
    const columns = useMemo<ColumnDef<NotificationItem>[]>(() => [
        {
            accessorKey: "type",
            header: "Type",
            cell: ({ row }) => <Badge variant="outline">{row.original.type}</Badge>,
        },
        {
            accessorKey: "sender",
            header: "Sender",
            cell: ({ row }) => renderUserName(row.original.sender),
        },
        {
            accessorKey: "recipient",
            header: "Recipient",
            cell: ({ row }) => renderUserName(row.original.recipient),
        },
        {
            accessorKey: "message",
            header: "Message",
            cell: ({ row }) => (
                <div className="max-w-lg truncate" title={row.original.message}>
                    {row.original.message}
                </div>
            ),
        },
        {
            accessorKey: "read",
            header: "Read",
            cell: ({ row }) => (
                <Badge variant={row.original.read ? "secondary" : "default"}>
                    {row.original.read ? "READ" : "UNREAD"}
                </Badge>
            ),
        },
        {
            accessorKey: "createdAt",
            header: "Created At",
            cell: ({ row }) => format(new Date(row.original.createdAt), "PP p"),
        },
    ], []);

    const table = useTable<NotificationItem>({
        refineCoreProps: {
            resource: "admin_notifications",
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
                <h2 className="text-3xl font-bold tracking-tight">Notifications</h2>
                <p className="text-muted-foreground">
                    Inspect in-app notifications generated across the platform.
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
