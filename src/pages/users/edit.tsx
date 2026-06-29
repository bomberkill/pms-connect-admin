"use client"

import { useForm } from "@refinedev/react-hook-form"
import { useTranslate, useNavigation, HttpError } from "@refinedev/core"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Form } from "@/components/ui/form"
import { SmartInput, SmartSelect } from "@/components/ui/smart-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UserTypeGQL, EntityTypeGQL, SpecialityGQL, User } from "@/types/User"

const userSchema = z.object({
    email: z.string().email(),
    userType: z.nativeEnum(UserTypeGQL),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    speciality: z.nativeEnum(SpecialityGQL).optional(),
    entityName: z.string().optional(),
    entityType: z.nativeEnum(EntityTypeGQL).optional(),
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

export const UserEditPage = () => {
    const t = useTranslate();
    const { list } = useNavigation();

    const form = useForm<User, HttpError, UserFormValues>({
        resolver: zodResolver(userSchema),
        defaultValues: {
            userType: UserTypeGQL.INDIVIDUAL,
            email: "",
            firstName: "",
            lastName: "",
            entityName: "",
        },
        refineCoreProps: {
            action: "edit",
        },
    });

    const { saveButtonProps, refineCore: { onFinish, queryResult }, watch } = form;
    const userType = watch("userType");

    const isLoading = queryResult?.isLoading;

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="mx-auto max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Edit User</CardTitle>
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
                                disabled // Email usually not editable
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
                                disabled // Changing type might be complex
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
                                    Save Changes
                                </Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    )
}
