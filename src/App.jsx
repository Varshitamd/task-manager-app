import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { TaskProvider } from "./context/TaskContext";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Login from "./paages/Login";
import Dashboard from "./paages/Dashboard";
import Tasks from "./paages/Tasks";
import InProgress from "./paages/InProgress";
import Completed from "./paages/completed";
import Todo from "./paages/Todo";
import ProtectedRoute from "./components/ProtectedRoute";

// ✅ Correct imports for all pages

export default function App() {
  const role = localStorage.getItem("userRole");

  return (

      <TaskProvider>
        <div className="flex h-screen">
          {/* Sidebar only when logged in */}
          {role && <Sidebar />}

          <div className="flex-1 flex flex-col">
            {/* Topbar only when logged in */}
            {role && <Topbar />}

            <main className="flex-1 overflow-y-auto bg-gray-50">
              <Routes>
                {/* Public route */}
                <Route path="/" element={<Login />} />

                {/* Protected routes */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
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
              </Routes>
            </main>
          </div>
        </div>
      </TaskProvider>

  );
}
