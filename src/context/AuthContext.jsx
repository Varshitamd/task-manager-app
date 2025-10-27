import React, { createContext, useContext, useState, useEffect } from "react";
import { getUser, setUser as saveUserToStorage, clearUser } from "../api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(null);
  const [token, setToken] = useState(null);

  // On app load — pull from localStorage
  useEffect(() => {
    const storedUser = getUser();
    if (storedUser) {
      setUserState(storedUser);
      setToken(localStorage.getItem("token"));
    }
  }, []);

  // 🔐 Login function — saves to localStorage & updates state
  const login = (userData, token) => {
    saveUserToStorage(userData, token); // saves both
    setUserState(userData);
    setToken(token);
  };

  // 🚪 Logout function — clears everything
  const logout = () => {
    clearUser();
    setUserState(null);
    setToken(null);
  };

  // 📢 Roles helper
  const hasRole = (role) => {
    return user?.roles?.includes(role);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
