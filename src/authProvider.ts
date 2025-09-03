import type { AuthProvider } from "@refinedev/core";
import { gql } from "@apollo/client";
import { client } from "./data/apolloClient"; // Import your Apollo Client instance
import { AdminLoginInput, AdminLoginResponse, VerifyAdminTokenInput } from "./pages/admins/types"; // Import DTO types
import { buildGetAdminMeQuery } from "./data/graphqlQueries";

export const TOKEN_KEY = "refine-auth";

const ADMIN_LOGIN_MUTATION = gql`
  mutation AdminLogin($adminLoginInput: AdminLoginInput!) {
    adminLogin(adminLoginInput: $adminLoginInput) {
      accessToken
    }
  }
`;

const VERIFY_ADMIN_TOKEN_MUTATION = gql`
  mutation VerifyAdminToken($verifyAdminTokenInput: VerifyAdminTokenInput!) {
    verifyAdminToken(verifyAdminTokenInput: $verifyAdminTokenInput) # This should return a boolean
  }
`;


export const authProvider: AuthProvider = {
  login: async ({ email, password }) => {
    // Ensure email and password are provided
    if (!email || !password) {
      return {
        success: false,
        error: {
          name: "LoginError",
          message: "Email and password are required.",
        },
      };
    }

    try {
      const { data } = await client.mutate<{ adminLogin: AdminLoginResponse }, { adminLoginInput: AdminLoginInput }>({
        mutation: ADMIN_LOGIN_MUTATION,
        variables: {
          adminLoginInput: {
            email,
            password,
          },
        },
      });

      if (data?.adminLogin?.accessToken) {
        localStorage.setItem(TOKEN_KEY, data.adminLogin.accessToken);
        return {
          success: true,
          redirectTo: "/",
          successNotification: {
            type: "success",
            message: "Login successful!",
            description: "Redirecting to your dashboard...",
          },
        };
      } else {
        return {
          success: false,
          error: {
            name: "LoginError",
            message: "Login failed: No access token received.",
          },
        };
      }
    } catch (error: any) {
      console.error("Login error:", error);
      // Attempt to parse GraphQL errors if available
      const graphQLErrors = error.graphQLErrors?.map((err: any) => err.message).join(", ");
      const networkError = error.networkError ? error.networkError.message : null;

      return {
        success: false,
        error: {
          name: "LoginError",
          message: graphQLErrors || networkError || error.message || "An unknown login error occurred.",
        },
      };
    }
  },
  logout: async () => {
    localStorage.removeItem(TOKEN_KEY);
    return {
      success: true,
      redirectTo: "/login",
      successNotification: {
        type: "info",
        message: "You have been logged out.",
        description: "Redirecting to login page...",
      },
    };
  },
  check: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      try {
        const { data } = await client.mutate<
          { verifyAdminToken: boolean },
          { verifyAdminTokenInput: VerifyAdminTokenInput }
        >({
          mutation: VERIFY_ADMIN_TOKEN_MUTATION,
          variables: {
            verifyAdminTokenInput: {
              token: token,
            },
          },
          fetchPolicy: "network-only", // Ensure it always hits the network
        });

        if (data && data.verifyAdminToken === true) {
          return {
            authenticated: true,
          };
        } else {
          // Token is invalid or mutation returned false
          localStorage.removeItem(TOKEN_KEY);
          return {
            authenticated: false,
            redirectTo: "/login",
            error: new Error("Token verification failed or token is invalid."),
          };
        }
      } catch (error: any) {
        // Error during mutation (e.g., network error, backend error)
        localStorage.removeItem(TOKEN_KEY);
        return {
          authenticated: false,
          redirectTo: "/login",
          error: new Error(error.message || "An error occurred during token verification."),
        };
      }
    }
    return {
      authenticated: false,
      redirectTo: "/login",
    };
  },
  getPermissions: async () => null,
  getIdentity: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      try {
        // You can customize the fields you want for the identity object
        // For example, if you need an avatar for the UI, ensure 'avatar' is part of ADMIN_USER_FIELDS
        // or pass it explicitly: buildGetAdminMeQuery({ fields: "_id name email avatar roles" })
        const GET_ADMIN_ME_QUERY = buildGetAdminMeQuery({fields: "_id name email roles"});
        const { data } = await client.query({
          query: GET_ADMIN_ME_QUERY,
          fetchPolicy: "network-only", // Good practice to ensure fresh data for identity
        });

        return data?.adminMe; // Return the user identity from the backend
      } catch (error) {
        // If fetching identity fails (e.g., token expired, network issue), return null
        // Optionally, you could clear the token here as well if the error indicates an invalid token
        // localStorage.removeItem(TOKEN_KEY);
        return null;
      }
    }
    return null;
  },
  onError: async (error) => {
    console.error(error);
    return { error };
  },
};
