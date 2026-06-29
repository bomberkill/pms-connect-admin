import { useShow, useResource } from "@refinedev/core";
import { AdminUser, AdminRoleGQL } from "@/types/Admin";
import { format } from "date-fns";
import React from "react";
import { Loader2, Mail, Calendar, Shield, Lock, CheckCircle2, XCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const AdminShowPage: React.FC = () => {
    // "admins" resource, id from URL automatically handled by useShow
    const { query: { data, isLoading } } = useShow<AdminUser>();
    const record = data?.data;

    if (isLoading) return <div className="flex h-[50vh] w-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    if (!record) return <div className="p-8 text-center text-muted-foreground">Admin not found</div>;

    const initials = record.name.slice(0, 2).toUpperCase();

    return (
        <div className="space-y-section pb-page-y">
            {/* Profile Header */}
            <div className="relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
                <div className="h-32 w-full bg-gradient-to-r from-slate-800 to-slate-600 md:h-48" />

                <div className="px-6 pb-8 pt-16 md:px-10 md:pt-24">
                    <div className="relative flex flex-col items-start gap-4 md:flex-row md:items-end md:gap-6">
                        <Avatar className="absolute -top-20 h-24 w-24 border-4 border-card bg-muted shadow-lg md:-top-24 md:h-32 md:w-32">
                            {/* Admin might not have profile pic, use fallback */}
                            <AvatarFallback className="text-2xl md:text-3xl font-bold bg-primary/10 text-primary">{initials}</AvatarFallback>
                        </Avatar>

                        <div className="pt-8 md:pt-0 md:pl-36 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                            <div className="space-y-1">
                                <h1 className="text-2xl font-bold flex items-center gap-3">
                                    {record.name}
                                    {record.isActive ? (
                                        <Badge variant="default" className="bg-green-600 hover:bg-green-700">Active</Badge>
                                    ) : (
                                        <Badge variant="destructive">Inactive</Badge>
                                    )}
                                </h1>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Mail className="h-4 w-4" />
                                        {record.email}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        Created {format(new Date(record.createdAt), "MMMM yyyy")}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="bg-background border h-auto p-1 shadow-sm w-full justify-start overflow-x-auto">
                    <TabsTrigger value="overview" className="px-4 py-2">Overview</TabsTrigger>
                    <TabsTrigger value="permissions" className="px-4 py-2">Permissions & Roles</TabsTrigger>
                    <TabsTrigger value="security" className="px-4 py-2">Security</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                        <Card className="shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg">Account Details</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4 text-sm">
                                <div className="flex justify-between border-b pb-2">
                                    <span className="text-muted-foreground">Full Name</span>
                                    <span className="font-medium">{record.name}</span>
                                </div>
                                <div className="flex justify-between border-b pb-2">
                                    <span className="text-muted-foreground">Email</span>
                                    <span className="font-medium">{record.email}</span>
                                </div>
                                <div className="flex justify-between border-b pb-2">
                                    <span className="text-muted-foreground">Last Login</span>
                                    <span className="font-medium">
                                        {record.lastLoginAt ? format(new Date(record.lastLoginAt), "PPpp") : "Never"}
                                    </span>
                                </div>
                                <div className="flex justify-between pb-2">
                                    <span className="text-muted-foreground">Account Status</span>
                                    <span className="font-medium flex items-center gap-2">
                                        {record.isLockedOut ? (
                                            <span className="text-destructive flex items-center gap-1"><Lock className="h-3 w-3" /> Locked</span>
                                        ) : (
                                            <span className="text-green-600 flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Unlocked</span>
                                        )}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg">System Access</CardTitle>
                                <CardDescription>Overview of assigned roles.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {record.roles.map((role) => (
                                        <Badge key={role} variant="secondary" className="px-3 py-1">
                                            {role.replace(/_/g, " ")}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="permissions" className="space-y-6">
                    <Card className="shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Shield className="h-5 w-5 text-primary" />
                                Roles & Permissions
                            </CardTitle>
                            <CardDescription>Granular view of what this admin can do.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h4 className="text-sm font-semibold mb-3">Assigned Roles</h4>
                                <div className="flex flex-wrap gap-2">
                                    {record.roles.map((role) => (
                                        <Badge key={role} className="text-sm md:text-base px-3 py-1">
                                            {role}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            <Separator />

                            <div>
                                <h4 className="text-sm font-semibold mb-3">Permissions</h4>
                                {record.permissions && record.permissions.length > 0 ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                        {record.permissions.map((perm) => (
                                            <div key={perm} className="flex items-center gap-2 p-2 rounded-md bg-muted/40 border">
                                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                                <span className="text-sm font-medium">{perm.replace(/_/g, " ")}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-muted-foreground italic">No specific permissions assigned (Inherited from roles).</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="security" className="space-y-6">
                    <Card className="shadow-sm">
                        <CardHeader>
                            <CardTitle>Security Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                    <div>
                                        <p className="font-medium">Account Lockout</p>
                                        <p className="text-sm text-muted-foreground">Is this account currently locked due to failed logic attempts?</p>
                                    </div>
                                    <Badge variant={record.isLockedOut ? "destructive" : "outline"}>
                                        {record.isLockedOut ? "LOCKED" : "Normal"}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                    <div>
                                        <p className="font-medium">Failed Login Attempts</p>
                                        <p className="text-sm text-muted-foreground">Recent failed attempts count.</p>
                                    </div>
                                    <span className="font-mono text-lg font-bold">{record.failedLoginAttempts || 0}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
};
