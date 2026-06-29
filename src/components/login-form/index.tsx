import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "@refinedev/core";

// Define the shape of your form data
export interface LoginFormInputs {
  email: string;
  password: string;
}

export function LoginForm({
  className,
  onFormSubmit,
  isLoading,
  ...props
}: React.ComponentProps<"div"> & { onFormSubmit: (values: LoginFormInputs) => void; isLoading?: boolean }) {

  const { translate } = useTranslation();

  const loginSchema = z.object({
    email: z.string().min(1, translate("login:validation.emailRequired")).email(translate("login:validation.emailInvalid")),
    password: z.string().min(1, translate("login:validation.passwordRequired")).min(8, translate("login:validation.passwordMinLength")),
  });

  type LoginSchemaType = z.infer<typeof loginSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit: SubmitHandler<LoginSchemaType> = (data) => {
    console.log("Submitting login form:", data);
    onFormSubmit(data);
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="bg-transparent border-0 shadow-none p-0">
        <CardHeader className="space-y-1 pb-4 pt-0 text-left px-0">
          <CardTitle className="text-2xl font-bold tracking-tight font-heading text-slate-900">{translate("login:formTitle")}</CardTitle>
          <CardDescription className="text-slate-500 text-base">
            {translate("login:description")}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0 pt-2">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email" className="text-sm font-semibold text-slate-700 ml-1">{translate("login:emailLabel")}</Label>
                <Input
                  id="email"
                  type="email"
                  className="h-12 bg-white border border-slate-300 shadow-sm focus-visible:ring-2 focus-visible:ring-primary/20 transition-all rounded-xl"
                  placeholder={translate("login:emailPlaceholder")}
                  disabled={isLoading}
                  {...register("email")}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && (
                  <p className="text-xs text-red-600">{errors.email.message}</p>
                )}
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">{translate("login:passwordLabel")}</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    {translate("login:forgotPassword")}
                  </a>
                </div>
                <Input
                  id="password"
                  type="password"
                  className="h-12 bg-white border border-slate-300 shadow-sm focus-visible:ring-2 focus-visible:ring-primary/20 transition-all rounded-xl"
                  disabled={isLoading}
                  {...register("password")}
                  aria-invalid={Boolean(errors.password)}
                />
                {errors.password && (
                  <p className="text-xs text-red-600">{errors.password.message}</p>
                )}
              </div>
              <div className="flex flex-col gap-3 pt-6">
                <Button
                  type="submit"
                  className="w-full h-12 text-base font-bold text-white relative z-10 bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 shadow-xl shadow-indigo-500/30 ring-1 ring-white/20 ring-inset transition-all rounded-xl active:scale-[0.98] border-0 outline-none"
                  disabled={isLoading}
                >
                  {isLoading ? translate("login:submitButtonLoading") : translate("login:submitButton")}
                </Button>
                {/* <Button variant="outline" className="w-full">
                  Login with Google
                </Button> */}
              </div>
            </div>
            {/* <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{" "}
              <a href="#" className="underline underline-offset-4">
                Sign up
              </a>
            </div> */}
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
