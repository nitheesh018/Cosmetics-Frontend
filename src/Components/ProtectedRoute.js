// src/Components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

// Usage: 
// <ProtectedRoute> <UserComponent /> </ProtectedRoute>
// <ProtectedRoute requiredRole="ADMIN"> <AdminComponent /> </ProtectedRoute>

const ProtectedRoute = ({ children, requiredRole }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  // ⛔ Not logged in
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // ⛔ Logged in, but role mismatch
  if (requiredRole && user.role?.toLowerCase() !== requiredRole.toLowerCase()) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
