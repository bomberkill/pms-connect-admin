import { HttpError, useList, useTranslation } from "@refinedev/core";
import { Suspense } from "react";
import { User } from "@/types/User";
import UsersPageClient from "@/components/UsersPageClient";

export const UserListPage: React.FC = () => {
  const { translate } = useTranslation();
  const { data, isError } = useList<User, HttpError>({
    resource: "users",
    pagination: {
      current: 1,
      pageSize: 10,
    },
  });
  const initialUsers = data?.data ?? [];

  if (isError) {
    return <div>{translate("users:list.error")}</div>;
  }

  return (
    <Suspense fallback={<div className="p-8">{translate("users:list.loading")}</div>}>
      <UsersPageClient initialUsers={initialUsers} />
    </Suspense>
  );
}