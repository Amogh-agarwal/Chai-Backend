import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const { data } = await api.get("/users/current-user");
      setUser(data.data);
      return data.data;
    } catch {
      setUser(null);
      return null;
    } finally { setLoading(false); }
  };

  useEffect(() => { refreshUser(); }, []);

  const logout = async () => {
    try { await api.post("/users/logout"); }
    finally { setUser(null); }
  };

  return <AuthContext.Provider value={{ user, setUser, loading, logout, refreshUser }}>
    {children}
  </AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);