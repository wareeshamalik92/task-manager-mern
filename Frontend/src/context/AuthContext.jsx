import { createContext, useContext, useState } from "react";
import axiosClient from "../api/axiosClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("tm_user")) || null,
  );
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await axiosClient.post("/auth/login", {
        email,
        password,
      });
      setUser(data);
      localStorage.setItem("tm_user", JSON.stringify(data));
      localStorage.setItem("tm_token", data.token);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const { data } = await axiosClient.post("/auth/register", {
        name,
        email,
        password,
      });
      setUser(data);
      localStorage.setItem("tm_user", JSON.stringify(data));
      localStorage.setItem("tm_token", data.token);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("tm_user");
    localStorage.removeItem("tm_token");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
