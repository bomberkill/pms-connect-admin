import React, { useState } from "react";
import { useLogin, useNotification } from "@refinedev/core";
import { LoginForm, LoginFormInputs } from "@/components/login-form";
import { AuthPage } from "@refinedev/core";
// import { useTranslation } from "@refinedev/core";

export const Login = () => {
  const { mutate: login, isLoading, status, error, isSuccess, isError  } = useLogin();
  const [apiError, setApiError] = useState<string | null>(null);
  // const { translate } = useTranslation();
  const { open } = useNotification(); // Get the open function from the hook
  const handleFormSubmit = async (data: LoginFormInputs) => {
    setApiError(null); // Clear previous API errors
    login({ email: data.email, password: data.password });
  };
  return (
    <AuthPage
      type="login"
      renderContent={() => (
        <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
          <div className="w-full max-w-sm">
            <LoginForm onFormSubmit={handleFormSubmit} isLoading={isLoading} />
            {/* {apiError && <p className="mt-4 text-center text-sm text-red-600">{apiError}</p>} */}
          </div>
        </div>
      )}
    />
  );
};
