import React, { useState, useEffect } from 'react';
import { useWallet } from '../context/WalletContext';
import { useAuth } from '../context/AuthContext';
import {
  Wallet,
  Send,
  Droplet,
  Copy,
  Check,
  TrendingUp,
  ArrowRightLeft,
  ShieldCheck,
  ExternalLink,
  History,
  Zap,
  DollarSign,
  Info,
  RefreshCw,
  Globe,
  IndianRupee,
} from 'lucide-react';
import { SAMPLE_RECIPIENTS } from '../config/blockchain';
import { DEFAULT_FOREX_RATES, fetchLiveForexRates } from '../lib/forex';
import { ForexRate } from '../types';

interface DashboardProps {
  onOpenSendModal: (recipientAddress?: string) => void;
  onOpenFaucetModal: () => void;
  onNavigateHistory: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  onOpenSendModal,
  onOpenFaucetModal,
  onNavigateHistory,
}) => {
  const { wallet, transactions, refreshBalances } = useWallet();
  const { user } = useAuth();

  const [copied, setCopied] = useState(false);
  const [forexRates, setForexRates] = useState<Record<string, ForexRate>>(DEFAULT_FOREX_RATES);
  const [selectedCurrency, setSelectedCurrency] = useState<string>('INR');
  const [activeRegionFilter, setActiveRegionFilter] = useState<string>('ALL');
  const [inputAmount, setInputAmount] = useState<number>(100);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    fetchLiveForexRates().then((rates) => {
      if (rates) setForexRates(rates);
    });
  }, []);

  const activeRate = forexRates[selectedCurrency] || forexRates['INR'];
  const convertedLocal = (inputAmount * activeRate.rate).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // Calculate equivalent in Indian Rupees (INR)
  const inrRatePerUsd = forexRates['INR']?.rate || 83.65;
  const totalInrEquivalent = (inputAmount * inrRatePerUsd).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const handleCopyAddress = () => {
    if (wallet.address) {
      navigator.clipboard.writeText(wallet.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshBalances();
    const updatedRates = await fetchLiveForexRates();
    if (updatedRates) setForexRates(updatedRates);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  // Filter rates by region
  const REGIONS = [
    { id: 'ALL', label: 'All Global' },
    { id: 'SOUTH_ASIA', label: '🇮🇳 India' },
    { id: 'AMERICAS', label: '🇺🇸 USA' },
    { id: 'EUROPE', label: '🇪🇺 Europe' },
    { id: 'EAST_ASIA', label: '🇨🇳 East Asia (China/JP/KR)' },
    { id: 'SE_ASIA', label: '🇸🇬 Southeast Asia' },
    { id: 'GULF_ME', label: '🇦🇪 Middle East & Gulf' },
    { id: 'RUSSIA', label: '🇷🇺 Russia' },
  ];

  const filteredCurrencyKeys = Object.keys(forexRates).filter((code) => {
    const r = forexRates[code];
    if (activeRegionFilter === 'ALL') return true;
    if (activeRegionFilter === 'SOUTH_ASIA') return code === 'INR';
    if (activeRegionFilter === 'AMERICAS') return code === 'USD' || code === 'MXN';
    if (activeRegionFilter === 'EUROPE') return code === 'EUR';
    if (activeRegionFilter === 'EAST_ASIA') return ['CNY', 'JPY', 'KRW'].includes(code);
    if (activeRegionFilter === 'SE_ASIA') return ['SGD', 'THB', 'VND', 'IDR', 'PHP', 'MYR'].includes(code);
    if (activeRegionFilter === 'GULF_ME') return ['AED', 'SAR', 'QAR', 'KWD', 'OMR', 'BHD'].includes(code);
    if (activeRegionFilter === 'RUSSIA') return code === 'RUB';
    return true;
  });

  // Calculate total saved in bank wire fees across completed transactions
  const totalSavedUsd = transactions.reduce((acc, tx) => acc + 28.5, 0);

  return (
    <div className="space-y-8 py-6">
      
      {/* Top Welcome & KYC Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user?.fullName || 'Arjun'}</h1>
            <span className="flex items-center space-x-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>KYC Verified</span>
            </span>
          </div>
          <p className="text-xs text-slate-600">
            Direct global transfers across USA, Europe, China, Japan, Korea, Southeast Asia, Gulf/Middle East, Russia & India.
          </p>
        </div>

        {/* Total Bank Fees Saved Card */}
        <div className="flex items-center space-x-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
            <DollarSign className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Bank Fees Saved</div>
            <div className="text-lg font-black text-slate-900">${totalSavedUsd.toFixed(2)} USD</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Wallet Overview & Live FX Rate Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Wallet Balance & Actions (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Wallet Balance Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 shadow-sm relative overflow-hidden">
            
            {/* Header / Network */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center space-x-2">
                <Wallet className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-bold text-slate-900">Polygon Amoy Wallet</span>
                {wallet.isSandboxMode && (
                  <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700 border border-blue-200">
                    Sandbox Mode
                  </span>
                )}
              </div>

              <button
                onClick={handleRefresh}
                className="p-2 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-all"
                title="Refresh Balances"
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
              </button>
            </div>

            {/* Balances */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* USDC Balance */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
                <div className="text-xs font-semibold text-slate-500 flex justify-between items-center">
                  <span>USDC Balance</span>
                  <span className="text-[10px] text-blue-600 font-mono">ERC-20</span>
                </div>
                <div className="text-3xl font-black text-slate-900">
                  ${wallet.usdcBalance}{' '}
                  <span className="text-xs font-bold text-blue-600">USDC</span>
                </div>
                <p className="text-[11px] text-slate-500">
                  ≈ ₹{(parseFloat(wallet.usdcBalance || '0') * inrRatePerUsd).toLocaleString(undefined, { maximumFractionDigits: 2 })} INR
                </p>
              </div>

              {/* MATIC Native Gas Balance */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
                <div className="text-xs font-semibold text-slate-500 flex justify-between items-center">
                  <span>MATIC Gas Balance</span>
                  <span className="text-[10px] text-purple-600 font-mono">Native</span>
                </div>
                <div className="text-3xl font-black text-slate-900">
                  {wallet.maticBalance}{' '}
                  <span className="text-xs font-bold text-purple-600">MATIC</span>
                </div>
                <p className="text-[11px] text-slate-500">Polygon Network Gas</p>
              </div>

            </div>

            {/* Wallet Address Bar & Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3 border border-slate-200">
                <div className="text-xs font-mono text-slate-700 truncate mr-2">
                  <span className="text-slate-500 font-sans">Address: </span>
                  {wallet.address || 'Not Connected'}
                </div>
                {wallet.address && (
                  <button
                    onClick={handleCopyAddress}
                    className="flex items-center space-x-1 text-xs text-blue-700 hover:text-blue-800 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onOpenSendModal()}
                  className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 shadow-md shadow-blue-600/10 transition-all"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Money Overseas</span>
                </button>

                <button
                  onClick={onOpenFaucetModal}
                  className="flex items-center justify-center space-x-2 px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all shadow-xs"
                >
                  <Droplet className="h-4 w-4 text-blue-600" />
                  <span>Get Test USDC</span>
                </button>
              </div>
            </div>

          </div>

          {/* Quick Send Contacts List */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 flex items-center justify-between">
              <span>Global Family & Business Contacts</span>
              <span className="text-xs font-normal text-slate-500">{SAMPLE_RECIPIENTS.length} Saved</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[280px] overflow-y-auto pr-1">
              {SAMPLE_RECIPIENTS.map((rec) => (
                <div
                  key={rec.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-900">
                      <span>{rec.flag}</span>
                      <span className="truncate max-w-[120px]">{rec.name}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 flex items-center space-x-1">
                      <span className="font-semibold text-slate-700">{rec.country}</span>
                      <span>•</span>
                      <span className="font-mono">{rec.currencyCode}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenSendModal(rec.walletAddress)}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 shadow-xs"
                  >
                    Send
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Live Exchange Rates & Converter (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Live FX Rates Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">Global Exchange Rates & INR Value</h3>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">1 USD = ₹{inrRatePerUsd} INR</span>
            </div>

            {/* Region Filter Pills */}
            <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 text-xs">
              {REGIONS.map((reg) => (
                <button
                  key={reg.id}
                  onClick={() => setActiveRegionFilter(reg.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all ${
                    activeRegionFilter === reg.id
                      ? 'bg-blue-600 text-white font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {reg.label}
                </button>
              ))}
            </div>

            {/* Currency Selector Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[260px] overflow-y-auto pr-1">
              {filteredCurrencyKeys.map((code) => {
                const item = forexRates[code];
                const isSelected = selectedCurrency === code;
                return (
                  <button
                    key={code}
                    onClick={() => setSelectedCurrency(code)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/80 text-blue-900 shadow-xs'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base">{item.flag}</span>
                      <span className="text-[10px] font-bold text-slate-500 font-mono">{code}</span>
                    </div>
                    <div className="text-xs font-bold text-slate-900 mt-1 truncate">
                      {item.country}
                    </div>
                    <div className="text-[11px] font-bold text-blue-700 font-mono mt-0.5">
                      1 USDC = {item.symbol}{item.rate.toLocaleString()}
                    </div>
                    <div className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded px-1.5 py-0.5 mt-1.5 inline-block">
                      {code === 'INR' ? 'Base: ₹1.00 INR' : `1 ${code} = ₹${item.rateInInr ?? (inrRatePerUsd / item.rate).toFixed(2)} INR`}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Converter Widget */}
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 border-b border-slate-200 pb-2">
                <span>Remittance Converter ({activeRate.country})</span>
                <span className="text-blue-700 font-bold">{activeRate.flag} {selectedCurrency}</span>
              </div>

              <div className="flex items-center space-x-2">
                <div className="flex-1">
                  <label className="text-[10px] text-slate-500 font-medium">USDC Amount</label>
                  <input
                    type="number"
                    value={inputAmount}
                    onChange={(e) => setInputAmount(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div className="pt-4 text-slate-400">
                  <ArrowRightLeft className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] text-slate-500 font-medium">Destination Payout</label>
                  <div className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-black text-emerald-700 truncate">
                    {activeRate.symbol} {convertedLocal}
                  </div>
                </div>
              </div>

              {/* Value in Indian Rupees (INR) highlight */}
              <div className="rounded-lg bg-white border border-slate-200 p-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1.5 text-slate-700 font-medium">
                  <IndianRupee className="h-4 w-4 text-amber-600" />
                  <span>Equivalent Value in INR:</span>
                </div>
                <div className="font-extrabold text-slate-900 text-sm">
                  ₹{totalInrEquivalent} INR
                </div>
              </div>

              <div className="text-[11px] text-slate-600 flex items-center justify-between pt-1">
                <span>Estimated Bank Wire Savings:</span>
                <span className="text-emerald-700 font-bold">+$28.49 USD</span>
              </div>
            </div>

          </div>

          {/* Quick Blockchain Security Info Card */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5 space-y-2 text-xs text-slate-700">
            <div className="flex items-center space-x-2 text-blue-900 font-bold">
              <Info className="h-4 w-4 text-blue-600" />
              <span>Direct Peer-to-Peer Settlement</span>
            </div>
            <p className="leading-relaxed text-slate-600">
              Transfers pass directly between wallet addresses on Polygon Amoy testnet with instant confirmation and zero intermediary markup.
            </p>
          </div>

        </div>
      </div>

      {/* Recent Transactions Section */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <History className="h-4 w-4 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900">Recent Remittances</h3>
          </div>
          <button
            onClick={onNavigateHistory}
            className="text-xs font-bold text-blue-600 hover:underline"
          >
            View All ({transactions.length})
          </button>
        </div>

        {transactions.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-500">
            No transactions yet. Send your first USDC remittance!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-500 font-semibold uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-2">Recipient</th>
                  <th className="py-3 px-2">USDC Sent</th>
                  <th className="py-3 px-2">Local Payout</th>
                  <th className="py-3 px-2">Value in INR</th>
                  <th className="py-3 px-2">Tx Hash</th>
                  <th className="py-3 px-2">Status</th>
                  <th className="py-3 px-2 text-right">PolygonScan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.slice(0, 5).map((tx) => {
                  const txInrVal = (tx.amountUsdc * inrRatePerUsd).toLocaleString(undefined, { maximumFractionDigits: 2 });
                  return (
                    <tr key={tx.id} className="hover:bg-slate-50 transition-all">
                      <td className="py-3.5 px-2 font-medium text-slate-900">
                        <div>{tx.receiverName || 'Family Member'}</div>
                        <div className="text-[10px] font-mono text-slate-500">
                          {tx.receiverWallet.slice(0, 6)}...{tx.receiverWallet.slice(-4)}
                        </div>
                      </td>
                      <td className="py-3.5 px-2 font-bold text-blue-700">
                        ${tx.amountUsdc.toFixed(2)} USDC
                      </td>
                      <td className="py-3.5 px-2 font-bold text-emerald-700">
                        {tx.amountLocal.toLocaleString()} {tx.currencyCode}
                      </td>
                      <td className="py-3.5 px-2 font-bold text-slate-800">
                        ₹{txInrVal} INR
                      </td>
                      <td className="py-3.5 px-2 font-mono text-slate-500">
                        {tx.txHash.slice(0, 8)}...
                      </td>
                      <td className="py-3.5 px-2">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 border border-emerald-200 text-emerald-800">
                          Confirmed
                        </span>
                      </td>
                      <td className="py-3.5 px-2 text-right">
                        <a
                          href={`https://amoy.polygonscan.com/tx/${tx.txHash}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center space-x-1 text-blue-600 hover:underline font-bold"
                        >
                          <span>View</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
