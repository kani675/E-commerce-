import React, { createContext, useContext, useState, useEffect } from 'react';
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('ecom_user');
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const login  = (u) => { localStorage.setItem('ecom_user', JSON.stringify(u)); setUser(u); };
  const logout = ()  => { localStorage.removeItem('ecom_user'); setUser(null); };

  return <AuthContext.Provider value={{ user, login, logout, loading }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
