import React from "react";
import { Navigate } from "react-router-dom";


function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  // Optionally, you can decode JWT to check isAdmin field
  // For now, just check if token exists
  if (!token) {
    return <Navigate to="/login" />;
  }
  return children;
}

export default AdminRoute;