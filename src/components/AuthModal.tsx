import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { RemitFairIcon } from './RemitFairLogo';
import {
  X,
  Lock,
  Mail,
  User as UserIcon,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  Phone,
  Building2,
  CreditCard,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const COMMON_BANKS = [
  'HDFC Bank',
  'State Bank of India (SBI)',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'GCash / Maya (Philippines)',
  'BDO Unibank (Philippines)',
  'BBVA / SPEI (Mexico)',
  'Bank of America (USA)',
  'Chase Bank (USA)',
  'Direct Bank / Other',
];

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login, registerAccount } = useAuth();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register state
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regBankName, setRegBankName] = useState(COMMON_BANKS[0]);
  const [regAccountNum, setRegAccountNum] = useState('');
  const [regUpiId, setRegUpiId] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  // UI helpers
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!loginEmail) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (!loginPassword) {
      setErrorMsg('Please enter your account password.');
      return;
    }

    setIsLoading(true);
    const res = await login(loginEmail, loginPassword);
    setIsLoading(false);

    if (res.success) {
      setLoginPassword('');
      setErrorMsg('');
      onClose();
    } else if (res.error) {
      setErrorMsg(res.error);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!regFullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!regEmail.trim()) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!regMobile.trim()) {
      setErrorMsg('Please enter your mobile phone number.');
      return;
    }
    if (!regBankName) {
      setErrorMsg('Please select your bank name.');
      return;
    }
    if (!regAccountNum.trim()) {
      setErrorMsg('Please enter your bank account number or UPI ID.');
      return;
    }
    if (!regPassword || regPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMsg('Passwords do not match. Please verify both password fields.');
      return;
    }

    setIsLoading(true);
    const res = await registerAccount({
      fullName: regFullName,
      email: regEmail,
      mobileNumber: regMobile,
      bankName: regBankName,
      accountNumber: regAccountNum,
      upiId: regUpiId || undefined,
      password: regPassword,
    });
    setIsLoading(false);

    if (res.success) {
      setRegPassword('');
      setRegConfirmPassword('');
      setErrorMsg('');
      onClose();
    } else if (res.error) {
      setErrorMsg(res.error);
    }
  };

  const fillDemoAccount = (email: string) => {
    setLoginEmail(email);
    setLoginPassword('password123');
    setErrorMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white shadow-xs">
              <RemitFairIcon className="h-9 w-9" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                RemitFair Account Portal
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">Bank & Mobile Linked Remittance Authentication</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-800 p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setActiveTab('login');
              setErrorMsg('');
            }}
            className={`py-2 rounded-lg transition-all ${
              activeTab === 'login'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('register');
              setErrorMsg('');
            }}
            className={`py-2 rounded-lg transition-all ${
              activeTab === 'register'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Register New Account
          </button>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 flex items-start space-x-2 animate-fadeIn">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
            <span className="font-medium">{errorMsg}</span>
          </div>
        )}

        {/* TAB 1: SIGN IN */}
        {activeTab === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-3.5 text-xs">
            {/* Quick Demo Autofill Hint */}
            <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-3 text-[11px] text-blue-900 space-y-1.5">
              <div className="flex items-center justify-between font-bold text-blue-950">
                <span className="flex items-center space-x-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
                  <span>Verified Test Accounts Available</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => fillDemoAccount('migrant.worker@remitfair.io')}
                  className="px-2 py-1 rounded-md bg-white border border-blue-200 hover:border-blue-400 font-medium text-slate-700 text-[10px] shadow-2xs"
                >
                  Arjun (migrant.worker@remitfair.io)
                </button>
                <button
                  type="button"
                  onClick={() => fillDemoAccount('ashish13479@gmail.com')}
                  className="px-2 py-1 rounded-md bg-white border border-blue-200 hover:border-blue-400 font-medium text-slate-700 text-[10px] shadow-2xs"
                >
                  Ashish (ashish13479@gmail.com)
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Email Address</label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  placeholder="e.g. migrant.worker@remitfair.io"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full rounded-xl bg-white border border-slate-300 pl-9 pr-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600 shadow-2xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="font-bold text-slate-700">Password</label>
                <span className="text-[10px] text-slate-400 font-medium">Default: password123</span>
              </div>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full rounded-xl bg-white border border-slate-300 pl-9 pr-10 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600 shadow-2xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 shadow-sm disabled:opacity-60"
            >
              <span>{isLoading ? 'Verifying Account...' : 'Sign In to Account'}</span>
              {!isLoading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        )}

        {/* TAB 2: REGISTER ACCOUNT WITH MOBILE & BANK LINK */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs">
            
            {/* Full Name */}
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Full Name</label>
              <div className="relative">
                <UserIcon className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Ashish Kumar"
                  value={regFullName}
                  onChange={(e) => setRegFullName(e.target.value)}
                  className="w-full rounded-xl bg-white border border-slate-300 pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-600 shadow-2xs"
                />
              </div>
            </div>

            {/* Email & Mobile Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Email Address</label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="name@email.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full rounded-xl bg-white border border-slate-300 pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-600 shadow-2xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Mobile Phone Number</label>
                <div className="relative">
                  <Phone className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={regMobile}
                    onChange={(e) => setRegMobile(e.target.value)}
                    className="w-full rounded-xl bg-white border border-slate-300 pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-600 shadow-2xs"
                  />
                </div>
              </div>
            </div>

            {/* Linked Bank & Account / UPI */}
            <div className="space-y-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center space-x-1.5 text-slate-800 font-bold">
                <Building2 className="h-4 w-4 text-blue-600" />
                <span>Link Primary Bank & Remittance Account</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Primary Bank Name</label>
                  <select
                    value={regBankName}
                    onChange={(e) => setRegBankName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-blue-600"
                  >
                    {COMMON_BANKS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Account No. / Bank Identifier</label>
                  <div className="relative">
                    <CreditCard className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. A/C 9876543210"
                      value={regAccountNum}
                      onChange={(e) => setRegAccountNum(e.target.value)}
                      className="w-full rounded-lg bg-white border border-slate-300 pl-8 pr-2 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1 pt-1">
                <label className="text-[11px] font-semibold text-slate-600">UPI ID / Mobile Payout Tag (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. user@okaxis or GCash 09171234567"
                  value={regUpiId}
                  onChange={(e) => setRegUpiId(e.target.value)}
                  className="w-full rounded-lg bg-white border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            {/* Password Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Create Password</label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Min 6 chars"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full rounded-xl bg-white border border-slate-300 pl-9 pr-8 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-600 shadow-2xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Confirm Password</label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Repeat password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    className="w-full rounded-xl bg-white border border-slate-300 pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-600 shadow-2xs"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 shadow-sm disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isLoading ? 'Creating Account...' : 'Register & Link Bank Account'}</span>
            </button>
          </form>
        )}

        {/* Footer info */}
        <div className="text-center text-[11px] text-slate-500 pt-2 border-t border-slate-100 flex items-center justify-between">
          <span className="flex items-center space-x-1 text-slate-600 font-medium">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            <span>256-Bit Encrypted Vault</span>
          </span>
          {activeTab === 'login' ? (
            <button
              onClick={() => {
                setActiveTab('register');
                setErrorMsg('');
              }}
              className="font-bold text-blue-600 hover:underline"
            >
              Register New Account →
            </button>
          ) : (
            <button
              onClick={() => {
                setActiveTab('login');
                setErrorMsg('');
              }}
              className="font-bold text-blue-600 hover:underline"
            >
              Already Registered? Sign In →
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

