import { DataProvider, MetaQuery } from "@refinedev/core";
import { client } from "./apolloClient"; // Import your configured Apollo Client
import {
  // User queries/mutations
  buildGetAllUsersQuery,
  buildGetUserByIdQuery,
  buildCreateUserMutation,
  buildUpdateUserByAdminMutation, // Note: This is for the current user, not generic update by ID
  buildUpdateAccountStatusMutation,
  // Admin queries/mutations
  buildGetAllAdminUsersQuery,
  buildGetAdminUserByIdQuery,
  buildCreateAdminUserMutation,
  buildUpdateAdminUserMutation,
} from "./graphqlQueries";

// Helper function to convert Refine's fields array to a string for GraphQL queries
const formatFields = (fields?: MetaQuery["fields"]): string | undefined => {
  if (Array.isArray(fields)) {
    return fields.join("\n");
  }
  // If fields is already a string or undefined, return as is.
  // Add more complex logic here if meta.fields can be other structures.
  return fields as string | undefined;
};
  

export const apolloDataProvider: DataProvider = {
  getApiUrl: () => {
    // Attempt to get the URI from the Apollo Client's httpLink if possible,
    // otherwise fallback to the environment variable.
    const link = client.link;
    // This is a bit hacky and depends on the link structure
    // @ts-expect-error trying to access internal link details
    const httpLinkUri = link?.links?.find(l => l.uri)?.uri || import.meta.env.VITE_GRAPHQL_API_URL;
    return httpLinkUri || "http://localhost:1337/graphql"; // Fallback
  },

  getList: async ({ resource, pagination, sorters, filters, meta }) => {
    let query;
    let responseDataKey = resource;
    const variables: any = {};

    // Handle potentially undefined pagination properties
    const current = pagination?.current ?? 1;
    const pageSize = pagination?.pageSize ?? 10; // Default page size
    if (pagination) { // Check if pagination object exists
      variables.skip = (current - 1) * pageSize;
      variables.limit = pageSize;
    }


    // TODO: Implement robust mapping for sorters and filters based on your API capabilities.
    // Example for filters:
    filters?.forEach(filter => {
      if (filter.operator === 'eq') { // Only handle 'eq' for simplicity
        variables[filter.field] = filter.value;
      }
    });

    if (resource === "users") {
      query = buildGetAllUsersQuery({ ...meta, fields: formatFields(meta?.fields) });
      responseDataKey = "getAllUsers"; // Matches the query name in the resolver
    } else if (resource === "admins") {
      query = buildGetAllAdminUsersQuery({ ...meta, fields: formatFields(meta?.fields) });
      responseDataKey = "allAdminUsers";
    } else {
      throw new Error(`Unsupported resource for getList: ${resource}`);
    }

    const { data } = await client.query({ query, variables });

    // TODO: Adapt total count extraction. Your API needs to provide this.
    // For now, using length of returned data or a placeholder.
    // If your API returns { allUsers: [...], allUsersCount: N }, you'd use allUsersCount.
    const total = data[`${responseDataKey}Count`] || data[responseDataKey]?.length || 0;

    return {
      data: data[responseDataKey] || [],
      total,
    };
  },

  getOne: async ({ resource, id, meta }) => {
    let query;
    let responseDataKey = resource;

    if (resource === "users") {
      query = buildGetUserByIdQuery({ ...meta, fields: formatFields(meta?.fields) });
      responseDataKey = "getUserById";
    } else if (resource === "admins") {
      query = buildGetAdminUserByIdQuery({ ...meta, fields: formatFields(meta?.fields) });
      responseDataKey = "adminUser";
    } else {
      throw new Error(`Unsupported resource for getOne: ${resource}`);
    }

    const { data } = await client.query({ query, variables: { id } });
    return { data: data[responseDataKey] };
  },

  create: async ({ resource, variables, meta }) => {
    let mutation;
    let mutationName;
    let inputVariableName;

    if (resource === "users") {
      mutation = buildCreateUserMutation({ ...meta, fields: formatFields(meta?.fields) });
      mutationName = "createUser";
      inputVariableName = "createUserInput";
    } else if (resource === "admins") {
      mutation = buildCreateAdminUserMutation({ ...meta, fields: formatFields(meta?.fields) });
      mutationName = "createAdminUser";
      inputVariableName = "createAdminUserInput";
    } else {
      throw new Error(`Unsupported resource for create: ${resource}`);
    }

    const { data } = await client.mutate({ mutation, variables: { [inputVariableName]: variables } });
    return { data: data[mutationName] };
  },

  update: async ({ resource, id, variables, meta }) => {
    let mutation;
    let mutationName;
    let inputVariableName;

    if (resource === "users") {
      // Refine's generic update passes an ID.
      // 'updateMyProfile' is for the current user and doesn't take an ID.
      // 'updateAccountStatus' is specific.
      // For a generic admin update of a user, you'd need a new backend mutation like 'updateUserById'.
      // This example assumes you might call a specific mutation via 'meta' or handle it in 'custom'.
      if (meta?.operation === "updateAccountStatus") {
        // This should ideally be handled via a custom call or a more specific Refine action.
        // Forcing it here for demonstration if 'variables' matches UpdateAccountStatusInput.
        mutation = buildUpdateAccountStatusMutation({ ...meta, fields: formatFields(meta?.fields) });
        mutationName = "updateAccountStatus";
        inputVariableName = "updateAccountStatusInput";
        // 'id' from Refine is the userId for UpdateAccountStatusInput
        const { accountStatus } = variables as any;
        const { data } = await client.mutate({ mutation, variables: { [inputVariableName]: { userId: id, accountStatus } } });
        return { data: data[mutationName] };
      } else if (meta?.operation === "updateUserByAdmin") {
        mutation = buildUpdateUserByAdminMutation({ ...meta, fields: formatFields(meta?.fields) });
        mutationName = "updateUserByAdmin";
        inputVariableName = "updateUserInput";
        // The mutation requires both the user's 'id' and the 'updateUserInput' object.
        // We construct the variables object to match the mutation signature.
        const { data } = await client.mutate({
          mutation,
          variables: { id, [inputVariableName]: variables },
        });
        return { data: data[mutationName] };
      }
      throw new Error(`Generic update for resource 'users' needs specific handling. Use 'custom' method or define a suitable backend mutation (e.g., updateUserById).`);
    } else if (resource === "admins") {
      mutation = buildUpdateAdminUserMutation({ ...meta, fields: formatFields(meta?.fields) });
      mutationName = "updateAdminUser";
      inputVariableName = "updateAdminUserInput";
    } else {
      throw new Error(`Unsupported resource for update: ${resource}`);
    }

    const { data } = await client.mutate({ mutation, variables: { id, [inputVariableName]: variables } });
    return { data: data[mutationName] };
  },

  deleteOne: async ({ resource, id, variables, meta }) => {
    // TODO: Implement deleteUser and deleteAdminUser mutations in backend and graphqlQueries.ts
    console.warn(`deleteOne not implemented for resource: ${resource}. Define backend mutation and frontend builders.`);
    throw new Error(`deleteOne not implemented for resource: ${resource}`);
  },

  custom: async ({ url, method, headers, payload, meta }) => {
    if (url === "updateAccountStatus" && method.toLowerCase() === "post") {
      const mutation = buildUpdateAccountStatusMutation({ ...meta, fields: formatFields(meta?.fields) });
      const { data } = await client.mutate({
        mutation,
        variables: { updateAccountStatusInput: payload }, // payload should be UpdateAccountStatusInput
      });
      return { data: data.updateAccountStatus };
    } else if (url === "updateMyProfile" && method.toLowerCase() === "post") {
      const mutation = buildUpdateUserByAdminMutation({ ...meta, fields: formatFields(meta?.fields) });
      const { data } = await client.mutate({
        mutation,
        variables: { updateUserInput: payload }, // payload should be UpdateUserInput
      });
      return { data: data.updateMyProfile };
    }
    throw new Error(`Custom method for url '${url}' and method '${method}' not implemented.`);
  },
};