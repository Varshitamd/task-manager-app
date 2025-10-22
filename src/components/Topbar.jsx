import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    
    // Force full reload to reset app state
    window.location.href = "/login"; 
  };

  const role = localStorage.getItem("userRole");

  return (
    <div className="flex items-center justify-between bg-white shadow px-6 py-3 border-b">
      <h1 className="text-lg font-semibold text-gray-700">
        Task Manager Dashboard
      </h1>
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-600 capitalize">
          {role === "admin" ? "Admin" : "User"}
        </span>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-4 py-1.5 rounded-md transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
