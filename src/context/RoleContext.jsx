import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const RoleContext = createContext({
  roles: [],
  currentRole: null,
  switchRole: () => {},
});

export const RoleProvider = ({ children }) => {
  const { user } = useAuth() || {};
  const [roles, setRoles] = useState([]);
  const [currentRole, setCurrentRole] = useState(() => {
    // Initialize with stored role or default to admin if available
    const stored = localStorage.getItem("currentRole");
    const storedRoles = localStorage.getItem("userRole");
    if (storedRoles) {
      const parsedRoles = JSON.parse(storedRoles);
      if (Array.isArray(parsedRoles) && parsedRoles.includes('admin')) {
        return stored || 'admin';
      }
    }
    return stored || 'user';
  });

  useEffect(() => {
    try {
      // First get the user's actual roles from their login data
      const actualUserRoles = user?.roles || [];
      console.log('User roles from auth:', actualUserRoles); // Debug log
      
      // Handle both array and string role formats
      const hasAdminAccess = typeof actualUserRoles === 'string' 
        ? actualUserRoles === 'admin'
        : Array.isArray(actualUserRoles) && actualUserRoles.includes('admin');

      // Initialize role array based on actual user permissions
      let roleArray = hasAdminAccess ? ['admin', 'user'] : ['user'];
      console.log('Calculated role array:', roleArray); // Debug log

      // Get stored role preference but validate against actual permissions
      const storedCurrentRole = localStorage.getItem("currentRole");
      console.log('Stored current role:', storedCurrentRole); // Debug log
      
      // Force admin role if user has admin access and no valid role is stored
      if (hasAdminAccess && (!storedCurrentRole || storedCurrentRole === 'user')) {
        localStorage.setItem("currentRole", "admin");
      } else if (storedCurrentRole === 'admin' && !hasAdminAccess) {
        // Reset to user role if admin access is not authorized
        localStorage.setItem("currentRole", "user");
      }

      // Update roles in state and localStorage
      setRoles(roleArray);
      localStorage.setItem("userRole", JSON.stringify(roleArray));

      // Set current role (prefer admin if available)
      const savedCurrentRole = localStorage.getItem("currentRole");
      console.log('Saved current role:', savedCurrentRole); // Debug log
      
      // If user has admin access, prefer admin role
      const defaultRole = hasAdminAccess ? "admin" : "user";
      const initialRole = (savedCurrentRole && roleArray.includes(savedCurrentRole)) 
        ? savedCurrentRole 
        : defaultRole;

      console.log('Setting initial role to:', initialRole); // Debug log
      setCurrentRole(initialRole);
      localStorage.setItem("currentRole", initialRole);

    } catch (error) {
      console.error("Error setting up roles:", error);
      // Set default role as fallback
      const defaultRoles = ["user"];
      setRoles(defaultRoles);
      setCurrentRole("user");
      localStorage.setItem("userRole", JSON.stringify(defaultRoles));
      localStorage.setItem("currentRole", "user");
    }
  }, [user]);

  const switchRole = (newRole) => {
    // Get the original roles assigned to the user during login
    const originalRoles = user?.roles || [];
    const hasAdminAccess = Array.isArray(originalRoles) 
      ? originalRoles.includes('admin') 
      : originalRoles === 'admin';

    // Only allow switching to admin if user actually has admin role
    if (newRole === 'admin' && !hasAdminAccess) {
      console.warn('Unauthorized attempt to switch to admin role');
      return;
    }

    // Allow the role switch only if it's a valid role for this user
    if (roles.includes(newRole) && 
        (newRole === 'user' || hasAdminAccess)) {
      setCurrentRole(newRole);
      localStorage.setItem("currentRole", newRole);
      // Force a page refresh to update all components
      window.location.reload();
    }
  };

  return (
    <RoleContext.Provider value={{ roles, currentRole, switchRole }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error("useRole must be used within a RoleProvider");
  }
  return context;
};
