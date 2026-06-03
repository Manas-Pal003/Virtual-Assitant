// src/routes/ProtectedRoute.tsx

import { Navigate, Outlet } from "react-router-dom";
import { getAuthUser } from "../utils/auth";

export const ProtectedRoute = () => {
  const user = getAuthUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};