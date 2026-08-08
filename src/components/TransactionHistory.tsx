import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import {
  History,
  Search,
  ExternalLink,
  Download,
  Filter,
  CheckCircle2,
  Copy,
  Check,
  Zap,
} from 'lucide-react';

export const TransactionHistory: React.FC = () => {
  const { transactions } = useWallet();
  const [searchTerm, setSearchTerm] = useState('');
  const [currencyFilter, setCurrencyFilter] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = transactions.filter((tx) => {
    const matchesSearch =
      tx.receiverWallet.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.txHash.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.currencyCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tx.receiverName && tx.receiverName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCurrency = currencyFilter === 'ALL' || tx.currencyCode === currencyFilter;

    return matchesSearch && matchesCurrency;
  });

  const handleCopyHash = (txHash: string, id: string) => {
    navigator.clipboard.writeText(txHash);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportCsv = () => {
    const headers = 'ID,Sender,Receiver,AmountUSDC,AmountLocal,Currency,ExchangeRate,TxHash,Timestamp,BlockNumber\n';
    const rows = filtered
      .map(
        (t) =>
          `"${t.id}","${t.senderWallet}","${t.receiverWallet}",${t.amountUsdc},${t.amountLocal},"${t.currencyCode}",${t.exchangeRate},"${t.txHash}","${t.timestamp}",${t.blockNumber || ''}`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `remitfair_transactions_${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 py-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <History className="h-6 w-6 text-blue-600" />
            <h1 className="text-2xl font-bold text-slate-900">Transaction History</h1>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            All remittances are recorded on Polygon Amoy testnet blockchain.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="flex items-center space-x-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-xs self-start sm:self-auto"
        >
          <Download className="h-4 w-4 text-blue-600" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        
        {/* Search Input */}
        <div className="md:col-span-8 relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by recipient name, EVM address (0x...), or transaction hash..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl bg-white border border-slate-300 pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600 shadow-xs"
          />
        </div>

        {/* Currency Filter Dropdown */}
        <div className="md:col-span-4 flex items-center space-x-2">
          <Filter className="h-4 w-4 text-slate-400" />
          <div className="flex-1 grid grid-cols-5 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-[11px] font-semibold">
            {['ALL', 'INR', 'PHP', 'MXN', 'NGN'].map((code) => (
              <button
                key={code}
                onClick={() => setCurrencyFilter(code)}
                className={`py-1.5 rounded-lg transition-all ${
                  currencyFilter === code
                    ? 'bg-white text-slate-900 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Transactions Table */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500 space-y-2">
            <div>No matching transaction records found.</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600 font-semibold uppercase text-[10px]">
                <tr>
                  <th className="py-3.5 px-4">Timestamp</th>
                  <th className="py-3.5 px-4">Recipient</th>
                  <th className="py-3.5 px-4">USDC Amount</th>
                  <th className="py-3.5 px-4">Local Payout</th>
                  <th className="py-3.5 px-4">Exchange Rate</th>
                  <th className="py-3.5 px-4">Tx Hash</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">PolygonScan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50 transition-all">
                    
                    <td className="py-4 px-4 text-slate-600 font-mono text-[11px]">
                      {new Date(tx.timestamp).toLocaleString()}
                    </td>

                    <td className="py-4 px-4 font-medium text-slate-900">
                      <div>{tx.receiverName || 'Family Member'}</div>
                      <div className="text-[10px] font-mono text-slate-500">
                        {tx.receiverWallet.slice(0, 8)}...{tx.receiverWallet.slice(-6)}
                      </div>
                    </td>

                    <td className="py-4 px-4 font-bold text-blue-700">
                      ${tx.amountUsdc.toFixed(2)} USDC
                    </td>

                    <td className="py-4 px-4 font-bold text-emerald-700">
                      {tx.amountLocal.toLocaleString()} {tx.currencyCode}
                    </td>

                    <td className="py-4 px-4 text-slate-700 font-mono text-[11px]">
                      1 USDC = {tx.exchangeRate} {tx.currencyCode}
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-1.5 bg-slate-50 px-2 py-1 rounded-lg border border-slate-200 w-fit">
                        <span className="font-mono text-[10px] text-slate-700">
                          {tx.txHash.slice(0, 8)}...
                        </span>
                        <button
                          onClick={() => handleCopyHash(tx.txHash, tx.id)}
                          className="text-slate-400 hover:text-slate-700"
                        >
                          {copiedId === tx.id ? (
                            <Check className="h-3 w-3 text-emerald-600" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 border border-emerald-200 text-emerald-800">
                        <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                        <span>Confirmed</span>
                      </span>
                    </td>

                    <td className="py-4 px-4 text-right">
                      <a
                        href={`https://amoy.polygonscan.com/tx/${tx.txHash}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1 font-bold text-blue-600 hover:underline"
                      >
                        <span>Scan</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
