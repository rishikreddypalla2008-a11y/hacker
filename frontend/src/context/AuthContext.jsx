import React, { createContext, useContext, useState, useEffect } from 'react';
import { request, setLogoutHandler } from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('aegis_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('aegis_token') || null);
  const [isLoading, setIsLoading] = useState(false);

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('aegis_user');
    localStorage.removeItem('aegis_token');
  };

  useEffect(() => {
    setLogoutHandler(logout);
  }, []);

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const data = await request({
        method: 'post',
        url: '/auth/login',
        data: { email, password },
      });
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('aegis_user', JSON.stringify(data.user));
      localStorage.setItem('aegis_token', data.token);
      return data.user;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name, email, password, role = 'employee') => {
    setIsLoading(true);
    try {
      const data = await request({
        method: 'post',
        url: '/auth/register',
        data: { name, email, password, role },
      });
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('aegis_user', JSON.stringify(data.user));
      localStorage.setItem('aegis_token', data.token);
      return data.user;
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    user,
    token,
    role: user?.role || 'employee',
    isAuthenticated: !!token && !!user,
    isLoading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
