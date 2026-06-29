
// import Image from "next/image";
import { User, UserTypeGQL, IndividualUser, LegalEntityUser } from "@/types/User";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function NameEmailCell({ user }: { user: User }) {
  const fullName: string =
    user.userType === UserTypeGQL.INDIVIDUAL
      ? `${user.firstName} ${user.lastName}`
      : (user as any).entityName;

  const initials = fullName
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex items-center gap-3">
      {/* <Avatar className="h-9 w-9">
        {user.profilePicUrl ? (
          <AvatarImage src={user.profilePicUrl} alt={fullName} />
        ) : (
          <AvatarFallback>{initials || "U"}</AvatarFallback>
        )}
      </Avatar> */}
      <div className="flex min-w-0 flex-col">
        <span className="truncate font-medium">{fullName}</span>
        {user.userType === UserTypeGQL.INDIVIDUAL ? (
          <span className="truncate text-xs text-muted-foreground">
            {(user as any).professionalTitle || ""}
          </span>
        ) : (
          <span className="truncate text-xs text-muted-foreground">
            {(user as any).entityType}
          </span>
        )}
      </div>
    </div>
  );
}
