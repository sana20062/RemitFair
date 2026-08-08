export interface User {
  id: string;
  email: string;
  fullName: string;
  mobileNumber?: string;
  bankName?: string;
  accountNumber?: string;
  upiId?: string;
  kycStatus: 'verified' | 'pending' | 'unverified';
  preferredCurrency: string;
  createdAt: string;
}

export interface WalletState {
  address: string | null;
  isConnected: boolean;
  chainId: number | null;
  chainName: string;
  isCorrectNetwork: boolean;
  usdcBalance: string; // e.g. "250.50"
  maticBalance: string; // e.g. "1.25"
  isConnecting: boolean;
  error: string | null;
  isSandboxMode: boolean; // True when using built-in Web3 sandbox wallet in browser
}

export interface ForexRate {
  pair: string; // e.g., "USD/INR"
  rate: number; // e.g., 83.52 per USDC
  symbol: string; // e.g., "₹"
  currencyCode: string; // e.g., "INR"
  country: string; // e.g., "India"
  flag: string; // e.g. "🇮🇳"
  change24h: number; // e.g. +0.15
  lastUpdated: string;
  region?: string; // e.g., "India & USA", "Europe", "East Asia", "Southeast Asia", "Middle East & Gulf", "Russia"
  rateInInr?: number; // Value of 1 unit in Indian Rupees (INR)
}

export interface NetworkFee {
  polygonGasUsd: number; // e.g. 0.0015
  polygonGasMatic: number; // e.g. 0.002
  remitFairFeeUsd: number; // 0 for hackathon MVP
  traditionalBankFeeUsd: number; // e.g. 28.50
  savedUsd: number;
  timeSeconds: number; // e.g. 3
}

export interface Transaction {
  id: string;
  senderWallet: string;
  receiverWallet: string;
  receiverName?: string;
  amountUsdc: number;
  amountLocal: number;
  currencyCode: string;
  exchangeRate: number;
  networkFeeUsd: number;
  txHash: string;
  status: 'pending' | 'confirmed' | 'failed';
  timestamp: string;
  blockNumber?: number;
  note?: string;
}

export interface RecipientContact {
  id: string;
  name: string;
  walletAddress: string;
  country: string;
  currencyCode: string;
  flag: string;
  avatarUrl?: string;
}
