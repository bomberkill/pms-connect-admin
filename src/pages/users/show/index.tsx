import { useShow, useUpdate, useTranslation } from "@refinedev/core";
import { User, AccountStatusGQL, ProfessionalAccreditation } from "@/types/User";
import { format } from "date-fns";
import React from "react";
import {
  Loader2,
  MapPin,
  Calendar,
  Mail,
  Globe,
  Link as LinkIcon,
  Briefcase,
  Building,
  CheckCircle2,
  FileText,
  Shield,
  Activity,
  Users
} from "lucide-react";
import { UpdateAccreditationDialog } from "@/components/UpdateAccreditationDialog";
import StatusBadge, { accountStatusMap } from "@/components/table/cells";
import { PostsTable } from "@/components/user/PostsTable";
import { NetworkList } from "@/components/user/NetworkList";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { IconDotsVertical } from "@tabler/icons-react";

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
          id: record.id,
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
      const decodedUrl = decodeURIComponent(url);
      const path = new URL(decodedUrl).pathname;
      const parts = path.split('/');
      return parts.pop() || 'Document';
    } catch (e) {
      const parts = url?.split('/');
      const lastPart = parts?.pop();
      return lastPart ? lastPart.split('?')[0] : translate("users:show.accreditations.document");
    }
  };

  if (isLoading) return <div className="flex h-[50vh] w-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (!record) return <div className="p-8 text-center text-muted-foreground">{translate("users:show.noUser")}</div>;
  if (updateError) {
    console.error("Update error:", updateErrorData);
    return <div className="p-8 text-center text-destructive">{translate("users:show.errorUpdate")}</div>
  };

  const fullName = record.userType === "INDIVIDUAL" ? `${record.firstName} ${record.lastName}` : record.entityName;
  const initials = fullName.slice(0, 2).toUpperCase();

  return (
    <div className="space-y-6 pb-page-y px-6 md:px-8">
      {/* Profile Header */}
      <div className="relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
        {/* Cover Image Placeholder */}
        <div className="h-32 w-full bg-gradient-to-r from-blue-600/20 to-indigo-600/20 md:h-48">
          {record.coverPicUrl && <img src={record.coverPicUrl} alt="Cover" className="h-full w-full object-cover" />}
        </div>

        <div className="px-8 pb-8 pt-12 md:px-10 md:pt-24">
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-end md:gap-8">
            {/* Avatar (Overlapping) */}
            <Avatar className="absolute -top-16 h-24 w-24 border-4 border-card bg-muted shadow-lg md:-top-20 md:h-32 md:w-32">
              <AvatarImage src={record.profilePicUrl} alt={fullName} className="object-cover" />
              <AvatarFallback className="text-2xl md:text-3xl font-bold bg-primary/10 text-primary">{initials}</AvatarFallback>
            </Avatar>

            {/* Spacer for Avatar */}
            <div className="pt-10 md:pt-0 md:pl-36 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="space-y-1">
                <h1 className="text-2xl font-bold flex items-center gap-3">
                  {fullName}
                  <StatusBadge status={record.accountStatus} />
                </h1>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    {record.email}
                  </div>
                  {record.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {[record.location.city, record.location.country].filter(Boolean).join(", ")}
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Joined {format(new Date(record.createdAt), "MMMM yyyy")}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Dialog modal={false} open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="shadow-sm">
                      <Shield className="mr-2 h-4 w-4" />
                      Change Status
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{translate("users:show.updateStatusTitle")}</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-6 py-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Account Status</label>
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
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <Button onClick={handleStatusUpdate} disabled={selectedStatus === record.accountStatus || isUpdating}>
                        {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {translate("common:buttons.save")}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
                <Button>Edit Profile</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-background border h-auto p-1  shadow-sm w-full justify-start overflow-x-auto">
          <TabsTrigger value="overview" className="px-6 py-3">Overview</TabsTrigger>
          <TabsTrigger value="security" className="px-6 py-3" disabled>Security</TabsTrigger>
          <TabsTrigger value="activity" className="px-6 py-3">Activity</TabsTrigger>
          <TabsTrigger value="network" className="px-6 py-3">Network</TabsTrigger>
          {/* Placeholder for future tabs */}
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Left Column: Bio & Contact */}
            <div className="space-y-6 md:col-span-1">
              <Card className="shadow-sm">
                <CardHeader className="p-6">
                  <CardTitle className="text-lg">About</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 p-6 pt-0">
                  {record.bio ? (
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{record.bio}</p>
                  ) : (
                    <p className="text-sm text-muted-foreground italic">No bio available</p>
                  )}

                  <Separator />

                  <div className="space-y-4">
                    {record.websiteUrl && (
                      <div className="flex items-center gap-3 text-sm">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <a href={record.websiteUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline truncate">
                          {record.websiteUrl.replace(/^https?:\/\//, '')}
                        </a>
                      </div>
                    )}
                    {record.phoneNumber && (
                      <div className="flex items-center gap-3 text-sm">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{record.phoneNumber}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardHeader className="p-6">
                  <CardTitle className="text-lg">Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 p-6 pt-0 text-sm">
                  <div className="flex justify-between border-b pb-3">
                    <span className="text-muted-foreground">User Type</span>
                    <span className="font-medium">{record.userType === "INDIVIDUAL" ? "Individual" : "Legal Entity"}</span>
                  </div>
                  <div className="flex justify-between border-b pb-3">
                    <span className="text-muted-foreground">Language</span>
                    <span className="font-medium">{record.language || "English"}</span>
                  </div>
                  <div className="flex justify-between pb-3">
                    <span className="text-muted-foreground">Last Login</span>
                    <span className="font-medium">
                      {record.lastLoginAt ? format(new Date(record.lastLoginAt), "PP") : "Never"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Professional Info */}
            <div className="space-y-6 md:col-span-2">
              {/* Professional Details Card */}
              <Card className="shadow-sm">
                <CardHeader className="p-6">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-primary" />
                    Professional Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <div className="grid gap-8 sm:grid-cols-2">
                    {record.userType === "INDIVIDUAL" && (
                      <>
                        <div className="space-y-2">
                          <p className="text-sm text-muted-foreground">Speciality</p>
                          <p className="font-medium flex items-center gap-2">
                            <Activity className="h-4 w-4 text-green-600" />
                            {record.speciality}
                          </p>
                        </div>
                        {record.professionalTitle && (
                          <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">Professional Title</p>
                            <p className="font-medium">{record.professionalTitle}</p>
                          </div>
                        )}
                      </>
                    )}
                    {record.userType === "LEGAL_ENTITY" && (
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Entity Type</p>
                        <p className="font-medium flex items-center gap-2">
                          <Building className="h-4 w-4 text-blue-600" />
                          {record.entityType}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Accreditations Card */}
              <Card className="shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between p-6">
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      Accreditations & Documents
                    </CardTitle>
                    <CardDescription>Verified professional documents and licenses.</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    Add Document
                  </Button>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  {record.professionalAccreditation && record.professionalAccreditation.length > 0 ? (
                    <div className="space-y-6">
                      {record.professionalAccreditation.map((accreditation, index) => (
                        <div key={index} className="flex items-start justify-between p-6 rounded-lg border bg-muted/40 hover:bg-muted/60 transition-colors">
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-background rounded-md border shadow-sm">
                              <FileText className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium">{accreditation.accreditationType}</p>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                {accreditation.referenceNumber && <span>Ref: {accreditation.referenceNumber}</span>}
                                {accreditation.issuingAuthority && <span>• {accreditation.issuingAuthority}</span>}
                              </div>
                              {accreditation.issueDate && (
                                <p className="text-xs text-muted-foreground mt-1">
                                  Issued: {format(new Date(accreditation.issueDate), "PP")}
                                  {accreditation.expirationDate && ` • Expires: ${format(new Date(accreditation.expirationDate), "PP")}`}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {accreditation.documentUrl && (
                              <Button variant="ghost" size="sm" asChild>
                                <a href={accreditation.documentUrl} target="_blank" rel="noopener noreferrer">
                                  View
                                </a>
                              </Button>
                            )}
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <IconDotsVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleOpenEditModal(accreditation, index)}>
                                  Edit Details
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-muted-foreground bg-muted/20 rounded-lg border border-dashed">
                      No accreditations uploaded yet.
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <PostsTable userId={record.id} />
          <div className="p-6 rounded-lg bg-muted/40 border text-center text-sm text-muted-foreground">
            <p>Comments, Likes, and Bookmarks are currently restricted to private user access and cannot be viewed by admins via API.</p>
          </div>
        </TabsContent>

        <TabsContent value="network" className="space-y-6">
          <Tabs defaultValue="connections">
            <TabsList>
              <TabsTrigger value="connections">Connections</TabsTrigger>
              <TabsTrigger value="followers">Followers</TabsTrigger>
              <TabsTrigger value="following">Following</TabsTrigger>
            </TabsList>
            <TabsContent value="connections" className="mt-6">
              <NetworkList userId={record.id} type="connections" />
            </TabsContent>
            <TabsContent value="followers" className="mt-6">
              <NetworkList userId={record.id} type="followers" />
            </TabsContent>
            <TabsContent value="following" className="mt-6">
              <NetworkList userId={record.id} type="following" />
            </TabsContent>
          </Tabs>
        </TabsContent>
      </Tabs>

      {/* Edit Modal (Kept from original) */}
      {editingAccreditation && (
        <UpdateAccreditationDialog
          open={!!editingAccreditation}
          onOpenChange={(open) => !open && setEditingAccreditation(null)}
          user={record}
          accreditation={editingAccreditation}
          index={editingAccreditation.index}
        />
      )}
    </div>
  );
};