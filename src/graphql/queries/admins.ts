import { gql } from "@apollo/client";

/**
 * Default fields for AdminUser. Adjust as needed.
 * Corresponds to admin-user.model.ts AdminUser ObjectType.
 */
export const ADMIN_USER_FIELDS = `
  _id
  email
  name
  roles
  isActive
  lastLoginAt
  failedLoginAttempts
  isLockedOut
  permissions
  createdAt
  updatedAt
`;

export const buildGetAllAdminUsersQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || ADMIN_USER_FIELDS;
    return gql`
      query AllAdminUsers { # No arguments in current resolver
        allAdminUsers { # 'allAdminUsers' is the query name
          ${fields}
        }
        # For total count, if needed: allAdminUsersCount
      }
    `;
};

export const buildGetAdminUserByIdQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || ADMIN_USER_FIELDS;
    return gql`
      query GetAdminUserById($id: ID!) {
        adminUser(id: $id) { # 'adminUser' is the query name
          ${fields}
        }
      }
    `;
};

export const buildCreateAdminUserMutation = (meta?: { fields?: string }) => {
    const fields = meta?.fields || ADMIN_USER_FIELDS;
    return gql`
      mutation CreateAdminUser($createAdminUserInput: CreateAdminUserInput!) { # Argument name from resolver
        createAdminUser(createAdminUserInput: $createAdminUserInput) { # 'createAdminUser' is the mutation name
          ${fields}
        }
      }
    `;
};

export const buildUpdateAdminUserMutation = (meta?: { fields?: string }) => {
    const fields = meta?.fields || ADMIN_USER_FIELDS;
    return gql`
      mutation UpdateAdminUser($id: ID!, $updateAdminUserInput: UpdateAdminUserInput!) { # Argument names from resolver
        updateAdminUser(id: $id, updateAdminUserInput: $updateAdminUserInput) { # 'updateAdminUser' is the mutation name
          ${fields}
        }
      }
    `;
};

/**
* Builds a GraphQL query for fetching the current authenticated admin's basic info.
* This can be used to validate the token and get identity.
* Corresponds to 'adminMe' resolver in admin-auth.resolver.ts.
* @param meta - Optional metadata, can include 'fields'.
* @returns A gql object.
*/
export const buildGetAdminMeQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || ADMIN_USER_FIELDS; // Use default admin fields or specify custom ones
    return gql`
    query AdminMe {
      adminMe {
        ${fields}
      }
    }
  `;
};
