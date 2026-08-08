import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory store for server transactions
let serverTransactions: any[] = [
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
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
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
    timestamp: new Date(Date.now() - 86400000 * 1.5).toISOString(),
    blockNumber: 12457100,
    note: 'Medical allowance',
  },
];

// Live Exchange Rates Generator / API Proxy
app.get('/api/forex', (req, res) => {
  const now = new Date().toISOString();
  const rates = {
    INR: {
      pair: 'USD/INR',
      rate: 83.65,
      symbol: '₹',
      currencyCode: 'INR',
      country: 'India',
      flag: '🇮🇳',
      region: 'South Asia',
      change24h: 0.12,
      lastUpdated: now,
    },
    USD: {
      pair: 'USD/USD',
      rate: 1.0,
      symbol: '$',
      currencyCode: 'USD',
      country: 'United States',
      flag: '🇺🇸',
      region: 'Americas',
      change24h: 0.0,
      lastUpdated: now,
    },
    EUR: {
      pair: 'USD/EUR',
      rate: 0.92,
      symbol: '€',
      currencyCode: 'EUR',
      country: 'Eurozone (Europe)',
      flag: '🇪🇺',
      region: 'Europe',
      change24h: -0.05,
      lastUpdated: now,
    },
    CNY: {
      pair: 'USD/CNY',
      rate: 7.18,
      symbol: '¥',
      currencyCode: 'CNY',
      country: 'China',
      flag: '🇨🇳',
      region: 'East Asia',
      change24h: 0.08,
      lastUpdated: now,
    },
    JPY: {
      pair: 'USD/JPY',
      rate: 154.5,
      symbol: '¥',
      currencyCode: 'JPY',
      country: 'Japan',
      flag: '🇯🇵',
      region: 'East Asia',
      change24h: -0.15,
      lastUpdated: now,
    },
    KRW: {
      pair: 'USD/KRW',
      rate: 1380.0,
      symbol: '₩',
      currencyCode: 'KRW',
      country: 'South Korea',
      flag: '🇰🇷',
      region: 'East Asia',
      change24h: 0.1,
      lastUpdated: now,
    },
    SGD: {
      pair: 'USD/SGD',
      rate: 1.35,
      symbol: 'S$',
      currencyCode: 'SGD',
      country: 'Singapore',
      flag: '🇸🇬',
      region: 'Southeast Asia',
      change24h: 0.02,
      lastUpdated: now,
    },
    THB: {
      pair: 'USD/THB',
      rate: 36.5,
      symbol: '฿',
      currencyCode: 'THB',
      country: 'Thailand',
      flag: '🇹🇭',
      region: 'Southeast Asia',
      change24h: -0.04,
      lastUpdated: now,
    },
    VND: {
      pair: 'USD/VND',
      rate: 25450.0,
      symbol: '₫',
      currencyCode: 'VND',
      country: 'Vietnam',
      flag: '🇻🇳',
      region: 'Southeast Asia',
      change24h: 0.05,
      lastUpdated: now,
    },
    IDR: {
      pair: 'USD/IDR',
      rate: 16200.0,
      symbol: 'Rp',
      currencyCode: 'IDR',
      country: 'Indonesia',
      flag: '🇮🇩',
      region: 'Southeast Asia',
      change24h: -0.12,
      lastUpdated: now,
    },
    PHP: {
      pair: 'USD/PHP',
      rate: 58.4,
      symbol: '₱',
      currencyCode: 'PHP',
      country: 'Philippines',
      flag: '🇵🇭',
      region: 'Southeast Asia',
      change24h: -0.08,
      lastUpdated: now,
    },
    MYR: {
      pair: 'USD/MYR',
      rate: 4.72,
      symbol: 'RM',
      currencyCode: 'MYR',
      country: 'Malaysia',
      flag: '🇲🇾',
      region: 'Southeast Asia',
      change24h: 0.03,
      lastUpdated: now,
    },
    AED: {
      pair: 'USD/AED',
      rate: 3.67,
      symbol: 'AED',
      currencyCode: 'AED',
      country: 'United Arab Emirates (Dubai)',
      flag: '🇦🇪',
      region: 'Middle East & Gulf',
      change24h: 0.0,
      lastUpdated: now,
    },
    SAR: {
      pair: 'USD/SAR',
      rate: 3.75,
      symbol: 'SAR',
      currencyCode: 'SAR',
      country: 'Saudi Arabia',
      flag: '🇸🇦',
      region: 'Middle East & Gulf',
      change24h: 0.0,
      lastUpdated: now,
    },
    QAR: {
      pair: 'USD/QAR',
      rate: 3.64,
      symbol: 'QAR',
      currencyCode: 'QAR',
      country: 'Qatar',
      flag: '🇶🇦',
      region: 'Middle East & Gulf',
      change24h: 0.0,
      lastUpdated: now,
    },
    KWD: {
      pair: 'USD/KWD',
      rate: 0.307,
      symbol: 'KWD',
      currencyCode: 'KWD',
      country: 'Kuwait',
      flag: '🇰🇼',
      region: 'Middle East & Gulf',
      change24h: 0.01,
      lastUpdated: now,
    },
    OMR: {
      pair: 'USD/OMR',
      rate: 0.385,
      symbol: 'OMR',
      currencyCode: 'OMR',
      country: 'Oman',
      flag: '🇴🇲',
      region: 'Middle East & Gulf',
      change24h: 0.0,
      lastUpdated: now,
    },
    BHD: {
      pair: 'USD/BHD',
      rate: 0.376,
      symbol: 'BHD',
      currencyCode: 'BHD',
      country: 'Bahrain',
      flag: '🇧🇭',
      region: 'Middle East & Gulf',
      change24h: 0.0,
      lastUpdated: now,
    },
    RUB: {
      pair: 'USD/RUB',
      rate: 88.5,
      symbol: '₽',
      currencyCode: 'RUB',
      country: 'Russia',
      flag: '🇷🇺',
      region: 'Russia & Eurasia',
      change24h: 0.35,
      lastUpdated: now,
    },
    MXN: {
      pair: 'USD/MXN',
      rate: 18.25,
      symbol: '$',
      currencyCode: 'MXN',
      country: 'Mexico',
      flag: '🇲🇽',
      region: 'Americas',
      change24h: 0.25,
      lastUpdated: now,
    },
    NGN: {
      pair: 'USD/NGN',
      rate: 1540.0,
      symbol: '₦',
      currencyCode: 'NGN',
      country: 'Nigeria',
      flag: '🇳🇬',
      region: 'Africa',
      change24h: 0.5,
      lastUpdated: now,
    },
  };

  res.json({ rates });
});

// Transactions API
app.get('/api/transactions', (req, res) => {
  res.json({ transactions: serverTransactions });
});

app.post('/api/transactions', (req, res) => {
  const newTx = req.body;
  if (!newTx || !newTx.txHash) {
    return res.status(400).json({ error: 'Invalid transaction payload' });
  }
  serverTransactions.unshift(newTx);
  res.status(201).json({ success: true, transaction: newTx });
});

// Faucet API for Testnet USDC / MATIC
app.post('/api/faucet', (req, res) => {
  const { walletAddress, amount = 100 } = req.body;
  if (!walletAddress) {
    return res.status(400).json({ error: 'Wallet address is required' });
  }

  // Simulate minting on Polygon Amoy
  const randomHex = Array.from({ length: 64 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join('');

  res.json({
    success: true,
    amountMinted: amount,
    token: 'USDC',
    txHash: `0x${randomHex}`,
    message: `Successfully requested ${amount} USDC testnet tokens on Polygon Amoy!`,
  });
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 RemitFair server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
