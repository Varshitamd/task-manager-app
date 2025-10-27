import { useAuth } from "../context/AuthContext";
import { useRole } from "../context/RoleContext";

export default function Topbar() {
  const { user } = useAuth();
  const { roles, currentRole, switchRole } = useRole();
  const userEmail = user?.email || localStorage.getItem("userEmail");

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login"; 
  };

  const handleRoleChange = (e) => {
    const newRole = e.target.value;
    console.log('Switching to role:', newRole); // Debug log
    if (currentRole !== newRole) {
      switchRole(newRole);
    }
  };

  return (
    <div className="flex items-center justify-between bg-white shadow px-6 py-3 border-b">
      <div className="flex items-center space-x-4">
        <h1 className="text-lg font-semibold text-gray-700">
          Task Manager Dashboard
        </h1>
        <span className="text-sm text-gray-600">
          ({userEmail})
        </span>
      </div>
      <div className="flex items-center space-x-4">
        {roles && roles.length > 0 && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Role:</span>
            <select
              value={currentRole || (roles.includes('admin') ? 'admin' : 'user')}
              onChange={handleRoleChange}
              className="p-1 border rounded bg-gray-50 text-sm capitalize"
            >
              {roles.includes('admin') ? (
                <>
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                </>
              ) : (
                <option value="user">User</option>
              )}
            </select>
          </div>
        )}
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
