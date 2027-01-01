'use client';

import { createContext, useContext, useSyncExternalStore, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser, loginUser, logout as authLogout } from '@/lib/auth/auth';
import type { User } from '@/lib/auth/auth';
import { toast } from '@/hooks/use-toast';

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function AuthProvider({ children }: AuthProviderProps) {
  const hydrated = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  return hydrated ? <ClientAuthProvider>{children}</ClientAuthProvider> : null;
}

function ClientAuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(getCurrentUser);
  const [isLoading, setIsLoading] = useState(false);
  const isAuthenticated = !!user;
  const router = useRouter();

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      const response = await loginUser(username, password);
      if (response.success && response.user) {
        setUser(response.user);
        toast({
          title: 'Success',
          description: 'You have been successfully logged in!',
        });
        return true;
      } else {
        toast({
          title: 'Error',
          description: response.error || 'Invalid username or password',
          variant: 'destructive',
        });
        return false;
      }
    } catch (error) {
      console.error('Login failed:', error);
      toast({
        title: 'Error',
        description: 'An error occurred during login. Please try again.',
        variant: 'destructive',
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authLogout();
    setUser(null);
    toast({
      title: 'Logged out',
      description: 'You have been successfully logged out.',
    });
    router.push('/login');
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
