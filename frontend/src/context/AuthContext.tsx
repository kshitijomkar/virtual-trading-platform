'use client';

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/services/api';

interface PortfolioItem {
  symbol: string;
  quantity: number;
}

// Add 'role' to the context type
interface AuthContextType {
  token: string | null;
  userEmail: string | null;
  role: string | null; // <-- ADD THIS LINE
  balance: number | null;
  portfolio: PortfolioItem[];
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
  fetchUserData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null); // <-- ADD THIS LINE
  const [balance, setBalance] = useState<number | null>(null);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const router = useRouter();

  const fetchUserData = async () => {
    const storedToken = localStorage.getItem('jwt_token');
    if (storedToken) {
      try {
        api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
        const response = await api.get('/user/profile');
        setBalance(response.data.balance);
        setPortfolio(response.data.portfolio);
        setUserEmail(response.data.email);
        setRole(response.data.role); // <-- ADD THIS LINE
      } catch (error) {
        console.error("Failed to fetch user data, logging out.", error);
        logout();
      }
    }
  };
  
  useEffect(() => {
    const storedToken = localStorage.getItem('jwt_token');
    if (storedToken) {
      setToken(storedToken);
      fetchUserData();
    }
  }, []);

  const login = async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    const { token } = response.data;
    localStorage.setItem('jwt_token', token);
    setToken(token);
    await fetchUserData();
    router.push('/dashboard');
  };

  const register = async (email: string, password: string) => {
    await api.post('/auth/register', { email, password });
    await login(email, password);
  };

  const logout = () => {
    setToken(null);
    setUserEmail(null);
    setBalance(null);
    setPortfolio([]);
    setRole(null); // <-- ADD THIS LINE
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_email');
    router.push('/login');
  };

  const isLoggedIn = !!token;

  return (
    <AuthContext.Provider value={{ token, userEmail, role, balance, portfolio, isLoggedIn, login, register, logout, fetchUserData }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};