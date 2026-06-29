import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend: string;
    trendType: "up" | "down" | "neutral";
    description?: string;
    color?: string; // Tailwind color class for icon background, e.g., "bg-indigo-500"
}

export const StatCard: React.FC<StatCardProps> = ({
    title,
    value,
    icon: Icon,
    trend,
    trendType,
    color = "bg-primary",
}) => {
    return (
        <Card className="border-0 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden relative py-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    {title}
                </CardTitle>
                <div className={cn("p-2 rounded-full opacity-80", color.replace("text-", "bg-").replace("500", "100"), "text-" + color.split("-")[1] + "-600")}>
                    <Icon className={cn("h-4 w-4", color.replace("bg-", "text-"))} />
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <p className="text-xs flex items-center gap-1 mt-1">
                    <span
                        className={cn(
                            "font-medium",
                            trendType === "up" ? "text-emerald-600" : trendType === "down" ? "text-rose-600" : "text-muted-foreground"
                        )}
                    >
                        {trend}
                    </span>
                    <span className="text-muted-foreground">from last month</span>
                </p>
            </CardContent>
        </Card>
    );
};
