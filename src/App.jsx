import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Login from "./paages/Login";
import Tasks from "./paages/Tasks";
import InProgress from "./paages/InProgress";
import Completed from "./paages/Completed";
import Todo from "./paages/Todo";
import ProtectedRoute from "./components/ProtectedRoute";
import Signup from "./paages/Signup";
import DashboardNavigator from "./components/DashboardNavigator";

export default function App() {
  const role = localStorage.getItem("userRole");

  return (
      <div className="flex h-screen">
        {role && <Sidebar />}
        <div className="flex-1 flex flex-col">
          {role && <Topbar />}
          <main className="flex-1 overflow-y-auto bg-gray-50">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardNavigator />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/tasks"
                element={
                  <ProtectedRoute>
                    <Tasks />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/in-progress"
                element={
                  <ProtectedRoute>
                    <InProgress />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/completed"
                element={
                  <ProtectedRoute>
                    <Completed />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/todo"
                element={
                  <ProtectedRoute>
                    <Todo />
                  </ProtectedRoute>
                }
              />

              {/* Catch-all route for unmatched paths */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </main>
        </div>
      </div>
  );
}