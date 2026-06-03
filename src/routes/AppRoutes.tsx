import { lazy, Suspense } from "react";
import {
  type RouteObject,
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute";
import { adminRoutes } from "./Route.admin";
import { RoleBasedRoute } from "./RoleBasedRoute";


// Loading fallback
const SuspenseLoader = () => (
  <div className="flex h-[50vh] w-full items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
  </div>
);

// Lazy imports
const Login = lazy(() => import("../Pages/auth/Login"));
const Register = lazy(() => import("../Pages/auth/Register"));
const Unauthorized = lazy(() => import("../Pages/Unauthorized"));
const NotFound = lazy(() => import("../Pages/NotFound"));
const Dashboard = lazy(() => import("../Pages/users/Dashboard"));
const Tasks = lazy(() => import("../Pages/users/Tasks"));
const Chat = lazy(() => import("../Pages/users/Chat"));
const Files = lazy(() => import("../Pages/users/Files"));
const Notes = lazy(() => import("../Pages/users/Notes"));
const Settings = lazy(() => import("../Pages/users/Settings"));

export type AppRoute = RouteObject & {
  label?: string;
  icon?: string;
  children?: AppRoute[];
};

// Reusable suspense wrapper
const withSuspense = (Component: React.ReactNode) => {
  return <Suspense fallback={<SuspenseLoader />}>{Component}</Suspense>;
};

export const authRoutes: AppRoute = {
  path: "/",
  children: [
    {
      index: true,
      element: <Navigate to="/login" replace />,
    },
    {
      path: "login",
      element: withSuspense(<Login />),
    },
    {
      path: "register",
      element: withSuspense(<Register />),
    },
  ],
};

const DashboardLayout = lazy(() => import("../components/layout/DashboardLayout"));

export const routes: RouteObject[] = [
  authRoutes,
  {
    path: "dashboard",
    element: <ProtectedRoute />,
    children: [
      {
        element: <RoleBasedRoute allowedRoles={["User", "Admin"]} />,
        children: [
          {
            path: "",
            element: withSuspense(<DashboardLayout />),
            children: [
              {
                index: true,
                element: withSuspense(<Dashboard />),
              },
              {
                path: "chat",
                element: withSuspense(<Chat />),
              },
              {
                path: "tasks",
                element: withSuspense(<Tasks />),
              },
              {
                path: "notes",
                element: withSuspense(<Notes />),
              },
              {
                path: "files",
                element: withSuspense(<Files />),
              },
              {
                path: "settings",
                element: withSuspense(<Settings />),
              },
            ],
          },
        ],
      },
    ],
  },
  adminRoutes,
  {
    path: "unauthorized",
    element: withSuspense(<Unauthorized />),
  },
  // 404 Not Found Route
  {
    path: "*",
    element: withSuspense(<NotFound />),
  },
];

export const router = createBrowserRouter(routes);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};