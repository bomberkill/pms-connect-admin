import { useShow, useUpdate } from "@refinedev/core";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { User, AccountStatusGQL, ProfessionalAccreditation } from "../types";
import StatusBadge, { accountStatusMap } from "@/components/table/cells";
import React from "react";
import { Loader2 } from "lucide-react";
import { IconDotsVertical } from "@tabler/icons-react";
import { UpdateAccreditationDialog } from "@/components/UpdateAccreditationDialog";
import { useTranslation } from "@refinedev/core";

type SyntheticChangeEvent = {
  target: {
    name: string
    value: string
  }
}

export const UserShowPage: React.FC = () => {
  const { translate } = useTranslation();
  const { query: { data, isLoading } } = useShow<User>();
  const { mutate, isLoading: isUpdating, isError: updateError, error: updateErrorData } = useUpdate<User>();

  const record = data?.data;
  const [selectedStatus, setSelectedStatus] = React.useState<AccountStatusGQL | undefined>(record?.accountStatus);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [editingAccreditation, setEditingAccreditation] = React.useState<(ProfessionalAccreditation & { index: number }) | null>(null);

  React.useEffect(() => {
    if (record) {
      setSelectedStatus(record.accountStatus);
    }
  }, [record]);

  const handleStatusUpdate = () => {
    if (record && selectedStatus) {
      mutate(
        {
          resource: "users",
          id: record._id,
          values: { accountStatus: selectedStatus },
          meta: { operation: "updateAccountStatus" },
        },
        {
          onSuccess: () => {
            setIsDialogOpen(false);
          },
        }
      );
    }
  };

  const handleOpenEditModal = (accreditation: ProfessionalAccreditation, index: number) => {
    setEditingAccreditation({ ...accreditation, index });
  };

  const getFileNameFromUrl = (url: string | undefined) => {
    if (!url) return translate("users:show.accreditations.noDocument");
    try {
      // Decodes the URL to handle encoded characters in the filename
      const decodedUrl = decodeURIComponent(url);
      const path = new URL(decodedUrl).pathname;
      const parts = path.split('/');
      return parts.pop() || 'Document';
    } catch (e) {
      // Fallback for invalid URLs or if URL parsing fails
      const parts = url.split('/');
      const lastPart = parts.pop();
      // Try to remove query params
      return lastPart ? lastPart.split('?')[0] : translate("users:show.accreditations.document");
    }
  };

  if (isLoading) return <div className="p-6 flex justify-center items-center h-full"><Loader2 className="animate-spin" /></div>;
  if (!record) return <div>{translate("users:show.noUser")}</div>;
  if (updateError) {
    console.error("Update error:", updateErrorData);
    return <div>{translate("users:show.errorUpdate")}</div>
  };

  return (
    <>
      <div className="p-6 grid gap-6">
      <Card className="shadow-md">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              {record.userType === "INDIVIDUAL" ? (
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  {record.firstName} {record.lastName}
                  <StatusBadge status={record.accountStatus} />
                </h1>
              ) : (
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  {record.entityName}
                  <StatusBadge status={record.accountStatus} />
                </h1>
              )}
              <p className="text-gray-500 text-sm">{record.email}</p>
            </div>

            {/* Update status button with modal */}
            <Dialog modal={false} open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">{translate("users:show.updateStatus")}</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{translate("users:show.updateStatusTitle")}</DialogTitle>
                </DialogHeader>
                <Select onValueChange={(value) => setSelectedStatus(value as AccountStatusGQL)} value={selectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder={translate("users:show.selectStatus")} />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(AccountStatusGQL).map((status) => (
                      <SelectItem key={status} value={status}>
                        {accountStatusMap[status].label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex justify-end mt-4">
                  <Button onClick={handleStatusUpdate} disabled={selectedStatus === record.accountStatus || isUpdating}>
                    {isUpdating && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    {translate("common:buttons.save")}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Profile picture */}
          {record.profilePicUrl && (
            <div className="mt-6">
              <img
                src={record.profilePicUrl}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover"
              />
            </div>
          )}

          {/* User bio */}
          {record.bio && (
            <p className="mt-4 text-gray-700 max-w-xl">{record.bio}</p>
          )}

          {/* Professional details */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            {record.userType === "INDIVIDUAL" && (
              <>
                <div>
                  <p className="text-sm text-gray-500">{translate("users:show.details.speciality")}</p>
                  <p className="font-medium">{record.speciality}</p>
                </div>
                {record.professionalTitle && (
                  <div>
                    <p className="text-sm text-gray-500">{translate("users:show.details.professionalTitle")}</p>
                    <p className="font-medium">{record.professionalTitle}</p>
                  </div>
                )}
              </>
            )}

            {record.userType === "LEGAL_ENTITY" && (
              <div>
                <p className="text-sm text-gray-500">{translate("users:show.details.entityType")}</p>
                <p className="font-medium">{record.entityType}</p>
              </div>
            )}

            {record.websiteUrl && (
              <div>
                <p className="text-sm text-gray-500">{translate("users:show.details.website")}</p>
                <a
                  href={record.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  {record.websiteUrl}
                </a>
              </div>
            )}

            {record.location && (
              <div>
                <p className="text-sm text-gray-500">{translate("users:show.details.location")}</p>
                <p className="font-medium">
                  {[record.location.city, record.location.country]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>
            )}

            <div>
              <p className="text-sm text-gray-500">{translate("users:show.details.createdAt")}</p>
              <p className="font-medium">
                {format(new Date(record.createdAt), "PPP")}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">{translate("users:show.details.lastLogin")}</p>
              <p className="font-medium">
                {record.lastLoginAt
                  ? format(new Date(record.lastLoginAt), "PPP")
                  : translate("users:show.details.never")}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Professional Accreditations Section */}
      {record.professionalAccreditation && record.professionalAccreditation.length > 0 && (
       <Card className="shadow-md">
        <CardHeader>
         <CardTitle>{translate("users:show.accreditations.title")}</CardTitle>
        </CardHeader>
        <CardContent>
         <div className="space-y-4">
          {record.professionalAccreditation.map((accreditation, index) => (
           <div
            key={index}
            className="flex items-center justify-between p-3 border rounded-md hover:bg-gray-50"
           >
            <div>
             <p className="font-medium">{accreditation.accreditationType}</p>
             <a
              href={accreditation.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline"
             >
              {getFileNameFromUrl(accreditation.documentUrl)}
             </a>
            </div>
            <DropdownMenu>
             <DropdownMenuTrigger asChild>
              {/* <Button variant="ghost" className="h-8 w-8 p-0">
               <span className="sr-only">Open menu</span>
              </Button> */}
               <IconDotsVertical className="h-4 w-4 cursor-pointer" />
             </DropdownMenuTrigger>
             <DropdownMenuContent align="end">
              <DropdownMenuItem
               onClick={() =>
                accreditation.documentUrl &&
                window.open(accreditation.documentUrl, "_blank")
               }
               disabled={!accreditation.documentUrl}
              >
               {translate("users:show.accreditations.view")}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleOpenEditModal(accreditation, index)}>
                        {translate("users:show.accreditations.completeInfo")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      </div>
      
      {editingAccreditation && (
        <UpdateAccreditationDialog
          open={!!editingAccreditation}
          onOpenChange={(open) => !open && setEditingAccreditation(null)}
          user={record}
          accreditation={editingAccreditation}
          index={editingAccreditation.index}
        />
      )}
    </>
   );
  }