import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
  ApolloLink,
} from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { TOKEN_KEY } from "../authProvider"; // We'll use this to get the auth token

// Fetch the GraphQL API URL from environment variables
// Make sure to set this in your .env.local file (e.g., VITE_GRAPHQL_API_URL=http://localhost:4000/graphql)
const VITE_GRAPHQL_API_URL =
  import.meta.env.VITE_GRAPHQL_API_URL || "http://localhost:1337/graphql"; // Default if not set

const httpLink = createHttpLink({
  uri: VITE_GRAPHQL_API_URL,
});

// Middleware for adding the authentication token to requests
const authLink = new ApolloLink((operation, forward) => {
  const token = localStorage.getItem(TOKEN_KEY);

  operation.setContext({
    headers: {
      authorization: token ? `Bearer ${token}` : "",
    },
  });

  return forward(operation);
});

// Link for logging GraphQL errors and network errors
const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors)
    graphQLErrors.forEach(({ message, locations, path }) =>
      console.error(
        `[GraphQL error]: Message: ${message}, Location: ${JSON.stringify(locations)}, Path: ${path}`,
      ),
    );
  if (networkError) console.error(`[Network error]: ${networkError}`);
});

export const client = new ApolloClient({
  link: ApolloLink.from([errorLink, authLink, httpLink]), // Links are chained; order matters
  cache: new InMemoryCache({
    typePolicies: {
      User: {
        keyFields: ["id"],
      },
      AdminUser: {
        keyFields: ["_id"], // API uses _id for admins
      },
      // Add other types as needed
    },
  }),
  connectToDevTools: import.meta.env.DEV, // Enable Apollo DevTools in development
});