import { gql } from "@apollo/client";

export const CONNECTION_REQUEST_USER_FIELDS = `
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

export const CONNECTION_REQUEST_FIELDS = `
  id
  status
  createdAt
  updatedAt
  requester {
    ${CONNECTION_REQUEST_USER_FIELDS}
  }
  recipient {
    ${CONNECTION_REQUEST_USER_FIELDS}
  }
`;

export const buildAdminGetConnectionRequestsQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || CONNECTION_REQUEST_FIELDS;
    return gql`
      query adminGetConnectionRequests($skip: Int, $limit: Int, $requesterId: ID, $recipientId: ID, $status: ConnectionRequestStatusGQL) {
        adminGetConnectionRequests(skip: $skip, limit: $limit, requesterId: $requesterId, recipientId: $recipientId, status: $status) {
          ${fields}
        }
      }
    `;
};
