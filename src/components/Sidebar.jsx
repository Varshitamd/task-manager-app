import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CheckSquare,
  ClipboardList,
  Loader,
  ListTodo,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/");
  };

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Tasks", icon: ClipboardList, path: "/tasks" },
    { name: "In Progress", icon: Loader, path: "/in-progress" },
    { name: "Completed", icon: CheckSquare, path: "/completed" },
    { name: "Todo", icon: ListTodo, path: "/todo" },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-blue-700 to-blue-800 text-white flex flex-col shadow-lg">
      {/* Logo / Header */}
      <div className="px-6 py-4 text-2xl font-bold border-b border-blue-600">
        NAVIS HR
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-blue-600 shadow-md"
                    : "hover:bg-blue-600/60 hover:pl-4"
                }`
              }
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="border-t border-blue-600 p-4">
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 text-sm font-medium text-red-200 hover:text-white transition-colors"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
