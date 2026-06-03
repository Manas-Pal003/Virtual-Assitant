// src/routes/Route.admin.tsx
import { lazy, Suspense } from "react";
import { type RouteObject } from "react-router-dom";
import { RoleBasedRoute } from "./RoleBasedRoute";
import { ProtectedRoute } from "./ProtectedRoute";

const SuspenseLoader = () => (
  <div className="flex h-[50vh] w-full items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
  </div>
);

const withSuspense = (Component: React.ReactNode) => {
  return <Suspense fallback={<SuspenseLoader />}>{Component}</Suspense>;
};

const AdminDashboard = lazy(() => import("../Pages/admin/AdminDashboard"));
const Users = lazy(() => import("../Pages/admin/Users"));
const UsageReports = lazy(() => import("../Pages/admin/UsageReports"));

export const adminRoutes: RouteObject = {
  path: "admin",
  element: <ProtectedRoute />,
  children: [
    {
      element: <RoleBasedRoute allowedRoles={["Admin"]} />,
      children: [
        {
          path: "dashboard",
          element: withSuspense(<AdminDashboard />),
        },
        {
          path: "users",
          element: withSuspense(<Users />),
        },
        {
          path: "usage-reports",
          element: withSuspense(<UsageReports />),
        },
      ],
    },
  ],
};
