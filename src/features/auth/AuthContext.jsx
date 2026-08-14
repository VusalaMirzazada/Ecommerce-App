import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();
const TOKEN_LIFETIME_MS = 30 * 60 * 1000;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");
    const expiresAt = localStorage.getItem("tokenExpiresAt");

    if (savedUser && savedToken) {
      if (Date.now() < Number(expiresAt)) {
        setUser(JSON.parse(savedUser));
    } else {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("tokenExpiresAt");
      }
    }

    setLoading(false);
  }, []);

  function login(email, password) {

    const fakeToken = "mock-token-" + Date.now();
    const userData = { email };
    const expiresAt = Date.now() + TOKEN_LIFETIME_MS;

    localStorage.setItem("token", fakeToken);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("tokenExpiresAt", String(expiresAt));

    setUser(userData);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("tokenExpiresAt");
    setUser(null);
  }

  function isTokenValid() {
    const expiresAt = localStorage.getItem("tokenExpiresAt");
    if (!expiresAt) return false;
    return Date.now() < Number(expiresAt);
  }

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    logout,
    isTokenValid,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}