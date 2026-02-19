// AuthContext — Global authentication state with session timeout
import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { AuthService, type User } from '@/services/AuthService';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  signup: (user: User) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<{ success: boolean }>;
  hasRole: (roles: User['role'][]) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

const INACTIVITY_TIMEOUT = 30 * 60 * 1000; // 30 minutes

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => AuthService.getCurrentUser());
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isAuthenticated = !!user && AuthService.isAuthenticated();

  const resetInactivityTimer = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (user) {
      AuthService.refreshActivity();
      timeoutRef.current = setTimeout(() => {
        AuthService.logout();
        setUser(null);
      }, INACTIVITY_TIMEOUT);
    }
  }, [user]);

  // Track user activity for session timeout
  useEffect(() => {
    if (!user) return;

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    const handler = () => resetInactivityTimer();

    events.forEach(e => window.addEventListener(e, handler, { passive: true }));
    resetInactivityTimer();

    return () => {
      events.forEach(e => window.removeEventListener(e, handler));
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [user, resetInactivityTimer]);

  // Check session on mount
  useEffect(() => {
    if (!AuthService.isAuthenticated()) {
      setUser(null);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const result = await AuthService.login(email, password);
    if (result.success && result.user) {
      setUser(result.user);
    }
    return { success: result.success, message: result.message };
  };

  const signup = async (userData: User) => {
    const result = await AuthService.signup(userData);
    if (result.success) {
      AuthService.setCurrentUser(userData);
      setUser(userData);
    }
    return result;
  };

  const logout = () => {
    AuthService.logout();
    setUser(null);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const updateProfile = async (updates: Partial<User>) => {
    const result = await AuthService.updateProfile(updates);
    if (result.success) {
      setUser(AuthService.getCurrentUser());
    }
    return result;
  };

  const hasRole = (roles: User['role'][]) => {
    return user ? roles.includes(user.role) : false;
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout, updateProfile, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
};
