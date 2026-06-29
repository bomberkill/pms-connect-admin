import React, { useMemo } from "react";
import { useTable } from "@refinedev/react-table";
import { SmartTable } from "@/components/ui/smart-table";
import { Post, PostStatus } from "@/types/Post";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

interface Props {
    userId: string;
}

export const PostsTable: React.FC<Props> = ({ userId }) => {
    const columns = useMemo<ColumnDef<Post>[]>(() => [
        {
            accessorKey: "content",
            header: "Content",
            cell: ({ row }) => (
                <div className="max-w-md truncate" title={row.getValue("content")}>
                    {row.getValue("content")}
                </div>
            ),
        },
        {
            accessorKey: "media",
            header: "Media",
            cell: ({ row }) => {
                const media = row.original.media;
                if (!media || media.length === 0) return <span className="text-muted-foreground text-xs">No Media</span>;
                return <Badge variant="outline">{media.length} items</Badge>
            }
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.getValue("status") as PostStatus;
                return (
                    <Badge variant={status === PostStatus.PUBLISHED ? "default" : "secondary"}>
                        {status}
                    </Badge>
                );
            },
        },
        {
            accessorKey: "likesCount",
            header: "Likes",
        },
        {
            accessorKey: "commentsCount",
            header: "Comments",
        },
        {
            accessorKey: "createdAt",
            header: "Created At",
            cell: ({ row }) => format(new Date(row.getValue("createdAt")), "PP p"),
        },
    ], []);

    const table = useTable<Post>({
        refineCoreProps: {
            resource: "user_posts",
            filters: {
                permanent: [
                    {
                        field: "authorId",
                        operator: "eq",
                        value: userId,
                    },
                ],
            },
            pagination: {
                pageSize: 10,
            },
            syncWithLocation: false,
        },
        columns,
    });

    return (
        <div className="rounded-xl border shadow-sm bg-card overflow-hidden">
            <SmartTable table={table} columns={columns} />
        </div>
    );
};
