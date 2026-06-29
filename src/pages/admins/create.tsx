"use client"

import { useForm } from "@refinedev/react-hook-form"
import { useTranslate, useNavigation, HttpError } from "@refinedev/core"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { SmartInput } from "@/components/ui/smart-form"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AdminRoleGQL, CreateAdminUserInput } from "@/types/Admin"

const adminSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8, "Password must be at least 8 characters"),
    name: z.string().min(1, "Name is required"),
    roles: z.array(z.nativeEnum(AdminRoleGQL)).min(1, "At least one role is required"),
    isActive: z.boolean().default(true),
})

type AdminFormValues = z.infer<typeof adminSchema>

export const AdminCreatePage = () => {
    const t = useTranslate();
    const { list } = useNavigation();

    const form = useForm<CreateAdminUserInput, HttpError, AdminFormValues>({
        resolver: zodResolver(adminSchema),
        defaultValues: {
            email: "",
            password: "",
            name: "",
            roles: [AdminRoleGQL.SUPPORT_AGENT],
            isActive: true,
        },
    });

    const { saveButtonProps, refineCore: { onFinish }, control } = form;

    return (
        <div className="mx-auto max-w-2xl pb-10">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Create New Admin</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...(form as any)}>
                        <form onSubmit={form.handleSubmit(onFinish)} className="space-y-6">
                            <SmartInput name="name" label="Full Name" placeholder="John Doe" />
                            <SmartInput name="email" label="Email" placeholder="admin@example.com" />
                            <SmartInput name="password" label="Password" type="password" placeholder="********" />

                            <FormField
                                control={control as any}
                                name="roles"
                                render={() => (
                                    <FormItem>
                                        <div className="mb-4">
                                            <FormLabel className="text-base">Roles</FormLabel>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            {Object.values(AdminRoleGQL).map((role) => (
                                                <FormField
                                                    key={role}
                                                    control={control as any}
                                                    name="roles"
                                                    render={({ field }) => {
                                                        return (
                                                            <FormItem
                                                                key={role}
                                                                className="flex flex-row items-start space-x-3 space-y-0"
                                                            >
                                                                <FormControl>
                                                                    <Checkbox
                                                                        checked={field.value?.includes(role)}
                                                                        onCheckedChange={(checked) => {
                                                                            return checked
                                                                                ? field.onChange([...field.value, role])
                                                                                : field.onChange(
                                                                                    field.value?.filter(
                                                                                        (value: AdminRoleGQL) => value !== role
                                                                                    )
                                                                                )
                                                                        }}
                                                                    />
                                                                </FormControl>
                                                                <FormLabel className="font-normal">
                                                                    {role.replace(/_/g, " ")}
                                                                </FormLabel>
                                                            </FormItem>
                                                        )
                                                    }}
                                                />
                                            ))}
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={control as any}
                                name="isActive"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                        <div className="space-y-0.5">
                                            <FormLabel className="text-base">Active Account</FormLabel>
                                            <div className="text-sm text-muted-foreground">
                                                Disable to prevent login without deleting.
                                            </div>
                                        </div>
                                        <FormControl>
                                            <Checkbox
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <div className="flex justify-end gap-2">
                                <Button variant="outline" type="button" onClick={() => list("admins")}>
                                    Cancel
                                </Button>
                                <Button type="submit" {...saveButtonProps}>
                                    Create Admin
                                </Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    )
}
