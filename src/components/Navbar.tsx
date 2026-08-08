import React from 'react';
import { useWallet } from '../context/WalletContext';
import { useAuth } from '../context/AuthContext';
import { RemitFairLogo } from './RemitFairLogo';
import {
  Send,
  Wallet,
  History,
  ArrowRightLeft,
  Droplet,
  LogOut,
  UserCheck,
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'dashboard' | 'send' | 'history';
  setActiveTab: (tab: 'dashboard' | 'send' | 'history') => void;
  onOpenSendModal: () => void;
  onOpenFaucetModal: () => void;
  onOpenAuthModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSendModal,
  onOpenFaucetModal,
  onOpenAuthModal,
}) => {
  const { wallet, connectWallet, disconnectWallet, switchNetwork, toggleSandboxMode } = useWallet();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        
        {/* Brand Logo */}
        <button
          onClick={() => setActiveTab('dashboard')}
          className="focus:outline-none"
        >
          <RemitFairLogo size="md" showSubtitle={true} />
        </button>

        {/* Clean User Navigation Tabs */}
        <nav className="hidden md:flex items-center space-x-1 rounded-xl bg-slate-100 p-1 border border-slate-200">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'dashboard'
                ? 'bg-white text-slate-900 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <ArrowRightLeft className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('send');
              onOpenSendModal();
            }}
            className={`flex items-center space-x-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'send'
                ? 'bg-blue-600 text-white shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send USDC</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center space-x-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'history'
                ? 'bg-white text-slate-900 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <History className="h-3.5 w-3.5" />
            <span>Transactions</span>
          </button>
        </nav>

        {/* Right Section: Network & Wallet Controls */}
        <div className="flex items-center space-x-2">

          {/* Polygon Amoy Badge */}
          <div className="hidden lg:flex items-center space-x-2 rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-600"></span>
            </span>
            <span className="text-xs font-semibold text-purple-900">Polygon Amoy</span>
            {!wallet.isCorrectNetwork && (
              <button
                onClick={switchNetwork}
                className="ml-1 text-[11px] font-bold text-amber-700 underline hover:text-amber-800"
              >
                Switch
              </button>
            )}
          </div>

          {/* Sandbox Toggle Pill */}
          <div className="flex items-center rounded-lg bg-slate-100 border border-slate-200 p-0.5 text-xs">
            <button
              onClick={() => toggleSandboxMode(true)}
              className={`rounded-md px-2 py-1 text-xs font-medium transition-all ${
                wallet.isSandboxMode
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Test in Sandbox mode"
            >
              Sandbox
            </button>
            <button
              onClick={() => toggleSandboxMode(false)}
              className={`rounded-md px-2 py-1 text-xs font-medium transition-all ${
                !wallet.isSandboxMode
                  ? 'bg-purple-600 text-white shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Connect MetaMask extension"
            >
              MetaMask
            </button>
          </div>

          {/* Testnet Faucet Button */}
          <button
            onClick={onOpenFaucetModal}
            className="hidden sm:flex items-center space-x-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition-all"
            title="Get Testnet USDC"
          >
            <Droplet className="h-3.5 w-3.5 text-blue-600" />
            <span>Faucet</span>
          </button>

          {/* Wallet Button */}
          {wallet.isConnected ? (
            <div className="flex items-center rounded-xl bg-slate-50 border border-slate-200 p-1">
              <div className="hidden sm:block px-2.5 py-0.5 text-xs font-bold text-slate-900 border-r border-slate-200">
                ${wallet.usdcBalance} USDC
              </div>
              <button
                onClick={disconnectWallet}
                className="flex items-center space-x-1.5 px-2.5 py-0.5 text-xs font-medium text-slate-700 hover:text-slate-900"
                title="Click to disconnect wallet"
              >
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="font-mono text-xs font-medium">
                  {wallet.address?.slice(0, 6)}...{wallet.address?.slice(-4)}
                </span>
              </button>
            </div>
          ) : (
            <button
              onClick={connectWallet}
              disabled={wallet.isConnecting}
              className="flex items-center space-x-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800 transition-all"
            >
              <Wallet className="h-3.5 w-3.5" />
              <span>{wallet.isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
            </button>
          )}

          {/* User Auth Profile & Logout Pill */}
          {isAuthenticated ? (
            <div className="flex items-center space-x-1 border-l border-slate-200 pl-2">
              <div className="hidden xl:flex items-center space-x-1.5 text-xs font-medium text-slate-700 bg-slate-100 px-2.5 py-1.5 rounded-lg border border-slate-200">
                <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span className="font-bold">{user?.fullName.split(' ')[0]}</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center space-x-1 text-xs font-bold text-slate-600 hover:text-red-600 hover:bg-red-50 border border-slate-200 hover:border-red-200 px-2.5 py-1.5 rounded-lg transition-all"
                title="Log Out of RemitFair"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Log Out</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuthModal}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50 transition-all shadow-xs"
            >
              Sign In
            </button>
          )}

        </div>
      </div>
    </header>
  );
};

