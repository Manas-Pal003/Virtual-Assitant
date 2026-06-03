// src/routes/RoleBasedRoute.tsx

import { Navigate, Outlet } from "react-router-dom";
import { getAuthUser, type UserRole } from "../utils/auth";

type RoleBasedRouteProps = {
  allowedRoles: UserRole[];
};

export const RoleBasedRoute = ({ allowedRoles }: RoleBasedRouteProps) => {
  const user = getAuthUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};