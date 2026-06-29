import { gql } from "@apollo/client";

export const NOTIFICATION_USER_FIELDS = `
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

export const NOTIFICATION_FIELDS = `
  id
  type
  read
  createdAt
  message
  entityId
  sender {
    ${NOTIFICATION_USER_FIELDS}
  }
  recipient {
    ${NOTIFICATION_USER_FIELDS}
  }
`;

export const buildAdminGetNotificationsQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || NOTIFICATION_FIELDS;
    return gql`
      query adminGetNotifications($skip: Int, $limit: Int, $recipientId: ID, $senderId: ID, $type: NotificationType, $read: Boolean) {
        adminGetNotifications(skip: $skip, limit: $limit, recipientId: $recipientId, senderId: $senderId, type: $type, read: $read) {
          ${fields}
        }
      }
    `;
};
