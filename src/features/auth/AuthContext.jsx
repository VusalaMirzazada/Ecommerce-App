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

  useEffect(() => {
  if (!user) return;

  const expiresAt = Number(localStorage.getItem("tokenExpiresAt"));
  const timeLeft = expiresAt - Date.now();

  if (timeLeft <= 0) {
    logout();
    return;
  }

  const timerId = setTimeout(() => {
    logout();
  }, timeLeft);

  return () => clearTimeout(timerId);
}, [user]);

const MOCK_USER = { email: "test@test.com", password: "123456" };

function login(email, password) {
  if (email !== MOCK_USER.email || password !== MOCK_USER.password) {
    return { success: false, error: "Email və ya şifrə səhvdir" };
  }

  const fakeToken = "mock-token-" + Date.now();
  const userData = { email };
  const expiresAt = Date.now() + TOKEN_LIFETIME_MS;

  localStorage.setItem("token", fakeToken);
  localStorage.setItem("user", JSON.stringify(userData));
  localStorage.setItem("tokenExpiresAt", String(expiresAt));

  setUser(userData);
  return { success: true };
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