import { Transaction, User } from '../types';

// Supabase SQL Schema for RemitFair
export const SUPABASE_SQL_SCHEMA = `-- REMITFAIR SUPABASE DATABASE SCHEMA
-- Execute this SQL in your Supabase SQL Editor to initialize the database tables.

-- 1. Create Users Table
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    wallet_address TEXT,
    kyc_status TEXT DEFAULT 'verified',
    preferred_currency TEXT DEFAULT 'INR',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Transactions Table
CREATE TABLE IF NOT EXISTS public.transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_wallet TEXT NOT NULL,
    receiver_wallet TEXT NOT NULL,
    receiver_name TEXT,
    amount_usdc NUMERIC(18, 6) NOT NULL,
    amount_local NUMERIC(18, 2) NOT NULL,
    currency_code TEXT NOT NULL DEFAULT 'INR',
    exchange_rate NUMERIC(18, 4) NOT NULL,
    network_fee_usd NUMERIC(18, 6) NOT NULL,
    tx_hash TEXT UNIQUE NOT NULL,
    status TEXT DEFAULT 'confirmed',
    block_number INTEGER,
    note TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- 4. Create Public Access Policies (for Hackathon MVP)
CREATE POLICY "Allow public select transactions" ON public.transactions FOR SELECT USING (true);
CREATE POLICY "Allow public insert transactions" ON public.transactions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public select users" ON public.users FOR SELECT USING (true);
CREATE POLICY "Allow public insert users" ON public.users FOR INSERT WITH CHECK (true);
`;

// Default initial transaction records for realistic demo
const SEED_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1001',
    senderWallet: '0x3A9F...82B1',
    receiverWallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    receiverName: 'Rajesh Kumar (Brother)',
    amountUsdc: 250.0,
    amountLocal: 20912.5,
    currencyCode: 'INR',
    exchangeRate: 83.65,
    networkFeeUsd: 0.0015,
    txHash: '0x9a8f4c2e1b3d5a7f9e8d6c4b2a0f1e3d5c7b9a8f2e1d3c5b7a9e8f6d4c2b1a0e',
    status: 'confirmed',
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    blockNumber: 12458920,
    note: 'Monthly family support remittance',
  },
  {
    id: 'tx-1002',
    senderWallet: '0x3A9F...82B1',
    receiverWallet: '0xF39Fd6e51aad88F6F4ce6aB8827279cffFb92266',
    receiverName: 'Maria Santos',
    amountUsdc: 100.0,
    amountLocal: 5840.0,
    currencyCode: 'PHP',
    exchangeRate: 58.4,
    networkFeeUsd: 0.0012,
    txHash: '0x1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c',
    status: 'confirmed',
    timestamp: new Date(Date.now() - 86400000 * 1.5).toISOString(), // 1.5 days ago
    blockNumber: 12457100,
    note: 'Medical allowance',
  },
  {
    id: 'tx-1003',
    senderWallet: '0x3A9F...82B1',
    receiverWallet: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
    receiverName: 'Carlos Rodriguez',
    amountUsdc: 150.0,
    amountLocal: 2737.5,
    currencyCode: 'MXN',
    exchangeRate: 18.25,
    networkFeeUsd: 0.0018,
    txHash: '0x8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e',
    status: 'confirmed',
    timestamp: new Date(Date.now() - 86400000 * 4).toISOString(), // 4 days ago
    blockNumber: 12453800,
    note: 'Home repair funds',
  },
];

// Local Repository for Transaction Persistence
export class TransactionStore {
  private static STORAGE_KEY = 'remitfair_transactions';

  static getTransactions(): Transaction[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Error reading transaction store:', e);
    }
    // Initialize with seeds
    this.saveTransactions(SEED_TRANSACTIONS);
    return SEED_TRANSACTIONS;
  }

  static saveTransactions(txs: Transaction[]) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(txs));
    } catch (e) {
      console.warn('Error saving transactions:', e);
    }
  }

  static async addTransaction(newTx: Omit<Transaction, 'id'>): Promise<Transaction> {
    const fullTx: Transaction = {
      ...newTx,
      id: `tx-${Date.now()}`,
    };

    // Try saving to backend API
    try {
      await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fullTx),
      });
    } catch {
      // Ignore network errors in offline mode
    }

    const currentList = this.getTransactions();
    const updated = [fullTx, ...currentList];
    this.saveTransactions(updated);
    return fullTx;
  }
}
