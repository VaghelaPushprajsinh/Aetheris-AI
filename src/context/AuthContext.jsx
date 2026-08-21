import React, { createContext, useContext, useState, useEffect } from 'react';
import { ApiService } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('aetheris_user');
    return saved ? JSON.parse(saved) : {
      id: 'usr_guest',
      name: 'Pushpraj Vaghela',
      email: 'pushpraj@aetheris.ai',
      role: 'admin',
      isGuest: false,
      tier: 'Pro AI Explorer',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    };
  });

  const [usage, setUsage] = useState({
    messagesUsed: 42,
    messagesLimit: 1000,
    filesUploaded: 5,
    filesLimit: 100,
    agentTasks: 8,
    agentLimit: 50,
    searches: 14,
    searchesLimit: 200,
    remainingTokens: 871550
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pricingModalOpen, setPricingModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup' | 'forgot'

  useEffect(() => {
    localStorage.setItem('aetheris_user', JSON.stringify(user));
  }, [user]);

  const login = (email, password) => {
    const newUser = {
      id: `usr_${Date.now()}`,
      name: email.split('@')[0],
      email,
      role: 'user',
      isGuest: false,
      tier: 'Pro AI Explorer',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    };
    setUser(newUser);
    setAuthModalOpen(false);
  };

  const logout = () => {
    setUser({
      id: 'usr_guest',
      name: 'Guest Explorer',
      email: 'guest@aetheris.ai',
      role: 'guest',
      isGuest: true,
      tier: 'Free Tier',
      avatarUrl: ''
    });
  };

  const updateProfile = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  return (
    <AuthContext.Provider value={{
      user,
      usage,
      login,
      logout,
      updateProfile,
      authModalOpen,
      setAuthModalOpen,
      authMode,
      setAuthMode,
      pricingModalOpen,
      setPricingModalOpen
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
