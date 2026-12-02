import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Protected({ children, roles }) {
  const { currentUser } = useApp();

  if (!currentUser) return <Navigate to="/login" replace />;

  if (roles && !roles.includes(currentUser.role)) {
    if (currentUser.role === "user") return <Navigate to="/dashboard" replace />;
    if (currentUser.role === "hr") return <Navigate to="/hr" replace />;
    return <Navigate to="/manager" replace />;
  }

  return children;
}