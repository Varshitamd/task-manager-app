const API_BASE = "http://localhost:5000/api";

// ---------------------------
// Task Management APIs
// ---------------------------
export async function fetchTasks() {
  const res = await fetch(`${API_BASE}/tasks`);
  return res.json();
}

export async function createTask(task) {
  const res = await fetch(`${API_BASE}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return res.json();
}

export async function updateTaskStatus(id, status) {
  const res = await fetch(`${API_BASE}/tasks/${id}/status`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return res.json();
}

export async function updateTask(id, data) {
  const res = await fetch(`${API_BASE}/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteTask(id) {
  const res = await fetch(`${API_BASE}/tasks/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// ---------------------------
// Auth LocalStorage Utilities
// ---------------------------

// Save user + token
export function setUser(user, token) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
  // Also store roles separately for backward compatibility
  if (user?.roles) {
    localStorage.setItem("userRole", JSON.stringify(user.roles));
  }
}

// Get full user object
export function getUser() {
  const raw = localStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
}

// Get token
export function getToken() {
  return localStorage.getItem("token");
}

// Clear login session
export function clearUser() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

// Get roles from stored user
export function getUserRoles() {
  const user = getUser();
  return user?.roles || [];
}

// Get user role (for backward compatibility)
export function getUserRole() {
  const user = getUser();
  return user?.roles || [];
}