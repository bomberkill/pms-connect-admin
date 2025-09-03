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
import React from "react"; // Import React for event types
// import { useForm, SubmitHandler } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
import { useFormik } from "formik"; 
import * as yup from "yup";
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

  const {translate} = useTranslation();
  
  const loginSchema = React.useMemo(() => yup.object().shape({
    email: yup.string().email(translate("login:validation.emailInvalid")).required(translate("login:validation.emailRequired")),
    password: yup.string().min(8, translate("login:validation.passwordMinLength")).required(translate("login:validation.passwordRequired")),
  }), [translate]);

  const formik = useFormik<LoginFormInputs>({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      onFormSubmit(values);
    },
  });
    
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>{translate("login:formTitle")}</CardTitle>
          <CardDescription>
          {translate("login:description")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={formik.handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="email">{translate("login:emailLabel")}</Label>
                <Input
                  id="email"
                  name="email"
                //   type="email"
                  placeholder={translate("login:emailPlaceholder")}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  disabled={isLoading}
                  aria-invalid={formik.touched.email && Boolean(formik.errors.email)}
                />
                {formik.touched.email && formik.errors.email && (
                  <p className="text-xs text-red-600">{formik.errors.email}</p>
                )}
              </div>
              <div className="grid gap-3">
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
                  name="password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                  disabled={isLoading}
                  aria-invalid={formik.touched.password && Boolean(formik.errors.password)}
                />
                {formik.touched.password && formik.errors.password && (
                  <p className="text-xs text-red-600">{formik.errors.password}</p>
                )}
              </div>
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full" disabled={isLoading || !formik.isValid || !formik.dirty}>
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
