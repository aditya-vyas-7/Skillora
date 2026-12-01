import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  role: Role;
  isLoading: boolean;
  switchRole: (role: Role) => Promise<void>;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const defaultLearner: User = {
  id: 'usr_learner',
  name: 'Aditya Sen',
  email: 'aditya@example.com',
  role: 'learner',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  title: 'Software Developer & Lifelong Learner',
  location: 'Bengaluru, India',
  learningStreak: 7,
  enrolledCourses: ['crs_nextjs_ai', 'crs_tax_wealth'],
  wishlist: ['crs_workplace_etiquette', 'crs_react19_microfrontends'],
};

const AuthContext = createContext<AuthContextType>({
  user: defaultLearner,
  role: 'learner',
  isLoading: false,
  switchRole: async () => {},
  login: async () => true,
  logout: async () => {},
  refreshUser: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(defaultLearner);
  const [role, setRole] = useState<Role>('learner');
  const [isLoading, setIsLoading] = useState(false);

  const refreshUser = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
          setRole(data.user.role);
        }
      }
    } catch (e) {
      console.warn('Backend /api/auth/me unreachable, using local session state:', e);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const switchRole = async (newRole: Role) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/switch-role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole }),
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setRole(data.user.role);
      } else {
        // Fallback local switch
        setRole(newRole);
        if (newRole === 'creator') {
          setUser({
            id: 'usr_creator',
            name: 'Aarav Sharma',
            email: 'aarav@creator.skillora.in',
            role: 'creator',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
            title: 'Lead Architect & Tech Creator',
            location: 'Bengaluru, India',
            totalStudents: 4280,
            averageRating: 4.88,
          });
        } else if (newRole === 'admin') {
          setUser({
            id: 'usr_admin',
            name: 'Skillora Operations Admin',
            email: 'admin@skillora.in',
            role: 'admin',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=250&q=80',
            title: 'Head of Quality & Marketplace Integrity',
            location: 'New Delhi, India',
          });
        } else {
          setUser(defaultLearner);
        }
      }
    } catch (e) {
      setRole(newRole);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, pass: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setRole(data.user.role);
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {}
    setUser(defaultLearner);
    setRole('learner');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isLoading,
        switchRole,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
