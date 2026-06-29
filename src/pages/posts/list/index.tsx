"use client";

import React, { useMemo } from "react";
import { useNavigation } from "@refinedev/core";
import { useTable } from "@refinedev/react-table";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Eye } from "lucide-react";

import { Post, PostStatus } from "@/types/Post";
import { SmartTable } from "@/components/ui/smart-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function renderAuthorName(author: Post["author"]) {
    if (!author) return "Unknown";
    if (author.userType === "INDIVIDUAL") {
        return `${author.firstName ?? ""} ${author.lastName ?? ""}`.trim();
    }
    return author.entityName || "Unknown";
}

export const PostListPage: React.FC = () => {
    const { show } = useNavigation();

    const columns = useMemo<ColumnDef<Post>[]>(() => [
        {
            accessorKey: "content",
            header: "Content",
            cell: ({ row }) => (
                <div className="max-w-md truncate" title={row.original.content}>
                    {row.original.content}
                </div>
            ),
        },
        {
            accessorKey: "author",
            header: "Author",
            cell: ({ row }) => renderAuthorName(row.original.author),
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.original.status;
                return (
                    <Badge variant={status === PostStatus.PUBLISHED ? "default" : "secondary"}>
                        {status}
                    </Badge>
                );
            },
        },
        {
            accessorKey: "commentsCount",
            header: "Comments",
        },
        {
            accessorKey: "likesCount",
            header: "Likes",
        },
        {
            accessorKey: "createdAt",
            header: "Created At",
            cell: ({ row }) => format(new Date(row.original.createdAt), "PP p"),
        },
        {
            id: "actions",
            header: "",
            cell: ({ row }) => (
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => show("admin_posts", row.original.id)}
                >
                    <Eye className="mr-2 h-4 w-4" />
                    View
                </Button>
            ),
        },
    ], [show]);

    const table = useTable<Post>({
        refineCoreProps: {
            resource: "admin_posts",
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
                <h2 className="text-3xl font-bold tracking-tight">Posts</h2>
                <p className="text-muted-foreground">
                    Review all posts published on the platform.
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
