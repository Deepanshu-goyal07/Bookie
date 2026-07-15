// Provides authentication state context
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export default function AuthProvider({ children }) {
  // Load user from localStorage if present
  const initialAuthUser = localStorage.getItem("Users");
  let parsedUser = null;
  if (initialAuthUser && initialAuthUser !== "undefined") {
    try {
      parsedUser = JSON.parse(initialAuthUser);
    } catch (error) {
      console.error("Failed to parse user from localStorage:", error);
      localStorage.removeItem("Users");
    }
  }
  const [authUser, setAuthUser] = useState(parsedUser);

  return (
    <AuthContext.Provider value={{ authUser, setAuthUser }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use Auth context
export const useAuth = () => useContext(AuthContext);