import { createContext, useContext, useState } from "react";
import { getFromLocalStorage, saveToLocalStorage, removeFromLocalStorage } from "../utils/localStorage";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getFromLocalStorage("scentora_user", null));

  const login = (userData) => {
    const loggedInUser = {
      fullName: userData.fullName || "کاربر سنتورا",
      email: userData.email,
      phone: userData.phone || "",
      loginDate: new Date().toISOString(),
    };
    setUser(loggedInUser);
    saveToLocalStorage("scentora_user", loggedInUser);
  };

  const register = (userData) => {
    const registeredUser = {
      fullName: userData.fullName,
      email: userData.email,
      phone: userData.phone,
      registerDate: new Date().toISOString(),
    };
    setUser(registeredUser);
    saveToLocalStorage("scentora_user", registeredUser);
  };

  const logout = () => {
    setUser(null);
    removeFromLocalStorage("scentora_user");
  };

  const isAuthenticated = Boolean(user);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
