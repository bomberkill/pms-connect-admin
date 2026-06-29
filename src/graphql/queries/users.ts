import { gql } from "@apollo/client";

/**
 * Default fields for User. Adjust as needed.
 * This helps avoid repeating field lists everywhere.
 * Corresponds to users.model.ts User InterfaceType and its implementations.
 */
export const USER_FIELDS = `
  id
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

export const buildGetConnectionsQuery = (meta?: { fields?: string }) => {
  const fields = meta?.fields || USER_FIELDS;
  return gql`
    query GetConnections($userId: ID!) {
      getConnections(userId: $userId) {
        ${fields}
      }
    }
  `;
};

export const buildAdminGetConnectionsQuery = (meta?: { fields?: string }) => {
  const fields = meta?.fields || USER_FIELDS;
  return gql`
    query AdminGetConnections($userId: ID!) {
      adminGetConnections(userId: $userId) {
        ${fields}
      }
    }
  `;
};

export const buildGetFollowersQuery = (meta?: { fields?: string }) => {
  const fields = meta?.fields || USER_FIELDS;
  return gql`
    query GetFollowers($userId: ID!) {
      getFollowers(userId: $userId) {
        ${fields}
      }
    }
  `;
};

export const buildAdminGetFollowersQuery = (meta?: { fields?: string }) => {
  const fields = meta?.fields || USER_FIELDS;
  return gql`
    query AdminGetFollowers($userId: ID!) {
      adminGetFollowers(userId: $userId) {
        ${fields}
      }
    }
  `;
};

export const buildGetFollowingQuery = (meta?: { fields?: string }) => {
  const fields = meta?.fields || USER_FIELDS;
  return gql`
    query GetFollowing($userId: ID!) {
      getFollowing(userId: $userId) {
        ${fields}
      }
    }
  `;
};

export const buildAdminGetFollowingQuery = (meta?: { fields?: string }) => {
  const fields = meta?.fields || USER_FIELDS;
  return gql`
    query AdminGetFollowing($userId: ID!) {
      adminGetFollowing(userId: $userId) {
        ${fields}
      }
    }
  `;
};
