import { gql } from "@apollo/client";

export const GROUP_USER_FIELDS = `
  id
  userType
  profilePicUrl
  ... on IndividualUserObject {
    firstName
    lastName
  }
  ... on LegalEntityUserObject {
    entityName
  }
`;

export const GROUP_MEMBER_FIELDS = `
  _id
  joinedAt
  role
  user {
    ${GROUP_USER_FIELDS}
  }
`;

export const GROUP_FIELDS = `
  _id
  name
  slug
  description
  privacy
  profileImageUrl
  coverImageUrl
  createdAt
  updatedAt
  creator {
    ${GROUP_USER_FIELDS}
  }
  members {
    ${GROUP_MEMBER_FIELDS}
  }
`;

export const GROUP_JOIN_REQUEST_FIELDS = `
  id
  status
  createdAt
  updatedAt
  user {
    ${GROUP_USER_FIELDS}
  }
  group {
    ${GROUP_FIELDS}
  }
`;

export const buildAdminGetGroupsQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || GROUP_FIELDS;
    return gql`
      query adminGetGroups($skip: Int, $limit: Int, $search: String, $privacy: GroupPrivacy) {
        adminGetGroups(skip: $skip, limit: $limit, search: $search, privacy: $privacy) {
          ${fields}
        }
      }
    `;
};

export const buildAdminGetGroupByIdQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || GROUP_FIELDS;
    return gql`
      query adminGetGroupById($id: ID!) {
        adminGetGroupById(id: $id) {
          ${fields}
        }
      }
    `;
};

export const buildAdminUpdateGroupMutation = (meta?: { fields?: string }) => {
    const fields = meta?.fields || GROUP_FIELDS;
    return gql`
      mutation adminUpdateGroup($groupId: ID!, $updateGroupInput: UpdateGroupInput!) {
        adminUpdateGroup(groupId: $groupId, updateGroupInput: $updateGroupInput) {
          ${fields}
        }
      }
    `;
};

export const buildAdminGetGroupMembersQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || GROUP_MEMBER_FIELDS;
    return gql`
      query adminGetGroupMembers($groupId: ID!, $skip: Int, $limit: Int) {
        adminGetGroupMembers(groupId: $groupId, skip: $skip, limit: $limit) {
          ${fields}
        }
      }
    `;
};

export const buildAdminGetGroupJoinRequestsQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || GROUP_JOIN_REQUEST_FIELDS;
    return gql`
      query adminGetGroupJoinRequests($groupId: ID, $status: GroupJoinRequestStatusGQL, $skip: Int, $limit: Int) {
        adminGetGroupJoinRequests(groupId: $groupId, status: $status, skip: $skip, limit: $limit) {
          ${fields}
        }
      }
    `;
};

export const buildAdminRemoveGroupMemberMutation = () => gql`
  mutation adminRemoveGroupMember($groupId: ID!, $userId: ID!) {
    adminRemoveGroupMember(groupId: $groupId, userId: $userId) {
      _id
    }
  }
`;

export const buildAdminUpdateGroupMemberRoleMutation = () => gql`
  mutation adminUpdateGroupMemberRole($groupId: ID!, $updateGroupMemberRoleInput: UpdateGroupMemberRoleInput!) {
    adminUpdateGroupMemberRole(groupId: $groupId, updateGroupMemberRoleInput: $updateGroupMemberRoleInput) {
      _id
      role
      joinedAt
      user {
        ${GROUP_USER_FIELDS}
      }
    }
  }
`;

export const buildAdminApproveGroupJoinRequestMutation = () => gql`
  mutation adminApproveGroupJoinRequest($input: RespondToGroupJoinRequestInput!) {
    adminApproveGroupJoinRequest(input: $input)
  }
`;

export const buildAdminRejectGroupJoinRequestMutation = () => gql`
  mutation adminRejectGroupJoinRequest($input: RespondToGroupJoinRequestInput!) {
    adminRejectGroupJoinRequest(input: $input)
  }
`;

export const buildAdminDeleteGroupMutation = () => gql`
  mutation adminDeleteGroup($groupId: ID!) {
    adminDeleteGroup(groupId: $groupId)
  }
`;
