import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const clearError = () => setAuthError("");

  const register = async ({ fullname, email, password, confirmpassword }) => {
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await api.post("/auth/register", {
        fullname,
        email,
        password,
        confirmpassword,
      });
      const { token: newToken, userId } = res.data;
      setToken(newToken);
      setUser({ id: userId, fullname, email });
      return true;
    } catch (err) {
      const msg =
        err?.response?.data?.extraDetails ||
        err?.response?.data?.msg ||
        err?.response?.data?.message ||
        "Registration failed. Please try again.";
      setAuthError(msg);
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const login = async ({ email, password }) => {
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await api.post("/auth/login", { email, password });
      const { token: newToken, userId } = res.data;
      setToken(newToken);
      setUser((prev) => ({
        id: userId,
        fullname: prev?.email === email ? prev.fullname : email.split("@")[0],
        email,
      }));
      return true;
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.messsage ||
        err?.response?.data?.msg ||
        "Invalid email or password.";
      setAuthError(msg);
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: !!token,
        authError,
        authLoading,
        register,
        login,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
