import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const role = localStorage.getItem("userRole");

  if (role) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default PublicRoute;
