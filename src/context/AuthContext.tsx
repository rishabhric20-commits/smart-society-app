import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';
import rishabhAvatar from '../assets/images/rishabh_owner_avatar_1786162509285.jpg';

interface AuthContextType {
  currentUser: User;
  switchRole: (role: Role) => void;
  loginAs: (user: User) => void;
  logout: () => void;
  availableUsers: User[];
  unreadNotificationsCount: number;
  refreshNotifications: () => void;
}

const DEFAULT_USERS: User[] = [
  {
    id: 'usr_resident_1',
    name: 'Rishabh Yadav',
    email: 'owner@smartsociety.com',
    phone: '+91 70077 67076',
    role: 'RESIDENT',
    tower: 'Tower A',
    flatNo: 'Penthouse A-101',
    avatarUrl: rishabhAvatar
  },
  {
    id: 'usr_admin',
    name: 'Rishabh Yadav (Society Owner & Admin)',
    email: 'admin@smartsociety.com',
    phone: '+91 70077 67076',
    role: 'ADMIN',
    avatarUrl: rishabhAvatar
  },
  {
    id: 'usr_security',
    name: 'Gate 1 Security Officer',
    email: 'security@smartsociety.com',
    phone: '+91 98999 00112',
    role: 'SECURITY',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'usr_staff_1',
    name: 'Vikram Sharma (Electrician & Plumber)',
    email: 'staff@smartsociety.com',
    phone: '+91 98777 66554',
    role: 'STAFF',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80'
  }
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(DEFAULT_USERS[0]);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState<number>(2);

  const switchRole = (role: Role) => {
    const userForRole = DEFAULT_USERS.find(u => u.role === role) || DEFAULT_USERS[0];
    setCurrentUser(userForRole);
  };

  const loginAs = (user: User) => {
    setCurrentUser(user);
  };

  const logout = () => {
    setCurrentUser(DEFAULT_USERS[0]);
  };

  const refreshNotifications = async () => {
    try {
      const res = await fetch('/api/notifications');
      if (res.ok) {
        const data = await res.json();
        const unread = data.filter((n: any) => !n.read).length;
        setUnreadNotificationsCount(unread);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    refreshNotifications();
  }, [currentUser]);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        switchRole,
        loginAs,
        logout,
        availableUsers: DEFAULT_USERS,
        unreadNotificationsCount,
        refreshNotifications
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
