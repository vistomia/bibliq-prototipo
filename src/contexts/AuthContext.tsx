import React, { useState, createContext, useContext } from 'react';
import { User, MOCK_USERS, UserRole } from '../utils/mockData';
interface AuthContextType {
  currentUser: User | null;
  login: (email: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({
  children
}: {
  children: ReactNode;
}) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const login = async (email: string, role: UserRole): Promise<boolean> => {
    let targetEmail = email;
    if (email === 'client@lib.com') targetEmail = 'client@lib.com'; // Mapped to João
    if (email === 'admin@lib.com') targetEmail = 'admin@lib.com';
    if (email === 'owner@lib.com') targetEmail = 'owner@lib.com';
    let user = MOCK_USERS.find(u => u.email === targetEmail && u.role === role);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    targetEmail = 'client@lib.com'
    user = MOCK_USERS.find(u => u.email === targetEmail && u.role === role);
    if (user) {
      setCurrentUser(user);
      return true;
    }
  };
  const logout = () => {
    setCurrentUser(null);
  };
  return <AuthContext.Provider value={{
    currentUser,
    login,
    logout,
    isAuthenticated: !!currentUser
  }}>
      {children}
    </AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}