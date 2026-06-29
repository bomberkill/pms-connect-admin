import { BaseRecord, DataProvider, DeleteOneParams, MetaQuery } from "@refinedev/core";
import { client } from "./apolloClient"; // Import your configured Apollo Client
import {
  buildGetAllUsersQuery,
  buildGetUserByIdQuery,
  buildCreateUserMutation,
  buildUpdateUserByAdminMutation,
  buildUpdateAccountStatusMutation,
  buildAdminGetConnectionsQuery,
  buildAdminGetFollowersQuery,
  buildAdminGetFollowingQuery,
} from "../graphql/queries/users";
import {
  buildGetAllAdminUsersQuery,
  buildGetAdminUserByIdQuery,
  buildCreateAdminUserMutation,
  buildUpdateAdminUserMutation,
} from "../graphql/queries/admins";
import {
  buildAdminGetPostByIdQuery,
  buildAdminGetPostsQuery,
  buildAdminRemovePostMutation,
  buildGetPostsByAuthorQuery,
} from "../graphql/queries/posts";
import {
  buildAdminGetCommentsByPostQuery,
  buildAdminRemoveCommentMutation,
} from "../graphql/queries/comments";
import {
  buildAdminGetGroupByIdQuery,
  buildAdminGetGroupJoinRequestsQuery,
  buildAdminGetGroupMembersQuery,
  buildAdminGetGroupsQuery,
} from "../graphql/queries/groups";
import { buildAdminGetNotificationsQuery } from "../graphql/queries/notifications";
import { buildAdminGetConnectionRequestsQuery } from "../graphql/queries/connectionRequests";

// Helper function to convert Refine's fields array to a string for GraphQL queries
const formatFields = (fields?: MetaQuery["fields"]): string | undefined => {
  if (Array.isArray(fields)) {
    return fields.join("\n");
  }
  return fields as string | undefined;
};

// Define Resource Interface for Type Safety
interface ResourceConfig {
  getList?: { query: Function; listKey: string; countKey?: string };
  getOne?: { query: Function; detailKey: string };
  create?: { mutation: Function; mutationName: string; inputName: string };
  update?: { mutation: Function; mutationName: string; inputName: string };
  delete?: { mutation: Function; mutationName: string; inputName?: string };
}

// Resource Map: Central Configuration for all Resources
const resourceMap: Record<string, ResourceConfig> = {
  users: {
    getList: { query: buildGetAllUsersQuery, listKey: "getAllUsers" },
    getOne: { query: buildGetUserByIdQuery, detailKey: "getUserById" },
    create: { mutation: buildCreateUserMutation, mutationName: "createUser", inputName: "createUserInput" },
    // Update is complex for users due to specific mutations (see update method)
  },
  admins: {
    getList: { query: buildGetAllAdminUsersQuery, listKey: "allAdminUsers" },
    getOne: { query: buildGetAdminUserByIdQuery, detailKey: "adminUser" },
    create: { mutation: buildCreateAdminUserMutation, mutationName: "createAdminUser", inputName: "createAdminUserInput" },
    update: { mutation: buildUpdateAdminUserMutation, mutationName: "updateAdminUser", inputName: "updateAdminUserInput" },
  },
  user_posts: {
    getList: { query: buildGetPostsByAuthorQuery, listKey: "getPostsByAuthor" },
  },
  admin_posts: {
    getList: { query: buildAdminGetPostsQuery, listKey: "adminGetPosts" },
    getOne: { query: buildAdminGetPostByIdQuery, detailKey: "adminGetPostById" },
    delete: { mutation: buildAdminRemovePostMutation, mutationName: "adminRemovePost" },
  },
  post_comments: {
    getList: { query: buildAdminGetCommentsByPostQuery, listKey: "adminGetCommentsByPost" },
    delete: { mutation: buildAdminRemoveCommentMutation, mutationName: "adminRemoveComment" },
  },
  admin_groups: {
    getList: { query: buildAdminGetGroupsQuery, listKey: "adminGetGroups" },
    getOne: { query: buildAdminGetGroupByIdQuery, detailKey: "adminGetGroupById" },
  },
  group_members: {
    getList: { query: buildAdminGetGroupMembersQuery, listKey: "adminGetGroupMembers" },
  },
  admin_group_join_requests: {
    getList: { query: buildAdminGetGroupJoinRequestsQuery, listKey: "adminGetGroupJoinRequests" },
  },
  admin_notifications: {
    getList: { query: buildAdminGetNotificationsQuery, listKey: "adminGetNotifications" },
  },
  admin_connection_requests: {
    getList: { query: buildAdminGetConnectionRequestsQuery, listKey: "adminGetConnectionRequests" },
  },
  admin_user_connections: {
    getList: { query: buildAdminGetConnectionsQuery, listKey: "adminGetConnections" },
  },
  admin_user_followers: {
    getList: { query: buildAdminGetFollowersQuery, listKey: "adminGetFollowers" },
  },
  admin_user_following: {
    getList: { query: buildAdminGetFollowingQuery, listKey: "adminGetFollowing" },
  },
};

export const apolloDataProvider: DataProvider = {
  getApiUrl: () => {
    const link = client.link;
    // @ts-expect-error trying to access internal link details
    const httpLinkUri = link?.links?.find(l => l.uri)?.uri || import.meta.env.VITE_GRAPHQL_API_URL;
    return httpLinkUri || "http://localhost:1337/graphql"; // Fallback
  },

  getList: async ({ resource, pagination, sorters, filters, meta }) => {
    const config = resourceMap[resource]?.getList;
    if (!config) {
      throw new Error(`getList not implemented for resource: ${resource}`);
    }

    const { query: buildQuery, listKey } = config;
    const variables: any = {};

    const current = pagination?.current ?? 1;
    const pageSize = pagination?.pageSize ?? 10;
    if (pagination) {
      variables.skip = (current - 1) * pageSize;
      variables.limit = pageSize;
    }

    // TODO: Implement robust mapping for sorters and filters
    filters?.forEach(filter => {
      if (filter.operator === "eq") {
        variables[filter.field] = filter.value;
      }
    });

    const query = buildQuery({ ...meta, fields: formatFields(meta?.fields) });
    const { data } = await client.query({ query, variables });

    // TODO: Adapt total count extraction.
    const total = data[`${listKey}Count`] || data[listKey]?.length || 0;

    return {
      data: data[listKey] || [],
      total,
    };
  },

  getOne: async ({ resource, id, meta }) => {
    const config = resourceMap[resource]?.getOne;
    if (!config) {
      throw new Error(`getOne not implemented for resource: ${resource}`);
    }

    const { query: buildQuery, detailKey } = config;
    const query = buildQuery({ ...meta, fields: formatFields(meta?.fields) });

    const { data } = await client.query({ query, variables: { id } });
    return { data: data[detailKey] };
  },

  create: async ({ resource, variables, meta }) => {
    const config = resourceMap[resource]?.create;
    if (!config) {
      throw new Error(`create not implemented for resource: ${resource}`);
    }

    const { mutation: buildMutation, mutationName, inputName } = config;
    const mutation = buildMutation({ ...meta, fields: formatFields(meta?.fields) });

    const { data } = await client.mutate({ mutation, variables: { [inputName]: variables } });
    return { data: data[mutationName] };
  },

  update: async ({ resource, id, variables, meta }) => {
    // Special Handling for Users (Specific Mutations)
    if (resource === "users") {
      if (meta?.operation === "updateAccountStatus") {
        const mutation = buildUpdateAccountStatusMutation({ ...meta, fields: formatFields(meta?.fields) });
        const { accountStatus } = variables as any;
        const { data } = await client.mutate({
          mutation,
          variables: { updateAccountStatusInput: { userId: id, accountStatus } }
        });
        return { data: data.updateAccountStatus };
      }
      else if (meta?.operation === "updateUserByAdmin") {
        const mutation = buildUpdateUserByAdminMutation({ ...meta, fields: formatFields(meta?.fields) });
        // The mutation requires both the user's 'id' and the 'updateUserInput' object.
        const { data } = await client.mutate({
          mutation,
          variables: { id, updateUserInput: variables },
        });
        return { data: data.updateUserByAdmin };
      }
    }

    // Generic Handling using Resource Map
    const config = resourceMap[resource]?.update;
    if (config) {
      const { mutation: buildMutation, mutationName, inputName } = config;
      const mutation = buildMutation({ ...meta, fields: formatFields(meta?.fields) });
      const { data } = await client.mutate({ mutation, variables: { id, [inputName]: variables } });
      return { data: data[mutationName] };
    }

    throw new Error(`update not implemented or unsupported for resource: ${resource}`);
  },

  deleteOne: async <TData extends BaseRecord = BaseRecord, TVariables = {}>(
    params: DeleteOneParams<TVariables>,
  ) => {
    const { resource, id, meta } = params;
    const config = resourceMap[resource]?.delete;
    if (!config) {
      throw new Error(`deleteOne not implemented for resource: ${resource}`);
    }

    const { mutation: buildMutation, mutationName } = config;
    const mutation = buildMutation({ ...meta, fields: formatFields(meta?.fields) });
    const mutationVariables = resource === "post_comments"
      ? { commentId: id }
      : { id };

    const { data } = await client.mutate({
      mutation,
      variables: mutationVariables,
    });

    return { data: { id } as TData };
  },

  custom: async ({ url, method, headers, payload, meta }) => {
    if (url === "updateAccountStatus" && method.toLowerCase() === "post") {
      const mutation = buildUpdateAccountStatusMutation({ ...meta, fields: formatFields(meta?.fields) });
      const { data } = await client.mutate({
        mutation,
        variables: { updateAccountStatusInput: payload },
      });
      return { data: data.updateAccountStatus };
    } else if (url === "updateMyProfile" && method.toLowerCase() === "post") {
      const mutation = buildUpdateUserByAdminMutation({ ...meta, fields: formatFields(meta?.fields) });
      const { data } = await client.mutate({
        mutation,
        variables: { updateUserInput: payload },
      });
      return { data: data.updateMyProfile };
    }
    throw new Error(`Custom method for url '${url}' and method '${method}' not implemented.`);
  },
};
