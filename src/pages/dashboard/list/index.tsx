import React from 'react';
// import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"; // Assuming Shadcn UI
import { useNavigation } from '@refinedev/core';
// You might want to import icons for your cards if you have them
// import { IconUsers, IconUserShield, IconChartBar, IconActivity } from '@tabler/icons-react'; // Example icons

export const DashboardPage: React.FC = () => { // Renamed to DashboardPage for consistency if used elsewhere
    const {list} = useNavigation()
  return (
    <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8 text-foreground">Main Dashboard</h1>
      <p className="mb-10 text-muted-foreground">
        Welcome! Here's an overview of your application and quick access to key areas.
      </p>

      {/* Navigation Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-foreground">Quick Navigation</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* <Link to="/users" className="transform transition-transform hover:scale-105">
          </Link> */}
            <Card onClick={() => list("users")} className="cursor-pointer hover:shadow-xl dark:hover:shadow-primary/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium">Manage Users</CardTitle>
                {/* <IconUsers className="h-6 w-6 text-muted-foreground" /> */}
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  View, add, and edit user accounts.
                </p>
              </CardContent>
            </Card>
          {/* <Link to="/admins" className="transform transition-transform hover:scale-105">
          </Link> */}
            <Card onClick={() => list("admins")} className="cursor-pointer hover:shadow-xl dark:hover:shadow-primary/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium">Manage Administrators</CardTitle>
                {/* <IconUserShield className="h-6 w-6 text-muted-foreground" /> */}
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Configure administrator roles and permissions.
                </p>
              </CardContent>
            </Card>
          {/* Add more navigation links as needed */}
        </div>
      </div>

      {/* Data Overview / Charts Section */}
      <div>
        <h2 className="text-2xl font-semibold mb-6 text-foreground">Data Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">User Sign-ups</CardTitle>
              {/* <IconChartBar className="h-6 w-6 text-muted-foreground" /> */}
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted rounded-md flex items-center justify-center">
                <p className="text-muted-foreground">[Chart Placeholder: User Sign-ups Last 30 Days]</p>
              </div>
            </CardContent>
          </Card>
          {/* Add more cards for other charts or data summaries */}
        </div>
      </div>
    </div>
  );
};