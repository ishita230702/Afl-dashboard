import { Navigate, useLocation } from "react-router-dom";
import { getSession, type Role } from "./session";

export default function RequireRole({
  roles,
  children,
}: {
  roles: Role[];
  children: JSX.Element;
}) {
  const { role } = getSession();
  const location = useLocation();
  if (!roles.includes(role)) {
    return <Navigate to="/not-authorized" state={{ from: location }} replace />;
  }
  return children;
}
