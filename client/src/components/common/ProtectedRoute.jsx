import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If roles are specified, check case-insensitively
  if (allowedRoles && allowedRoles.length > 0) {
    const userRole = user?.role?.toUpperCase();
    const hasRole = allowedRoles.some(role => role.toUpperCase() === userRole);
    if (!hasRole) {
      return <Navigate to="/found-items" replace />;
    }
  }

  return children;
}

export default ProtectedRoute;