import { gql } from "@apollo/client";

/**
 * Default fields for User. Adjust as needed.
 * This helps avoid repeating field lists everywhere.
 * Corresponds to users.model.ts User InterfaceType and its implementations.
 */
const USER_FIELDS = `
  _id
  firebaseUid
  email
  userType
  profilePicUrl
  coverPicUrl
  bio
  websiteUrl
  accountStatus
  connections
  followers
  following
  blockedUsers
  createdAt
  updatedAt
  lastLoginAt
  location {
    addressLine1
    addressLine2
    city
    stateOrProvince
    postalCode
    country
  }
  professionalAccreditation {
    accreditationType
    referenceNumber
    documentUrl
    issueDate
    expirationDate
    issuingAuthority
  }
  ... on IndividualUserObject { # Specific fields for IndividualUser
    firstName
    lastName
    speciality
    professionalTitle
  }
  ... on LegalEntityUserObject { # Specific fields for LegalEntityUser
    entityName
    entityType
  }
`;

/**
 * Default fields for AdminUser. Adjust as needed.
 * Corresponds to admin-user.model.ts AdminUser ObjectType.
 */
const ADMIN_USER_FIELDS = `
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

export const buildGetAllUsersQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || USER_FIELDS;
    return gql`
      query getAllUsers($skip: Int, $limit: Int, $userType: UserType) { # Arguments from GetAllUsersArgs
        getAllUsers(skip: $skip, limit: $limit, userType: $userType) {
          ${fields}
        }
        # For total count, your API needs to provide it. Example:
        # allUsersCount(userType: $userType)
      }
    `;
};

/**
 * Builds a GraphQL query for fetching a single user by ID.
 * Corresponds to 'user' resolver in users.resolver.ts.
 * @param meta - Optional metadata, can include 'fields'.
 * @returns A gql object.
 */
export const buildGetUserByIdQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || USER_FIELDS;
    return gql`
      query GetUserById($id: ID!) {
        getUserById(id: $id) { # 'user' is the query name
          ${fields}
        }
      }
    `;
};

/* Builds a GraphQL mutation for creating a user.
* Corresponds to 'createUser' resolver in users.resolver.ts.
* @param meta - Optional metadata.
* @returns A gql object.
*/
export const buildCreateUserMutation = (meta?: { fields?: string }) => {
 const fields = meta?.fields || USER_FIELDS;
 return gql`
   mutation CreateUser($createUserInput: CreateUserInput!) { # Argument name from resolver
     createUser(createUserInput: $createUserInput) { # 'createUser' is the mutation name
       ${fields}
     }
   }
 `;
};

/**
 * Builds a GraphQL mutation for updating the current user's profile.
 * Corresponds to 'updateMyProfile' resolver in users.resolver.ts.
 * @param meta - Optional metadata.
 * @returns A gql object.
 */
export const buildUpdateUserByAdminMutation = (meta?: { fields?: string }) => {
    const fields = meta?.fields || USER_FIELDS;
    return gql`
      mutation UpdateUserByAdmin($id: ID!, $updateUserInput: UpdateUserInput!) { # Argument names from resolver
        updateUserByAdmin(id: $id, updateUserInput: $updateUserInput) { # 'updateUserByAdmin' is the mutation name
          ${fields}
        }
      }
    `;
};

/**
 * Builds a GraphQL mutation for updating a user's account status (admin action).
 * Corresponds to 'updateAccountStatus' resolver in users.resolver.ts.
 * @param meta - Optional metadata.
 * @returns A gql object.
 */
export const buildUpdateAccountStatusMutation = (meta?: { fields?: string }) => {
    const fields = meta?.fields || USER_FIELDS;
    return gql`
      mutation UpdateAccountStatus($updateAccountStatusInput: UpdateAccountStatusInput!) { # Argument name from resolver
        updateAccountStatus(updateAccountStatusInput: $updateAccountStatusInput) { # 'updateAccountStatus' is the mutation name
          ${fields}
        }
      }
    `;
  };
  
  // --- Admin User Queries/Mutations ---
  
  /**
   * Builds a GraphQL query for fetching all admin users.
   * Corresponds to 'allAdminUsers' resolver in admins.resolver.ts.
   * @param meta - Optional metadata.
   * @returns A gql object.
   */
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
  
  /**
   * Builds a GraphQL query for fetching a single admin user by ID.
   * Corresponds to 'adminUser' resolver in admins.resolver.ts.
   * @param meta - Optional metadata.
   * @returns A gql object.
   */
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
  
  /**
   * Builds a GraphQL mutation for creating an admin user.
   * Corresponds to 'createAdminUser' resolver in admins.resolver.ts.
   * @param meta - Optional metadata.
   * @returns A gql object.
   */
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
  
  /**
   * Builds a GraphQL mutation for updating an admin user.
   * Corresponds to 'updateAdminUser' resolver in admins.resolver.ts.
   * @param meta - Optional metadata.
   * @returns A gql object.
   */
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

  
  