import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const AUTH_SESSION_KEY = "loop-authenticated";

function readSession() {
  try {
    return sessionStorage.getItem(AUTH_SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(readSession);

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Call after successful login.
  function markAuthenticated() {
    try {
      sessionStorage.setItem(AUTH_SESSION_KEY, "true");
    } catch (error) {
      console.error("Unable to save authentication state:", error);
    }

    setIsAuthenticated(true);
  }

  // Frontend-only logout. No backend API request.
  function signOut() {
    setIsLoggingOut(true);

    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);

      // Remove the selected profile from frontend storage.
      localStorage.removeItem("activeProfile");
    } catch (error) {
      console.error("Unable to clear frontend session:", error);
    } finally {
      setIsAuthenticated(false);
      setIsLoggingOut(false);
    }

    return { serverLogoutSucceeded: false };
  }

  const value = useMemo(
    () => ({
      isAuthenticated,
      isLoggingOut,
      markAuthenticated,
      signOut,
    }),
    [isAuthenticated, isLoggingOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
