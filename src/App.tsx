import { Authenticated, GitHubBanner, I18nProvider, NotificationProvider, Refine, WelcomePage } from "@refinedev/core";
// import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";

import dataProvider from "@refinedev/graphql";
import routerBindings, {
  CatchAllNavigate,
  DocumentTitleHandler,
  NavigateToResource,
  UnsavedChangesNotifier,
} from "@refinedev/react-router";
import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import "./App.css";
import { authProvider } from "./authProvider";
import { apolloDataProvider } from "./data/apolloDataProvider";
import { Layout } from "./components/layout";
import { Login } from "./pages/login";
// import { notificationProvider, useNotificationProvider } from "@ferdiunal/refine-shadcn";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
import { Toaster, toast } from "sonner";
import { UndoableNotification } from "./components/UndoableNotification";
import i18n from "./i18n";
import { IconDashboard, IconUser, IconUserStar, IconArticle, IconUsersGroup, IconBell, IconLink } from "@tabler/icons-react";
import { DashboardPage } from "./pages/dashboard/list";
import { AdminListPage } from "./pages/admins/list";
import { AdminCreatePage } from "./pages/admins/create";
import { AdminEditPage } from "./pages/admins/edit";
import { UserListPage } from "./pages/users/list";
import { UserCreatePage } from "./pages/users/create";
import { UserEditPage } from "./pages/users/edit";
import { UserShowPage } from "./pages/users/show";
import { PostListPage } from "./pages/posts/list";
import { PostShowPage } from "./pages/posts/show";
import { GroupListPage } from "./pages/groups/list";
import { GroupShowPage } from "./pages/groups/show";
import { NotificationListPage } from "./pages/notifications/list";
import { ConnectionRequestListPage } from "./pages/connection-requests/list";

const notificationProvider: NotificationProvider = {
  open: ({ message, description, key, type, cancelMutation, undoableTimeout }) => {
    // `key` from Refine can be used as `id` in sonner
    if (type === "progress") {
      // For undoable actions, we can use a custom toast or a toast with an action.
      // Here, we'll render your custom UndoableNotification component.
      // Sonner's toast function returns the ID of the toast, which we can pass to the component.
      toast.custom(
        (toastId) => ( // sonner provides the toastId to the custom component render function
          <UndoableNotification
            message={message}
            // description={description}
            cancelMutation={cancelMutation}
          // undoableTimeout={undoableTimeout}
          />
        ),
        {
          id: key,
          duration: undoableTimeout || Infinity, // Keep it open longer or indefinitely
        },
      );
    } else if (type === "success") {
      toast.success(message, {
        id: key,
        description: description,
        duration: 5000, // Adjust duration as needed
      });
    } else if (type === "error") {
      toast.error(message, {
        id: key,
        description: description,
        duration: 5000, // Adjust duration as needed
      });
    } else {
      // Default type (info, warning, etc.)
      toast(message, {
        id: key,
        description: description,
        duration: 5000, // Adjust duration as needed
      });
    }
  },
  close: (key) => {
    if (key) { // Ensure key is provided before attempting to dismiss
      toast.dismiss(key);
    }
  },
};

function App() {

  const i18nProvider: I18nProvider = {
    translate: (key: string, options?: any) => i18n.t(key, options) as string,
    changeLocale: (lang: string) => i18n.changeLanguage(lang),
    getLocale: () => i18n.language,
  };
  return (
    <BrowserRouter>
      {/* <GitHubBanner /> */}
      <RefineKbarProvider>
        <Refine
          i18nProvider={i18nProvider}
          dataProvider={apolloDataProvider}
          routerProvider={routerBindings}
          authProvider={authProvider}
          notificationProvider={notificationProvider}
          resources={[
            { name: "dashboard", list: "/", meta: { label: "Dashboard", icon: <IconDashboard size={20} /> } },
            {
              name: "users",
              list: "/users",
              create: "/users/create",
              edit: "/users/:id/edit",
              show: "/users/:id",
              meta: { label: "Users", icon: <IconUser size={20} /> }
            },
            {
              name: "admins",
              list: "/admins",
              create: "/admins/create",
              edit: "/admins/:id/edit",
              show: "/admins/:id",
              meta: { label: "Administrators", icon: <IconUserStar size={20} /> }
            },
            {
              name: "admin_posts",
              list: "/posts",
              show: "/posts/:id",
              meta: { label: "Posts", icon: <IconArticle size={20} /> }
            },
            {
              name: "admin_groups",
              list: "/groups",
              show: "/groups/:id",
              meta: { label: "Groups", icon: <IconUsersGroup size={20} /> }
            },
            {
              name: "admin_notifications",
              list: "/notifications",
              meta: { label: "Notifications", icon: <IconBell size={20} /> }
            },
            {
              name: "admin_connection_requests",
              list: "/connection-requests",
              meta: { label: "Connection Requests", icon: <IconLink size={20} /> }
            },
          ]}
          options={{
            syncWithLocation: true,
            warnWhenUnsavedChanges: true,
            useNewQueryKeys: true,
            projectId: "uZV61H-6OBRI5-gsduBb",
          }}
        >
          <Routes>
            {/* <Route index element={<WelcomePage />} /> */}
            <Route
              element={
                <Authenticated
                  key="authenticated-routes"
                  fallback={<CatchAllNavigate to="/login" />}
                >
                  <Layout> {/* Your main application layout */}
                    <Outlet /> {/* Nested routes will render here */}
                  </Layout>
                </Authenticated>
              }
            >
              {/* <Route index element={<NavigateToResource resource="dashboard" />} /> */}
              <Route index path="/" element={<DashboardPage />} />
              <Route path="/users" element={<UserListPage />} />
              <Route path="/users/create" element={<UserCreatePage />} />
              <Route path="/users/:id/edit" element={<UserEditPage />} />
              <Route path="/users/:id" element={<UserShowPage />} />
              <Route path="/admins" element={<AdminListPage />} />
              <Route path="/admins/create" element={<AdminCreatePage />} />
              <Route path="/admins/:id/edit" element={<AdminEditPage />} />
              <Route path="/posts" element={<PostListPage />} />
              <Route path="/posts/:id" element={<PostShowPage />} />
              <Route path="/groups" element={<GroupListPage />} />
              <Route path="/groups/:id" element={<GroupShowPage />} />
              <Route path="/notifications" element={<NotificationListPage />} />
              <Route path="/connection-requests" element={<ConnectionRequestListPage />} />
            </Route>

            <Route
              element={
                <Authenticated key="auth-pages" fallback={<Outlet />}>
                  <NavigateToResource resource="dashboard" /> {/* If authenticated, redirect from /login to dashboard */}
                </Authenticated>
              }
            >
              <Route path="/login" element={<Login />} />
            </Route>
          </Routes>
          <RefineKbar />
          <UnsavedChangesNotifier />
          <DocumentTitleHandler />
          {/* <ToastContainer /> */}
          <Toaster position="top-right" richColors /> {/* Add Sonner's Toaster component */}
        </Refine>
        {/* <DevtoolsProvider> */}
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
