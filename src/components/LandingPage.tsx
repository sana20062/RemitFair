import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Zap,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Clock,
  Lock,
  Globe2,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  ArrowDownUp,
  Shield,
  Check,
  BadgeCheck,
  Building2,
  RefreshCw,
} from 'lucide-react';
import { calculateRemittanceSavings } from '../lib/forex';

interface LandingPageProps {
  onStartRemittance: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartRemittance,
}) => {
  const [calcAmount, setCalcAmount] = useState<number>(500);
  const [targetCurrency, setTargetCurrency] = useState<'INR' | 'PHP' | 'MXN' | 'NGN'>('INR');

  const rates = {
    INR: { rate: 83.65, symbol: '₹', flag: '🇮🇳', country: 'India', delivery: 'Instant to UPI / Bank' },
    PHP: { rate: 58.40, symbol: '₱', flag: '🇵🇭', country: 'Philippines', delivery: 'Instant to GCash / Bank' },
    MXN: { rate: 18.25, symbol: '$', flag: '🇲🇽', country: 'Mexico', delivery: 'Instant to SPEI / Bank' },
    NGN: { rate: 1540.0, symbol: '₦', flag: '🇳🇬', country: 'Nigeria', delivery: 'Instant to Bank Account' },
  };

  const currentRate = rates[targetCurrency];
  const localOutput = Number((calcAmount * currentRate.rate).toFixed(2));
  const savings = calculateRemittanceSavings(calcAmount);

  return (
    <div className="bg-slate-50 text-slate-900">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-200 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(45%_40%_at_50%_0%,rgba(59,130,246,0.05)_0%,rgba(255,255,255,0)_100%)] pointer-events-none" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Human Value Proposition */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center space-x-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
                <BadgeCheck className="h-4 w-4 text-blue-600" />
                <span>Transparent Global Money Transfers</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
                Send money home. <br />
                <span className="text-blue-600">No hidden fees,</span> ever.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                RemitFair gives hard-working families a fairer way to send funds internationally. Direct peer-to-peer transfers powered by Polygon stablecoin rails—saving up to 8% per transfer compared to legacy banks.
              </p>

              {/* Action Callouts */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <button
                  onClick={onStartRemittance}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-blue-700 transition-all"
                >
                  <span>Start Instant Remittance</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Trust & Guarantee Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/80">
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-slate-900">~$0.01</div>
                  <div className="text-xs font-medium text-slate-500 mt-0.5">Flat Network Gas Fee</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-emerald-600">3 Seconds</div>
                  <div className="text-xs font-medium text-slate-500 mt-0.5">Average Payout Speed</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-blue-600">100%</div>
                  <div className="text-xs font-medium text-slate-500 mt-0.5">Verified On-Chain Proof</div>
                </div>
              </div>

            </div>

            {/* Right Column: Clean Interactive Exchange Calculator */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 space-y-5">
                
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center space-x-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-slate-800 tracking-wide uppercase">Live Transfer Calculator</span>
                  </div>
                  <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                    <RefreshCw className="h-3 w-3 text-slate-400" /> Real-time rates
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Send Amount Input */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
                      <span>You send</span>
                      <span>1 USDC = $1.00 USD</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-slate-300 bg-slate-50 p-3 focus-within:border-blue-600 focus-within:bg-white transition-all">
                      <input
                        type="number"
                        min="10"
                        max="10000"
                        value={calcAmount}
                        onChange={(e) => setCalcAmount(Math.max(1, Number(e.target.value)))}
                        className="bg-transparent text-2xl font-bold text-slate-900 focus:outline-none w-full"
                      />
                      <div className="flex items-center space-x-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm">
                        <span className="text-sm font-bold text-slate-800">USDC</span>
                      </div>
                    </div>
                  </div>

                  {/* Destination Country Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                      Receiver Country & Currency
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(Object.keys(rates) as Array<keyof typeof rates>).map((code) => (
                        <button
                          key={code}
                          onClick={() => setTargetCurrency(code)}
                          className={`flex items-center justify-center space-x-1.5 py-2 px-1 rounded-xl text-xs font-bold border transition-all ${
                            targetCurrency === code
                              ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm'
                              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span className="text-base">{rates[code].flag}</span>
                          <span>{code}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Recipient Receives Box */}
                  <div className="rounded-xl border border-slate-200 bg-slate-900 text-white p-4 space-y-1">
                    <div className="flex justify-between items-center text-xs text-slate-300">
                      <span>Recipient gets</span>
                      <span className="text-emerald-400 font-medium">{currentRate.delivery}</span>
                    </div>
                    <div className="text-3xl font-bold text-white tracking-tight">
                      {currentRate.symbol} {localOutput.toLocaleString()} <span className="text-base font-normal text-slate-300">{targetCurrency}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-800 flex justify-between">
                      <span>Exchange rate:</span>
                      <span className="font-mono text-slate-200">1 USDC = {currentRate.symbol}{currentRate.rate} {targetCurrency}</span>
                    </div>
                  </div>

                  {/* Transparent Fee Savings breakdown */}
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Typical Bank Wire Fee:</span>
                      <span className="font-semibold text-slate-800 line-through">${savings.traditionalFee}.00</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>RemitFair Gas Fee:</span>
                      <span className="font-semibold text-emerald-700">${savings.remitFairFee}</span>
                    </div>
                    <div className="pt-2 border-t border-emerald-200 flex justify-between items-center font-bold text-emerald-900">
                      <span>Family keeps extra:</span>
                      <span className="text-sm text-emerald-700">+${savings.savedAmount}.00 USD</span>
                    </div>
                  </div>

                  <button
                    onClick={onStartRemittance}
                    className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 shadow-md shadow-blue-600/20"
                  >
                    <span>Send {calcAmount} USDC To {currentRate.country}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Direct Comparison Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Why traditional transfers cost too much
            </h2>
            <p className="text-sm text-slate-600">
              Legacy wire systems pass through multiple correspondent banks, adding hidden FX markups and multi-day delays.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            
            {/* Traditional Banks */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
              <div className="flex items-center space-x-2.5 text-slate-800 pb-3 border-b border-slate-200">
                <div className="h-8 w-8 rounded-lg bg-slate-200 flex items-center justify-center">
                  <Building2 className="h-4 w-4 text-slate-600" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Traditional Bank Wire / Agent</h3>
                  <p className="text-xs text-slate-500">SWIFT, Western Union, MoneyGram</p>
                </div>
              </div>

              <ul className="space-y-3 text-xs text-slate-700">
                <li className="flex items-start space-x-2.5">
                  <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>6% - 8% Total Fee:</strong> High fixed charges plus hidden exchange rate spreads.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>3-5 Business Days:</strong> Slow clearing times with weekend lockouts.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>No Real-Time Tracking:</strong> Funds disappear into correspondent network blackholes.</span>
                </li>
              </ul>
            </div>

            {/* RemitFair */}
            <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-6 space-y-4 shadow-sm">
              <div className="flex items-center space-x-2.5 text-blue-900 pb-3 border-b border-blue-200">
                <div className="h-8 w-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">RemitFair (USDC on Polygon)</h3>
                  <p className="text-xs text-blue-700 font-medium">Direct Peer-to-Peer On-Chain Transfer</p>
                </div>
              </div>

              <ul className="space-y-3 text-xs text-slate-800">
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>~$0.01 Flat Fee:</strong> You pay only the exact Polygon network execution gas cost.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Instant Settlement:</strong> Clears directly in seconds, 24/7/365.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>100% Cryptographic Proof:</strong> Transparent tx hash verifiable on PolygonScan.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* How It Works Steps */}
      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">How RemitFair works in 3 easy steps</h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Simple, transparent, and designed for instant execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
              <div className="h-9 w-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h3 className="text-base font-bold text-slate-900">Connect Account or Wallet</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Log in or connect your MetaMask / Web3 wallet. Our test sandbox gives you test USDC instantly.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
              <div className="h-9 w-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                2
              </div>
              <h3 className="text-base font-bold text-slate-900">Enter Details & Review</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Specify recipient address, target country, and USDC amount. Review guaranteed exchange rate.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
              <div className="h-9 w-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                3
              </div>
              <h3 className="text-base font-bold text-slate-900">Instant Delivery & Receipt</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Confirm payment on Polygon Amoy. Track full settlement with verified block hash proof.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
