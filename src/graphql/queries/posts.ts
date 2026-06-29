import { gql } from "@apollo/client";

export const POST_FIELDS = `
  id
  content
  media {
    type
    url
  }
  status
  likesCount
  commentsCount
  viewsCount
  sharesCount
  createdAt
  author {
    id
    userType
    slug
    profilePicUrl
    ... on IndividualUserObject {
      firstName
      lastName
      professionalTitle
    }
    ... on LegalEntityUserObject {
      entityName
      entityType
    }
  }
`;

export const buildGetPostsByAuthorQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || POST_FIELDS;
    return gql`
    query getPostsByAuthor($authorId: ID!, $skip: Int, $limit: Int) {
      getPostsByAuthor(authorId: $authorId, skip: $skip, limit: $limit) {
        ${fields}
      }
    }
  `;
};

export const buildAdminGetPostsQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || POST_FIELDS;
    return gql`
      query adminGetPosts($skip: Int, $limit: Int) {
        adminGetPosts(skip: $skip, limit: $limit) {
          ${fields}
        }
      }
    `;
};

export const buildAdminGetPostByIdQuery = (meta?: { fields?: string }) => {
    const fields = meta?.fields || POST_FIELDS;
    return gql`
      query adminGetPostById($id: ID!) {
        adminGetPostById(id: $id) {
          ${fields}
        }
      }
    `;
};

export const buildAdminRemovePostMutation = () => {
    return gql`
      mutation adminRemovePost($id: ID!) {
        adminRemovePost(id: $id)
      }
    `;
};
