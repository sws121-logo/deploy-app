import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (githubCode?: string) => Promise<void>;
  logout: () => void;
  connectGitHub: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem('deployfast_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Handle GitHub OAuth callback
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    if (code && !user) {
      login(code);
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const login = async (githubCode?: string) => {
    try {
      // Simulate GitHub OAuth flow with realistic user data
      const mockUser: User = {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=2',
        githubUsername: 'johndoe'
      };
      
      // Save user to localStorage for persistence
      localStorage.setItem('deployfast_user', JSON.stringify(mockUser));
      setUser(mockUser);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const logout = () => {
    localStorage.removeItem('deployfast_user');
    setUser(null);
  };

  const connectGitHub = () => {
    // For demo purposes, directly authenticate instead of redirecting
    // In a real app, this would redirect to GitHub OAuth
    login();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        connectGitHub,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};