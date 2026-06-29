import React from "react";
import { User } from "@/types/User";
import { useList } from "@refinedev/core";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

interface Props {
    userId: string;
    type: "connections" | "followers" | "following";
}

export const NetworkList: React.FC<Props> = ({ userId, type }) => {
    const resourceName = `admin_user_${type}`;

    const { data, isLoading } = useList<User>({
        resource: resourceName,
        filters: [
            { field: "userId", operator: "eq", value: userId }
        ],
        pagination: { pageSize: 100 } // Simple list for now
    });

    const users = data?.data || [];

    if (isLoading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;

    if (users.length === 0) {
        return <div className="p-8 text-center text-muted-foreground">No {type} found.</div>;
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => {
                let fullName = "Unknown";
                if (user.userType === "INDIVIDUAL" && "firstName" in user) {
                    fullName = `${user.firstName} ${user.lastName}`;
                } else if (user.userType === "LEGAL_ENTITY" && "entityName" in user) {
                    fullName = user.entityName;
                }

                const initials = fullName.slice(0, 2).toUpperCase();

                return (
                    <Card key={user.id} className="shadow-sm">
                        <CardContent className="p-6 flex items-center gap-4">
                            <Avatar>
                                <AvatarImage src={user.profilePicUrl} />
                                <AvatarFallback>{initials}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-medium text-sm">{fullName}</p>
                                <p className="text-xs text-muted-foreground capitalize">{user.userType?.toLowerCase().replace('_', ' ')}</p>
                            </div>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
    );
};
