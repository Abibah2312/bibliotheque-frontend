import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface StoredUser {
  id: number;
  name: string;
  email: string;
  password: string;
  memberSince: string;
  totalBorrowed: number;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  incrementBorrowed: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const USERS_KEY = 'bibliotech_users';
const SESSION_KEY = 'bibliotech_session';

// Load users from localStorage
const loadUsers = (): StoredUser[] => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
};

// Save users to localStorage
const saveUsers = (users: StoredUser[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// Load logged-in user session
const loadSession = (): User | null => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(loadSession);

  // Persist session on change
  useEffect(() => {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [user]);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 700));
    const users = loadUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) return { success: false, error: 'Aucun compte trouvé avec cet email.' };
    if (found.password !== password) return { success: false, error: 'Mot de passe incorrect.' };
    const { password: _p, ...safeUser } = found;
    setUser(safeUser);
    return { success: true };
  };

  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 700));
    const users = loadUsers();
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { success: false, error: 'Un compte existe déjà avec cet email.' };

    const newUser: StoredUser = {
      id: Date.now(),
      name,
      email,
      password,
      memberSince: new Date().toISOString().split('T')[0],
      totalBorrowed: 0,
    };

    saveUsers([...users, newUser]);
    const { password: _p, ...safeUser } = newUser;
    setUser(safeUser);
    return { success: true };
  };

  const logout = () => setUser(null);

  const incrementBorrowed = () => {
    if (!user) return;
    // Update in localStorage
    const users = loadUsers();
    const updated = users.map(u =>
      u.id === user.id ? { ...u, totalBorrowed: u.totalBorrowed + 1 } : u
    );
    saveUsers(updated);
    // Update session
    const newUser = { ...user, totalBorrowed: user.totalBorrowed + 1 };
    setUser(newUser);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, incrementBorrowed }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
