import React from "react";
import { useUpdate } from "@refinedev/core";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { ProfessionalAccreditation, User } from "../pages/users/types";
import * as yup from "yup";
import { useFormik } from "formik";
import { useTranslation } from "@refinedev/core";

interface UpdateAccreditationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | undefined;
  accreditation: ProfessionalAccreditation;
  index: number;
  children?: React.ReactNode;
}

export const UpdateAccreditationDialog: React.FC<UpdateAccreditationDialogProps> = ({
  open,
  onOpenChange,
  user,
  accreditation,
  index,
  children,

}) => {
  const { mutate, isLoading: isUpdating } = useUpdate<User>();
  const { translate } = useTranslation();
  const [isIssuingAuthorityPopOverOpen, setIsIssuingAuthorityPopOverOpen] = React.useState(false);
  const [isExpirationDatePopOverOpen, setIsExpirationDatePopOverOpen] = React.useState(false);

  const validationSchema = React.useMemo(() => yup.object({
    accreditationType: yup.string().required(translate("users:accreditationDialog.validation.typeRequired")),
    referenceNumber: yup.string().optional(),
    issuingAuthority: yup.string().optional(),
    issueDate: yup.date().required(translate("users:accreditationDialog.validation.issueDateRequired")).typeError(translate("users:accreditationDialog.validation.issueDateInvalid")),
    expirationDate: yup
      .date()
      .required(translate("users:accreditationDialog.validation.expirationDateRequired")).typeError(translate("users:accreditationDialog.validation.expirationDateInvalid"))
      .min(yup.ref('issueDate'), translate("users:accreditationDialog.validation.expirationDateMin")),
  }), [translate]);

  const formik = useFormik({
    initialValues: {
      ...accreditation,
      issuingAuthority: accreditation.issuingAuthority || "",
      referenceNumber: accreditation.referenceNumber || "",
    },
    validationSchema: validationSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      if (!user) return;

      const updatedAccreditations = [...(user.professionalAccreditation || [])];
      updatedAccreditations[index] = values;

      // The backend GraphQL mutation expects a clean array of accreditations.
      // We must remove the `__typename` field added by Apollo Client and the `index`
      // field added on the client-side, as they are not part of the `ProfessionalAccreditationInput` type.
      const cleanedAccreditations = updatedAccreditations.map(
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        ({ __typename, index, ...rest }: any) => rest
      );

      mutate(
        {
          resource: "users",
          id: user._id,
          values: { professionalAccreditation: cleanedAccreditations },
          meta: { operation: "updateUserByAdmin" },
        },
        {
          onSuccess: () => {
            onOpenChange(false);
            toast.success(translate("users:accreditationDialog.notifications.success"));
          },
          onError: (error) => {
            console.error("Failed to update accreditation:", error);
            toast.error(translate("users:accreditationDialog.notifications.error"));
          },
        }
      );
    },
  });

  React.useEffect(() => {
    if (!open) {
      formik.resetForm();
    }
  }, [open, formik]);

  return (
    <Dialog modal={false} open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <form onSubmit={formik.handleSubmit}>
          <DialogHeader>
            <DialogTitle>{translate("users:accreditationDialog.title")}</DialogTitle>
            <DialogDescription>
              {translate("users:accreditationDialog.description")}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="accreditationType">{translate("users:accreditationDialog.type")}</Label>
              <Input id="accreditationType" {...formik.getFieldProps("accreditationType")} />
              {formik.touched.accreditationType && formik.errors.accreditationType && <p className="text-xs text-red-500">{formik.errors.accreditationType}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="referenceNumber">{translate("users:accreditationDialog.referenceNumber")}</Label>
              <Input id="referenceNumber" {...formik.getFieldProps("referenceNumber")} />
              {formik.touched.referenceNumber && formik.errors.referenceNumber && <p className="text-xs text-red-500">{formik.errors.referenceNumber}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="issuingAuthority">{translate("users:accreditationDialog.issuingAuthority")}</Label>
              <Input id="issuingAuthority" {...formik.getFieldProps("issuingAuthority")} />
              {formik.touched.issuingAuthority && formik.errors.issuingAuthority && <p className="text-xs text-red-500">{formik.errors.issuingAuthority}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <Label>{translate("users:accreditationDialog.issueDate")}</Label>
              <Popover open={isIssuingAuthorityPopOverOpen} onOpenChange={setIsIssuingAuthorityPopOverOpen}>
                <PopoverTrigger className="cursor-pointer">
                  <Button variant="outline" className="justify-start text-left font-normal w-full">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formik.values.issueDate ? format(new Date(formik.values.issueDate), "dd/MM/yyyy") : translate("users:accreditationDialog.chooseDate")}
                  </Button>
                </PopoverTrigger>
                <PopoverContent>
                  <Calendar
                    className="w-full"
                    mode="single"
                    captionLayout="dropdown"
                    selected={formik.values.issueDate ? new Date(formik.values.issueDate) : undefined}
                    onSelect={(date) => {
                      if (date) {
                        formik.setFieldValue("issueDate", date.toISOString());
                      }
                      setIsIssuingAuthorityPopOverOpen(false);
                    }}
                    autoFocus
                  />
                </PopoverContent>
              </Popover>
              {formik.touched.issueDate && formik.errors.issueDate && <p className="text-xs text-red-500">{formik.errors.issueDate as string}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <Label>{translate("users:accreditationDialog.expirationDate")}</Label>
              <Popover open={isExpirationDatePopOverOpen} onOpenChange={setIsExpirationDatePopOverOpen}>
                <PopoverTrigger className="cursor-pointer">
                  <Button variant="outline" className="justify-start text-left font-normal w-full">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formik.values.expirationDate ? format(new Date(formik.values.expirationDate), "dd/MM/yyyy") : translate("users:accreditationDialog.chooseDate")}
                  </Button>
                </PopoverTrigger>
                <PopoverContent>
                  <Calendar
                    className="w-full"
                    mode="single"
                    captionLayout="dropdown"
                    selected={formik.values.expirationDate ? new Date(formik.values.expirationDate) : undefined}
                    onSelect={(date) => {
                      if (date) {
                        formik.setFieldValue("expirationDate", date?.toISOString());
                      }
                      setIsExpirationDatePopOverOpen(false);
                    }}
                    autoFocus
                  />
                </PopoverContent>
              </Popover>
              {formik.touched.expirationDate && formik.errors.expirationDate && <p className="text-xs text-red-500">{formik.errors.expirationDate as string}</p>}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>{translate("common:buttons.cancel")}</Button>
            <Button type="submit" disabled={isUpdating || !formik.dirty || !formik.isValid}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {translate("common:buttons.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};