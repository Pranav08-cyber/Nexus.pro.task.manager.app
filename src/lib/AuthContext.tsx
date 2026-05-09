import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  createProfile: (name: string, avatar: string) => void;
  completeOnboarding: (data: Partial<User>) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load local profile
    const savedUser = localStorage.getItem('nexus_profile');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const createProfile = (name: string, avatar: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: 'local@nexus.pro',
      fullName: name,
      avatar: avatar,
      isOnboarded: true, // Mark as onboarded immediately after profile creation
      createdAt: Date.now(),
    };
    setUser(newUser);
    localStorage.setItem('nexus_profile', JSON.stringify(newUser));
  };

  const completeOnboarding = (data: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...data, isOnboarded: true };
    setUser(updatedUser);
    localStorage.setItem('nexus_profile', JSON.stringify(updatedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nexus_profile');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, createProfile, completeOnboarding, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
