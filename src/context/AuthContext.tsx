import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

export interface RegisterPayload {
  fullName: string;
  email: string;
  mobileNumber: string;
  bankName: string;
  accountNumber: string;
  upiId?: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  registerAccount: (payload: RegisterPayload) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateKyc: (status: 'verified' | 'pending' | 'unverified') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SEED_ACCOUNTS = [
  {
    id: 'usr-9012',
    email: 'migrant.worker@remitfair.io',
    password: 'password123',
    fullName: 'Arjun Sharma',
    mobileNumber: '+91 98765 43210',
    bankName: 'HDFC Bank',
    accountNumber: 'HDFC0001234 - A/C **4821',
    upiId: 'arjun@okaxis',
    kycStatus: 'verified' as const,
    preferredCurrency: 'INR',
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
  {
    id: 'usr-9013',
    email: 'ashish13479@gmail.com',
    password: 'password123',
    fullName: 'Ashish Kumar',
    mobileNumber: '+91 98123 45678',
    bankName: 'State Bank of India',
    accountNumber: 'SBI0005678 - A/C **9012',
    upiId: 'ashish@upi',
    kycStatus: 'verified' as const,
    preferredCurrency: 'INR',
    createdAt: new Date().toISOString(),
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize registered accounts DB
  const [accounts, setAccounts] = useState<Array<User & { password: string }>>(() => {
    const saved = localStorage.getItem('remitfair_registered_accounts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return SEED_ACCOUNTS;
      }
    }
    return SEED_ACCOUNTS;
  });

  // Current logged in user
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('remitfair_user');
    return saved ? JSON.parse(saved) : SEED_ACCOUNTS[0];
  });

  useEffect(() => {
    localStorage.setItem('remitfair_registered_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('remitfair_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('remitfair_user');
    }
  }, [user]);

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { success: false, error: 'Please enter a valid email address.' };
    }
    if (!password) {
      return { success: false, error: 'Please enter your account password.' };
    }

    // Simulate standard latency
    await new Promise((res) => setTimeout(res, 350));

    // Find account
    const foundAcc = accounts.find((acc) => acc.email.toLowerCase() === cleanEmail);

    if (!foundAcc) {
      return {
        success: false,
        error: 'Account not found with this email. Please register a new account.',
      };
    }

    if (foundAcc.password !== password) {
      return {
        success: false,
        error: 'Incorrect password. Please verify your password and try again.',
      };
    }

    // Success login
    const { password: _, ...userObj } = foundAcc;
    setUser(userObj);
    return { success: true };
  };

  const registerAccount = async (
    payload: RegisterPayload
  ): Promise<{ success: boolean; error?: string }> => {
    const cleanEmail = payload.email.trim().toLowerCase();

    if (!payload.fullName || payload.fullName.trim().length < 2) {
      return { success: false, error: 'Please enter your full name.' };
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { success: false, error: 'Please enter a valid email address.' };
    }
    if (!payload.mobileNumber || payload.mobileNumber.trim().length < 7) {
      return { success: false, error: 'Please enter a valid mobile phone number.' };
    }
    if (!payload.bankName) {
      return { success: false, error: 'Please select or enter your bank name.' };
    }
    if (!payload.accountNumber) {
      return { success: false, error: 'Please enter your bank account number or UPI ID.' };
    }
    if (!payload.password || payload.password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters long.' };
    }

    // Check if email already registered
    const existing = accounts.find((acc) => acc.email.toLowerCase() === cleanEmail);
    if (existing) {
      return {
        success: false,
        error: 'An account with this email address already exists. Please sign in instead.',
      };
    }

    await new Promise((res) => setTimeout(res, 400));

    const newAcc = {
      id: `usr-${Date.now().toString().slice(-6)}`,
      email: cleanEmail,
      password: payload.password,
      fullName: payload.fullName.trim(),
      mobileNumber: payload.mobileNumber.trim(),
      bankName: payload.bankName,
      accountNumber: payload.accountNumber,
      upiId: payload.upiId,
      kycStatus: 'verified' as const,
      preferredCurrency: 'INR',
      createdAt: new Date().toISOString(),
    };

    setAccounts((prev) => [...prev, newAcc]);

    const { password: _, ...userObj } = newAcc;
    setUser(userObj);

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('remitfair_user');
  };

  const updateKyc = (kycStatus: 'verified' | 'pending' | 'unverified') => {
    if (user) {
      setUser({ ...user, kycStatus });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        registerAccount,
        logout,
        updateKyc,
      }}
    >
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

