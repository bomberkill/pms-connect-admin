import { gql } from "@apollo/client";

export const COMMENT_FIELDS = `
  id
  content
  status
  commentsCount
  createdAt
  updatedAt
  author {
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
  }
`;

export const buildAdminGetCommentsByPostQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || COMMENT_FIELDS;
    return gql`
      query adminGetCommentsByPost($postId: ID!, $skip: Int, $limit: Int) {
        adminGetCommentsByPost(postId: $postId, skip: $skip, limit: $limit) {
          ${fields}
        }
      }
    `;
};

export const buildAdminRemoveCommentMutation = () => {
    return gql`
      mutation adminRemoveComment($commentId: ID!) {
        adminRemoveComment(commentId: $commentId)
      }
    `;
};
