import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { WalletProvider } from './context/WalletContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { TransactionHistory } from './components/TransactionHistory';
import { SendMoneyModal } from './components/SendMoneyModal';
import { FaucetModal } from './components/FaucetModal';
import { AuthModal } from './components/AuthModal';

function AppContent() {
  const [activeTab, setActiveTab] = useState<'landing' | 'dashboard' | 'send' | 'history'>('landing');
  const [isSendModalOpen, setIsSendModalOpen] = useState(false);
  const [isFaucetModalOpen, setIsFaucetModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [sendRecipientAddress, setSendRecipientAddress] = useState<string>('');

  const handleOpenSendModal = (recipientAddress?: string) => {
    if (recipientAddress) {
      setSendRecipientAddress(recipientAddress);
    } else {
      setSendRecipientAddress('');
    }
    setIsSendModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab === 'landing' ? 'dashboard' : activeTab}
        setActiveTab={(tab) => {
          if (tab === 'send') {
            setIsSendModalOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        onOpenSendModal={() => handleOpenSendModal()}
        onOpenFaucetModal={() => setIsFaucetModalOpen(true)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* Main Page Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6">
        {activeTab === 'landing' && (
          <LandingPage
            onStartRemittance={() => {
              setActiveTab('dashboard');
              handleOpenSendModal();
            }}
          />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard
            onOpenSendModal={(addr) => handleOpenSendModal(addr)}
            onOpenFaucetModal={() => setIsFaucetModalOpen(true)}
            onNavigateHistory={() => setActiveTab('history')}
          />
        )}

        {activeTab === 'history' && <TransactionHistory />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <SendMoneyModal
        isOpen={isSendModalOpen}
        onClose={() => setIsSendModalOpen(false)}
        initialRecipientAddress={sendRecipientAddress}
      />

      <FaucetModal
        isOpen={isFaucetModalOpen}
        onClose={() => setIsFaucetModalOpen(false)}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <WalletProvider>
        <AppContent />
      </WalletProvider>
    </AuthProvider>
  );
}

