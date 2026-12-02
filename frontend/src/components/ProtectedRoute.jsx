import { Navigate, useLocation } from "react-router-dom";
import { PRIVILEGED_ROLES } from "../constants/auth";
import { useAuth } from "../context/useAuth";

export default function ProtectedRoute({ children, roles = PRIVILEGED_ROLES }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
