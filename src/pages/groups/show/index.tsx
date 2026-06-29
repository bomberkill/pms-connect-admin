"use client";

import React from "react";
import { useList, useNavigation, useShow } from "@refinedev/core";
import { client } from "@/data/apolloClient";
import { format } from "date-fns";
import { Edit, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";

import {
    Group,
    GroupJoinRequest,
    GroupMember,
    GroupMemberRole,
    GroupPrivacy,
} from "@/types/Group";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    buildAdminApproveGroupJoinRequestMutation,
    buildAdminDeleteGroupMutation,
    buildAdminRejectGroupJoinRequestMutation,
    buildAdminRemoveGroupMemberMutation,
    buildAdminUpdateGroupMutation,
    buildAdminUpdateGroupMemberRoleMutation,
} from "@/graphql/queries/groups";

function renderUserName(user: Group["creator"] | GroupMember["user"] | GroupJoinRequest["user"]) {
    if (!user) return "Unknown";
    if (user.userType === "INDIVIDUAL") {
        return `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
    }
    return user.entityName || "Unknown";
}

export const GroupShowPage: React.FC = () => {
    const { list } = useNavigation();
    const [busyKey, setBusyKey] = React.useState<string | null>(null);
    const [isEditOpen, setIsEditOpen] = React.useState(false);
    const [formState, setFormState] = React.useState({
        name: "",
        description: "",
        privacy: GroupPrivacy.PUBLIC,
    });
    const { query: { data, isLoading, refetch: refetchGroup } } = useShow<Group>({
        resource: "admin_groups",
    });
    const record = data?.data;

    const { data: membersData, isLoading: loadingMembers, refetch: refetchMembers } = useList<GroupMember>({
        resource: "group_members",
        filters: record ? [{ field: "groupId", operator: "eq", value: record._id }] : [],
        pagination: { pageSize: 100 },
        queryOptions: { enabled: !!record },
    });

    const { data: requestsData, isLoading: loadingRequests, refetch: refetchRequests } = useList<GroupJoinRequest>({
        resource: "admin_group_join_requests",
        filters: record ? [
            { field: "groupId", operator: "eq", value: record._id },
            { field: "status", operator: "eq", value: "PENDING" },
        ] : [],
        pagination: { pageSize: 100 },
        queryOptions: { enabled: !!record },
    });

    const runAction = async (key: string, action: () => Promise<void>) => {
        try {
            setBusyKey(key);
            await action();
        } catch (error) {
            const message = error instanceof Error ? error.message : "Action failed.";
            toast.error(message);
        } finally {
            setBusyKey(null);
        }
    };

    const refreshAll = async () => {
        await Promise.all([refetchGroup(), refetchMembers(), refetchRequests()]);
    };

    React.useEffect(() => {
        if (!record) return;
        setFormState({
            name: record.name,
            description: record.description || "",
            privacy: record.privacy,
        });
    }, [record]);

    const handleRoleChange = async (member: GroupMember, role: GroupMemberRole) => {
        if (!record || member.role === role) return;
        await runAction(`role-${member.user.id}`, async () => {
            await client.mutate({
                mutation: buildAdminUpdateGroupMemberRoleMutation(),
                variables: {
                    groupId: record._id,
                    updateGroupMemberRoleInput: {
                        userId: member.user.id,
                        role,
                    },
                },
            });
            toast.success("Member role updated.");
            await refreshAll();
        });
    };

    const handleRemoveMember = async (member: GroupMember) => {
        if (!record) return;
        const confirmed = window.confirm("Remove this member from the group?");
        if (!confirmed) return;

        await runAction(`remove-${member.user.id}`, async () => {
            await client.mutate({
                mutation: buildAdminRemoveGroupMemberMutation(),
                variables: {
                    groupId: record._id,
                    userId: member.user.id,
                },
            });
            toast.success("Member removed from group.");
            await refreshAll();
        });
    };

    const handleApproveRequest = async (request: GroupJoinRequest) => {
        await runAction(`approve-${request.id}`, async () => {
            await client.mutate({
                mutation: buildAdminApproveGroupJoinRequestMutation(),
                variables: {
                    input: { requestId: request.id },
                },
            });
            toast.success("Join request approved.");
            await refreshAll();
        });
    };

    const handleRejectRequest = async (request: GroupJoinRequest) => {
        await runAction(`reject-${request.id}`, async () => {
            await client.mutate({
                mutation: buildAdminRejectGroupJoinRequestMutation(),
                variables: {
                    input: { requestId: request.id },
                },
            });
            toast.success("Join request rejected.");
            await refreshAll();
        });
    };

    const handleUpdateGroup = async () => {
        if (!record) return;
        await runAction("update-group", async () => {
            await client.mutate({
                mutation: buildAdminUpdateGroupMutation(),
                variables: {
                    groupId: record._id,
                    updateGroupInput: {
                        name: formState.name.trim(),
                        description: formState.description.trim(),
                        privacy: formState.privacy,
                    },
                },
            });
            toast.success("Group updated.");
            setIsEditOpen(false);
            await refreshAll();
        });
    };

    const handleDeleteGroup = async () => {
        if (!record) return;
        const confirmed = window.confirm("Delete this group and all its memberships?");
        if (!confirmed) return;

        await runAction("delete-group", async () => {
            await client.mutate({
                mutation: buildAdminDeleteGroupMutation(),
                variables: {
                    groupId: record._id,
                },
            });
            toast.success("Group deleted.");
            list("admin_groups");
        });
    };

    if (isLoading) {
        return <div className="flex h-[50vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }

    if (!record) {
        return <div className="p-8 text-muted-foreground">Group not found.</div>;
    }

    const members = membersData?.data || [];
    const requests = requestsData?.data || [];

    return (
        <div className="space-y-6 pb-page-y">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">{record.name}</h2>
                    <p className="text-muted-foreground">Inspect group membership and moderate pending join requests.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        disabled={busyKey === "update-group"}
                        onClick={() => setIsEditOpen(true)}
                    >
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Group
                    </Button>
                    <Button
                        variant="destructive"
                        disabled={busyKey === "delete-group"}
                        onClick={handleDeleteGroup}
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Group
                    </Button>
                </div>
            </div>

            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Overview</CardTitle>
                    <CardDescription>{record.slug}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Badge variant="outline">{record.privacy}</Badge>
                    <p className="whitespace-pre-wrap text-sm">{record.description || "No description."}</p>
                    <div className="grid gap-4 md:grid-cols-3 text-sm">
                        <div>
                            <span className="text-muted-foreground">Creator</span>
                            <p className="font-medium">{renderUserName(record.creator)}</p>
                        </div>
                        <div>
                            <span className="text-muted-foreground">Created At</span>
                            <p className="font-medium">{format(new Date(record.createdAt), "PP p")}</p>
                        </div>
                        <div>
                            <span className="text-muted-foreground">Members</span>
                            <p className="font-medium">{members.length}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Members</CardTitle>
                        <CardDescription>Current group membership.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {loadingMembers ? (
                            <div className="flex justify-center py-6"><Loader2 className="h-6 w-6 animate-spin" /></div>
                        ) : members.length === 0 ? (
                            <div className="text-sm text-muted-foreground">No members found.</div>
                        ) : (
                            members.map((member) => (
                                <div key={`${member.user.id}-${member.joinedAt}`} className="rounded-lg border p-3">
                                    <div className="flex items-center justify-between gap-4">
                                        <div>
                                            <p className="font-medium">{renderUserName(member.user)}</p>
                                            <p className="text-xs text-muted-foreground">{format(new Date(member.joinedAt), "PP p")}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {member.user.id === record.creator.id ? (
                                                <Badge variant="outline">CREATOR</Badge>
                                            ) : (
                                                <>
                                                    <Select
                                                        value={member.role}
                                                        onValueChange={(value) => handleRoleChange(member, value as GroupMemberRole)}
                                                        disabled={busyKey === `role-${member.user.id}` || busyKey === `remove-${member.user.id}`}
                                                    >
                                                        <SelectTrigger className="w-[170px]">
                                                            <SelectValue placeholder="Role" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {Object.values(GroupMemberRole).map((role) => (
                                                                <SelectItem key={role} value={role}>
                                                                    {role}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        disabled={busyKey === `remove-${member.user.id}` || busyKey === `role-${member.user.id}`}
                                                        onClick={() => handleRemoveMember(member)}
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Remove
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Pending Requests</CardTitle>
                        <CardDescription>Requests waiting for moderation.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {loadingRequests ? (
                            <div className="flex justify-center py-6"><Loader2 className="h-6 w-6 animate-spin" /></div>
                        ) : requests.length === 0 ? (
                            <div className="text-sm text-muted-foreground">No pending requests.</div>
                        ) : (
                            requests.map((request) => (
                                <div key={request.id} className="rounded-lg border p-3">
                                    <div className="flex items-center justify-between gap-4">
                                        <div>
                                            <p className="font-medium">{renderUserName(request.user)}</p>
                                            <p className="text-xs text-muted-foreground">{format(new Date(request.createdAt), "PP p")}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge>{request.status}</Badge>
                                            <Button
                                                size="sm"
                                                disabled={busyKey === `approve-${request.id}` || busyKey === `reject-${request.id}`}
                                                onClick={() => handleApproveRequest(request)}
                                            >
                                                Approve
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                disabled={busyKey === `approve-${request.id}` || busyKey === `reject-${request.id}`}
                                                onClick={() => handleRejectRequest(request)}
                                            >
                                                Reject
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>
            </div>

            <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Group</DialogTitle>
                        <DialogDescription>Update the main group metadata from the admin panel.</DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="group-name">Name</Label>
                            <Input
                                id="group-name"
                                value={formState.name}
                                onChange={(event) =>
                                    setFormState((current) => ({
                                        ...current,
                                        name: event.target.value,
                                    }))
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="group-description">Description</Label>
                            <textarea
                                id="group-description"
                                value={formState.description}
                                onChange={(event) =>
                                    setFormState((current) => ({
                                        ...current,
                                        description: event.target.value,
                                    }))
                                }
                                className="min-h-[120px] w-full rounded-md border-0 bg-background px-3 py-2 text-sm shadow-sm ring-1 ring-slate-900/5 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Privacy</Label>
                            <Select
                                value={formState.privacy}
                                onValueChange={(value) =>
                                    setFormState((current) => ({
                                        ...current,
                                        privacy: value as GroupPrivacy,
                                    }))
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Privacy" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value={GroupPrivacy.PUBLIC}>PUBLIC</SelectItem>
                                    <SelectItem value={GroupPrivacy.PRIVATE}>PRIVATE</SelectItem>
                                    <SelectItem value={GroupPrivacy.SECRET}>SECRET</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsEditOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            disabled={busyKey === "update-group" || !formState.name.trim()}
                            onClick={handleUpdateGroup}
                        >
                            Save Changes
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};
