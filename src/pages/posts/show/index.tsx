"use client";

import React from "react";
import { useDelete, useList, useNavigation, useShow } from "@refinedev/core";
import { format } from "date-fns";
import { Loader2, Trash2 } from "lucide-react";

import { Post } from "@/types/Post";
import { Comment } from "@/types/Comment";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function renderAuthorName(author: Post["author"]) {
    if (!author) return "Unknown";
    if (author.userType === "INDIVIDUAL") {
        return `${author.firstName ?? ""} ${author.lastName ?? ""}`.trim();
    }
    return author.entityName || "Unknown";
}

function renderCommentAuthorName(author: Comment["author"]) {
    if (!author) return "Unknown";
    if (author.userType === "INDIVIDUAL") {
        return `${author.firstName ?? ""} ${author.lastName ?? ""}`.trim();
    }
    return author.entityName || "Unknown";
}

export const PostShowPage: React.FC = () => {
    const { list } = useNavigation();
    const { query: { data, isLoading } } = useShow<Post>({
        resource: "admin_posts",
    });
    const { mutate: deletePost, isLoading: deletingPost } = useDelete();
    const record = data?.data;

    const { data: commentsData, isLoading: loadingComments, refetch } = useList<Comment>({
        resource: "post_comments",
        filters: record ? [{ field: "postId", operator: "eq", value: record.id }] : [],
        pagination: {
            pageSize: 100,
        },
        queryOptions: {
            enabled: !!record,
        },
    });

    const { mutate: deleteComment, isLoading: deletingComment } = useDelete();
    const comments = commentsData?.data || [];

    if (isLoading) {
        return <div className="flex h-[50vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }

    if (!record) {
        return <div className="p-8 text-muted-foreground">Post not found.</div>;
    }

    return (
        <div className="space-y-6 pb-page-y">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Post Details</h2>
                    <p className="text-muted-foreground">
                        Review post content and moderate its comments.
                    </p>
                </div>
                <Button
                    variant="destructive"
                    disabled={deletingPost}
                    onClick={() => {
                        deletePost({
                            resource: "admin_posts",
                            id: record.id,
                        }, {
                            onSuccess: () => list("admin_posts"),
                        });
                    }}
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Post
                </Button>
            </div>

            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>{renderAuthorName(record.author)}</CardTitle>
                    <CardDescription>{format(new Date(record.createdAt), "PP p")}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Badge variant={record.status === "PUBLISHED" ? "default" : "secondary"}>
                        {record.status}
                    </Badge>
                    <p className="whitespace-pre-wrap">{record.content}</p>
                    <div className="flex gap-6 text-sm text-muted-foreground">
                        <span>{record.likesCount} likes</span>
                        <span>{record.commentsCount} comments</span>
                    </div>
                </CardContent>
            </Card>

            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Comments</CardTitle>
                    <CardDescription>Moderate comments under this post.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {loadingComments ? (
                        <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin" /></div>
                    ) : comments.length === 0 ? (
                        <div className="text-sm text-muted-foreground">No comments found for this post.</div>
                    ) : (
                        comments.map((comment) => (
                            <div key={comment.id} className="rounded-lg border p-4 space-y-3">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="font-medium">{renderCommentAuthorName(comment.author)}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {format(new Date(comment.createdAt), "PP p")}
                                        </p>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        disabled={deletingComment}
                                        onClick={() => {
                                            deleteComment({
                                                resource: "post_comments",
                                                id: comment.id,
                                            }, {
                                                onSuccess: () => refetch(),
                                            });
                                        }}
                                    >
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Delete
                                    </Button>
                                </div>
                                <p className="text-sm whitespace-pre-wrap">{comment.content}</p>
                            </div>
                        ))
                    )}
                </CardContent>
            </Card>
        </div>
    );
};
