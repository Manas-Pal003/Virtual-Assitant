import { lazy, Suspense } from "react";
import {
  type RouteObject,
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

// Loading fallback
const SuspenseLoader = () => (
  <div className="flex h-[50vh] w-full items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
  </div>
);

// Lazy imports
const Login = lazy(() => import("../Pages/auth/Login"));
const Register = lazy(() => import("../Pages/auth/Register"));
const NotFound = lazy(() => import("../Pages/NotFound"));
const Dashboard = lazy(() => import("../Pages/dashboard/Dashboard"));
const Tasks = lazy(() => import("../Pages/dashboard/Tasks"));
const Chat = lazy(() => import("../Pages/dashboard/Chat"));
const Files = lazy(() => import("../Pages/dashboard/Files"));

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

export const routes: RouteObject[] = [
  authRoutes,
  {
  path: "dashboard",
  element: withSuspense(<Dashboard />),
},
{
  path: "dashboard/chat",
  element: withSuspense(<Chat />),
},
{
  path: "dashboard/tasks",
  element: withSuspense(<Tasks />),
},
{
  path: "dashboard/files",
  element: withSuspense(<Files />),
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