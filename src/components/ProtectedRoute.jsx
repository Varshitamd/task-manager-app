import { Navigate } from "react-router-dom";

 const  ProtectedRoute = ({ children }) => {
  const role = localStorage.getItem("userRole");

  if (!role) {
    // If no user is logged in, redirect to login page
    return <Navigate to="/" replace />;
  }

  // If logged in, render the children (dashboard, tasks, etc.)
  return children;
}

export default ProtectedRoute;