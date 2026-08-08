import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { WalletState, Transaction } from '../types';
import { POLYGON_AMOY_CONFIG } from '../config/blockchain';
import {
  connectMetaMaskWallet,
  switchToPolygonAmoyNetwork,
  fetchUsdcBalance,
  fetchMaticBalance,
  sendUsdcOnChain,
  isMetaMaskInstalled,
} from '../lib/ethers';
import { TransactionStore } from '../lib/supabase';

interface WalletContextType {
  wallet: WalletState;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchNetwork: () => Promise<void>;
  refreshBalances: () => Promise<void>;
  toggleSandboxMode: (enabled: boolean) => void;
  requestFaucet: (amount?: number) => Promise<string>;
  sendUsdcRemittance: (params: {
    toAddress: string;
    receiverName?: string;
    amountUsdc: number;
    exchangeRate: number;
    currencyCode: string;
    note?: string;
    onProgress?: (msg: string) => void;
  }) => Promise<Transaction>;
  transactions: Transaction[];
  refreshTransactions: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

const DEMO_SANDBOX_ADDRESS = '0x3A9F1824c885B942d9620E1a2d2179E4711f82B1';

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wallet, setWallet] = useState<WalletState>(() => {
    const savedSandbox = localStorage.getItem('remitfair_sandbox_mode');
    const isSandbox = savedSandbox !== null ? JSON.parse(savedSandbox) : true;
    const savedAddress = localStorage.getItem('remitfair_wallet_address');

    return {
      address: savedAddress || (isSandbox ? DEMO_SANDBOX_ADDRESS : null),
      isConnected: Boolean(savedAddress || isSandbox),
      chainId: isSandbox ? POLYGON_AMOY_CONFIG.chainId : null,
      chainName: POLYGON_AMOY_CONFIG.chainName,
      isCorrectNetwork: true,
      usdcBalance: '500.00',
      maticBalance: '2.45',
      isConnecting: false,
      error: null,
      isSandboxMode: isSandbox,
    };
  });

  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const refreshTransactions = useCallback(() => {
    const txs = TransactionStore.getTransactions();
    setTransactions(txs);
  }, []);

  const refreshBalances = useCallback(async () => {
    if (!wallet.address) return;
    try {
      const usdc = await fetchUsdcBalance(wallet.address, wallet.isSandboxMode);
      const matic = await fetchMaticBalance(wallet.address, wallet.isSandboxMode);
      setWallet((prev) => ({
        ...prev,
        usdcBalance: usdc,
        maticBalance: matic,
      }));
    } catch (err) {
      console.warn('Error refreshing balances:', err);
    }
  }, [wallet.address, wallet.isSandboxMode]);

  useEffect(() => {
    refreshTransactions();
    refreshBalances();
  }, [refreshBalances, refreshTransactions]);

  // Listen for MetaMask account/chain changes
  useEffect(() => {
    if (isMetaMaskInstalled() && window.ethereum && !wallet.isSandboxMode) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else {
          setWallet((prev) => ({
            ...prev,
            address: accounts[0],
            isConnected: true,
          }));
        }
      };

      const handleChainChanged = (hexChainId: string) => {
        const chainId = parseInt(hexChainId, 16);
        setWallet((prev) => ({
          ...prev,
          chainId,
          isCorrectNetwork: chainId === POLYGON_AMOY_CONFIG.chainId,
        }));
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [wallet.isSandboxMode]);

  const connectWallet = async () => {
    setWallet((prev) => ({ ...prev, isConnecting: true, error: null }));

    if (wallet.isSandboxMode) {
      // Connect to Sandbox test wallet instantly
      await new Promise((r) => setTimeout(r, 600));
      localStorage.setItem('remitfair_wallet_address', DEMO_SANDBOX_ADDRESS);
      setWallet((prev) => ({
        ...prev,
        address: DEMO_SANDBOX_ADDRESS,
        isConnected: true,
        chainId: POLYGON_AMOY_CONFIG.chainId,
        isCorrectNetwork: true,
        isConnecting: false,
      }));
      await refreshBalances();
      return;
    }

    // Connect real MetaMask
    const res = await connectMetaMaskWallet();
    if (res.error || !res.address) {
      setWallet((prev) => ({
        ...prev,
        isConnecting: false,
        error: res.error || 'Failed to connect MetaMask wallet.',
      }));
      return;
    }

    const isCorrect = res.chainId === POLYGON_AMOY_CONFIG.chainId;
    localStorage.setItem('remitfair_wallet_address', res.address);

    setWallet((prev) => ({
      ...prev,
      address: res.address,
      isConnected: true,
      chainId: res.chainId,
      isCorrectNetwork: isCorrect,
      isConnecting: false,
      error: null,
    }));

    await refreshBalances();
  };

  const disconnectWallet = () => {
    localStorage.removeItem('remitfair_wallet_address');
    setWallet((prev) => ({
      ...prev,
      address: prev.isSandboxMode ? DEMO_SANDBOX_ADDRESS : null,
      isConnected: prev.isSandboxMode,
      error: null,
    }));
  };

  const switchNetwork = async () => {
    if (wallet.isSandboxMode) return;
    const ok = await switchToPolygonAmoyNetwork();
    if (ok) {
      setWallet((prev) => ({
        ...prev,
        chainId: POLYGON_AMOY_CONFIG.chainId,
        isCorrectNetwork: true,
      }));
    }
  };

  const toggleSandboxMode = (enabled: boolean) => {
    localStorage.setItem('remitfair_sandbox_mode', JSON.stringify(enabled));
    if (enabled) {
      localStorage.setItem('remitfair_wallet_address', DEMO_SANDBOX_ADDRESS);
    }
    setWallet({
      address: enabled ? DEMO_SANDBOX_ADDRESS : null,
      isConnected: enabled,
      chainId: POLYGON_AMOY_CONFIG.chainId,
      chainName: POLYGON_AMOY_CONFIG.chainName,
      isCorrectNetwork: true,
      usdcBalance: '500.00',
      maticBalance: '2.45',
      isConnecting: false,
      error: null,
      isSandboxMode: enabled,
    });
  };

  const requestFaucet = async (amount = 100): Promise<string> => {
    try {
      const res = await fetch('/api/faucet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ walletAddress: wallet.address, amount }),
      });
      const data = await res.json();

      // Update sandbox balance
      const current = parseFloat(wallet.usdcBalance);
      const updated = (current + amount).toFixed(2);
      localStorage.setItem('remitfair_sandbox_balance', updated);

      setWallet((prev) => ({
        ...prev,
        usdcBalance: updated,
      }));

      return data.txHash || '0xfaucet_mint_success';
    } catch {
      const current = parseFloat(wallet.usdcBalance);
      const updated = (current + amount).toFixed(2);
      localStorage.setItem('remitfair_sandbox_balance', updated);
      setWallet((prev) => ({ ...prev, usdcBalance: updated }));
      return '0xfaucet_mint_mock_tx';
    }
  };

  const sendUsdcRemittance = async ({
    toAddress,
    receiverName,
    amountUsdc,
    exchangeRate,
    currencyCode,
    note,
    onProgress,
  }: {
    toAddress: string;
    receiverName?: string;
    amountUsdc: number;
    exchangeRate: number;
    currencyCode: string;
    note?: string;
    onProgress?: (msg: string) => void;
  }): Promise<Transaction> => {
    // 1. Perform Blockchain transfer
    const { txHash, blockNumber } = await sendUsdcOnChain({
      toAddress,
      amountUsdc,
      isSandbox: wallet.isSandboxMode,
      onProgress,
    });

    onProgress?.('Recording transaction in persistent database...');

    // 2. Save transaction
    const newTxRecord = await TransactionStore.addTransaction({
      senderWallet: wallet.address || DEMO_SANDBOX_ADDRESS,
      receiverWallet: toAddress,
      receiverName: receiverName || 'Family Member',
      amountUsdc,
      amountLocal: Number((amountUsdc * exchangeRate).toFixed(2)),
      currencyCode,
      exchangeRate,
      networkFeeUsd: 0.0015,
      txHash,
      status: 'confirmed',
      timestamp: new Date().toISOString(),
      blockNumber,
      note,
    });

    refreshTransactions();
    await refreshBalances();

    return newTxRecord;
  };

  return (
    <WalletContext.Provider
      value={{
        wallet,
        connectWallet,
        disconnectWallet,
        switchNetwork,
        refreshBalances,
        toggleSandboxMode,
        requestFaucet,
        sendUsdcRemittance,
        transactions,
        refreshTransactions,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
