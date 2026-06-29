"use client"

import { useForm } from "@refinedev/react-hook-form"
import { useTranslate, useNavigation, HttpError } from "@refinedev/core"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
// Removed duplicate import
import { Form } from "@/components/ui/form"
import { SmartInput, SmartSelect } from "@/components/ui/smart-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UserTypeGQL, EntityTypeGQL, SpecialityGQL, User } from "@/types/User"

const userSchema = z.object({
    email: z.string().email(),
    phoneNumber: z.string().min(1, "Phone number is required"),
    userType: z.nativeEnum(UserTypeGQL),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    speciality: z.nativeEnum(SpecialityGQL).optional(),
    entityName: z.string().optional(),
    entityType: z.nativeEnum(EntityTypeGQL).optional(),
    // Add other fields as necessary
}).refine((data) => {
    if (data.userType === UserTypeGQL.INDIVIDUAL) {
        return !!data.firstName && !!data.lastName && !!data.speciality;
    }
    if (data.userType === UserTypeGQL.LEGAL_ENTITY) {
        return !!data.entityName && !!data.entityType;
    }
    return true;
}, {
    message: "Missing required fields for selected user type",
    path: ["userType"],
});

type UserFormValues = z.infer<typeof userSchema>;

export const UserCreatePage = () => {
    const t = useTranslate();
    const { list } = useNavigation();

    const form = useForm<User, HttpError, UserFormValues>({
        resolver: zodResolver(userSchema),
        defaultValues: {
            userType: UserTypeGQL.INDIVIDUAL,
            email: "",
            phoneNumber: "",
            firstName: "",
            lastName: "",
            entityName: "",
        },
    });

    const { saveButtonProps, refineCore: { onFinish }, watch, ...formMethods } = form; // Destructure to check types if needed

    // Check if form matches UseFormReturn. If not, we might need to cast or pass specific props.
    // However, usually {...form} works. The lint error might be due to stricter checks.
    // Let's try to pass it directly again but with explicit type.

    const userType = watch("userType");

    return (
        <div className="mx-auto max-w-2xl pb-10">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Create New User</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...(form as any)}>
                        <form
                            onSubmit={form.handleSubmit(onFinish)}
                            className="space-y-6"
                        >
                            <SmartInput
                                name="email"
                                label="Email"
                                placeholder="user@example.com"
                            />

                            <SmartInput
                                name="phoneNumber"
                                label="Phone Number"
                                placeholder="+1234567890"
                            />

                            <SmartSelect
                                name="userType"
                                label="User Type"
                                options={[
                                    { label: "Individual", value: UserTypeGQL.INDIVIDUAL },
                                    { label: "Legal Entity", value: UserTypeGQL.LEGAL_ENTITY },
                                ]}
                            />

                            {userType === UserTypeGQL.INDIVIDUAL && (
                                <>
                                    <div className="grid grid-cols-2 gap-4">
                                        <SmartInput name="firstName" label="First Name" />
                                        <SmartInput name="lastName" label="Last Name" />
                                    </div>
                                    <SmartSelect
                                        name="speciality"
                                        label="Speciality"
                                        options={Object.values(SpecialityGQL).map(s => ({
                                            label: s, value: s
                                        }))}
                                    />
                                </>
                            )}

                            {userType === UserTypeGQL.LEGAL_ENTITY && (
                                <>
                                    <SmartInput name="entityName" label="Entity Name" />
                                    <SmartSelect
                                        name="entityType"
                                        label="Entity Type"
                                        options={Object.values(EntityTypeGQL).map(s => ({
                                            label: s, value: s
                                        }))}
                                    />
                                </>
                            )}

                            <div className="flex justify-end gap-2">
                                <Button variant="outline" type="button" onClick={() => list("users")}>
                                    Cancel
                                </Button>
                                <Button type="submit" {...saveButtonProps}>
                                    Create User
                                </Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    )
}
