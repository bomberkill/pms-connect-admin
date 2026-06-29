import React from 'react';
import { useList, useNavigation } from '@refinedev/core';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, UserCheck, Activity, CreditCard, UserPlus, ShieldCheck, ArrowRight, Plus, Calendar, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User } from '@/types/User';
import { formatDistanceToNow, format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Overview } from "@/components/dashboard/overview";
import { StatCard } from "@/components/dashboard/stat-card";

export const DashboardPage: React.FC = () => {
  const { create } = useNavigation();

  // Fetch recent users for activity feed
  const { data: userData } = useList<User>({
    resource: "users",
    pagination: {
      pageSize: 5,
      current: 1,
    },
    sorters: [
      {
        field: "createdAt",
        order: "desc",
      },
    ],
    meta: {
      fields: [
        "id",
        "email",
        "userType",
        "accountStatus",
        "createdAt",
        "profilePicUrl",
        "... on IndividualUserObject { firstName lastName }",
        "... on LegalEntityUserObject { entityName }",
      ]
    }
  });

  const recentUsers = userData?.data || [];
  const totalUsers = userData?.total || 0;
  const currentDate = format(new Date(), "EEEE, MMMM do, yyyy");

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8 pt-6 max-w-7xl mx-auto w-full">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h2>
          <p className="text-slate-500 font-medium flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {currentDate}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => create("users")} className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg transition-all">
            <Plus className="mr-2 h-4 w-4" />
            New User
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={totalUsers}
          icon={Users}
          trend="+20.1%"
          trendType="up"
          color="bg-indigo-500"
        />
        <StatCard
          title="Active Now"
          value="+573"
          icon={Activity}
          trend="+201 since last hour"
          trendType="up"
          color="bg-emerald-500"
        />
        <StatCard
          title="Verified Users"
          value="+12,234"
          icon={UserCheck}
          trend="+19%"
          trendType="up"
          color="bg-blue-500"
        />
        <StatCard
          title="Total Revenue"
          value="$45,231.89"
          icon={CreditCard}
          trend="+20.1%"
          trendType="up"
          color="bg-violet-500"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7 h-full">
        {/* Chart Section */}
        <Card className="col-span-4 border-0 shadow-sm hover:shadow-md transition-shadow duration-200 py-6">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              <span className="text-emerald-600 font-medium">+12.5%</span> increase in registrations
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2 pt-4">
            <Overview />
          </CardContent>
        </Card>

        {/* Right Column: Quick Actions + Recent Users */}
        <div className="col-span-3 space-y-6 flex flex-col h-full">

          {/* Quick Actions (Simplified or merged into header, keeping here as secondary actions) */}
          <Card className="border-0 shadow-sm py-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex gap-3">
              <Button
                onClick={() => create("users")}
                variant="outline"
                className="flex-1 border-0 ring-1 ring-slate-200 bg-slate-50 text-slate-700 hover:bg-white hover:ring-indigo-200 hover:text-indigo-700 shadow-sm"
              >
                <UserPlus className="mr-2 h-4 w-4" />
                Add User
              </Button>
              <Button
                onClick={() => create("admins")}
                variant="outline"
                className="flex-1 border-0 ring-1 ring-slate-200 bg-slate-50 text-slate-700 hover:bg-white hover:ring-indigo-200 hover:text-indigo-700 shadow-sm"
              >
                <ShieldCheck className="mr-2 h-4 w-4" />
                Add Admin
              </Button>
            </CardContent>
          </Card>

          {/* Recent Sales / Activity */}
          <Card className="flex-1 border-0 shadow-sm py-6">
            <CardHeader>
              <CardTitle>Recent Users</CardTitle>
              <CardDescription>
                New users registered recently.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {recentUsers.map(user => {
                  const isEntity = user.userType === 'LEGAL_ENTITY';
                  const displayName = isEntity ? (user as any).entityName : `${user.firstName} ${user.lastName}`;
                  const initials = isEntity ? (user as any).entityName?.substring(0, 2).toUpperCase() : `${user.firstName?.substring(0, 1)}${user.lastName?.substring(0, 1)}`;
                  // const statusColor = user.accountStatus === 'ACTIVE' ? 'bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 border-emerald-200' : 'bg-yellow-500/15 text-yellow-700 hover:bg-yellow-500/25 border-yellow-200';

                  return (
                    <div className="flex items-center p-3 -mx-2 hover:bg-slate-50 rounded-xl transition-all duration-200 cursor-default group" key={user.id}>
                      <Avatar className="h-10 w-10 border-0 shadow-sm ring-2 ring-white">
                        <AvatarImage src={user.profilePicUrl} alt="Avatar" />
                        <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-bold text-xs shadow-inner">{initials}</AvatarFallback>
                      </Avatar>
                      <div className="ml-4 space-y-1">
                        <p className="text-sm font-semibold leading-none flex items-center gap-2 text-slate-800">
                          {displayName}
                          {user.accountStatus === 'ACTIVE' && (
                            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 ring-2 ring-emerald-100" />
                          )}
                        </p>
                        <div className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="font-medium text-slate-500 truncate max-w-[120px]">{user.email}</span>
                        </div>
                      </div>
                      <div className="ml-auto font-medium text-[10px] text-slate-400 whitespace-nowrap group-hover:text-indigo-600 transition-colors uppercase tracking-wide">
                        {formatDistanceToNow(new Date(user.createdAt))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};