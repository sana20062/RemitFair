import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useWallet } from '../context/WalletContext';
import { SAMPLE_RECIPIENTS } from '../config/blockchain';
import { validateEvmAddress } from '../lib/ethers';
import { calculateRemittanceSavings, DEFAULT_FOREX_RATES, fetchLiveForexRates } from '../lib/forex';
import {
  X,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  Clock,
  ArrowRight,
  ChevronLeft,
  Sparkles,
  Zap,
  IndianRupee,
} from 'lucide-react';
import { Transaction, ForexRate } from '../types';

interface SendMoneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRecipientAddress?: string;
}

export const SendMoneyModal: React.FC<SendMoneyModalProps> = ({
  isOpen,
  onClose,
  initialRecipientAddress = '',
}) => {
  const { wallet, sendUsdcRemittance, requestFaucet } = useWallet();

  // Wizard Steps: 1: Recipient, 2: Amount, 3: Preview, 4: Mining, 5: Success
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Form State
  const [recipientAddress, setRecipientAddress] = useState<string>(initialRecipientAddress);
  const [recipientName, setRecipientName] = useState<string>('');
  const [forexRates, setForexRates] = useState<Record<string, ForexRate>>(DEFAULT_FOREX_RATES);
  const [currencyCode, setCurrencyCode] = useState<string>('INR');
  const [amountUsdc, setAmountUsdc] = useState<number>(100);
  const [note, setNote] = useState<string>('Family support remittance');

  // Execution & Progress State
  const [miningStatus, setMiningStatus] = useState<string>('Initializing transaction...');
  const [completedTx, setCompletedTx] = useState<Transaction | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedHash, setCopiedHash] = useState(false);
  const [rateTimer, setRateTimer] = useState<number>(60);

  useEffect(() => {
    fetchLiveForexRates().then((rates) => {
      if (rates) setForexRates(rates);
    });
  }, []);

  const activeRate = forexRates[currencyCode] || forexRates['INR'];
  const localPayout = Number((amountUsdc * activeRate.rate).toFixed(2));
  const inrRatePerUsd = forexRates['INR']?.rate || 83.65;
  const inrEquivalent = Number((amountUsdc * inrRatePerUsd).toFixed(2));
  const savings = calculateRemittanceSavings(amountUsdc);

  // Auto set initial recipient details if address provided
  useEffect(() => {
    if (initialRecipientAddress) {
      setRecipientAddress(initialRecipientAddress);
      const matched = SAMPLE_RECIPIENTS.find(
        (r) => r.walletAddress.toLowerCase() === initialRecipientAddress.toLowerCase()
      );
      if (matched) {
        setRecipientName(matched.name);
        setCurrencyCode(matched.currencyCode);
      }
    }
  }, [initialRecipientAddress]);

  // Rate Timer countdown for Step 3 Preview
  useEffect(() => {
    let interval: any;
    if (step === 3 && rateTimer > 0) {
      interval = setInterval(() => {
        setRateTimer((prev) => prev - 1);
      }, 1000);
    } else if (rateTimer === 0) {
      setRateTimer(60); // Reset rate timer
    }
    return () => clearInterval(interval);
  }, [step, rateTimer]);

  if (!isOpen) return null;

  const handleSelectContact = (rec: typeof SAMPLE_RECIPIENTS[0]) => {
    setRecipientAddress(rec.walletAddress);
    setRecipientName(rec.name);
    setCurrencyCode(rec.currencyCode as any);
  };

  const handleStep1Next = () => {
    setErrorMsg(null);
    if (!recipientAddress || !validateEvmAddress(recipientAddress)) {
      setErrorMsg('Please enter a valid EVM Wallet Address (0x...).');
      return;
    }
    setStep(2);
  };

  const handleStep2Next = () => {
    setErrorMsg(null);
    if (!amountUsdc || amountUsdc <= 0) {
      setErrorMsg('Please enter a valid USDC amount greater than 0.');
      return;
    }

    const currentBal = parseFloat(wallet.usdcBalance);
    if (amountUsdc > currentBal) {
      setErrorMsg(`Insufficient USDC balance (${wallet.usdcBalance} USDC available). Use Faucet to get test USDC!`);
      return;
    }

    setStep(3);
  };

  const handleConfirmTransfer = async () => {
    setStep(4);
    setErrorMsg(null);

    try {
      const tx = await sendUsdcRemittance({
        toAddress: recipientAddress,
        receiverName: recipientName || 'Family Member',
        amountUsdc,
        exchangeRate: activeRate.rate,
        currencyCode,
        note,
        onProgress: (statusMsg) => setMiningStatus(statusMsg),
      });

      setCompletedTx(tx);
      setStep(5);
    } catch (err: any) {
      setErrorMsg(err.message || 'Transaction failed. Please try again.');
      setStep(3);
    }
  };

  const handleCopyHash = () => {
    if (completedTx) {
      navigator.clipboard.writeText(completedTx.txHash);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    }
  };

  const handleResetAndClose = () => {
    setStep(1);
    setCompletedTx(null);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-white">
          <div className="flex items-center space-x-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Send className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Send Money Overseas</h3>
              <p className="text-[11px] text-slate-500">Polygon Amoy Low-Cost Remittance</p>
            </div>
          </div>

          {step !== 4 && (
            <button
              onClick={handleResetAndClose}
              className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Wizard Steps Indicator Bar */}
        {step <= 3 && (
          <div className="flex items-center justify-between px-6 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold">
            <span className={step === 1 ? 'text-blue-600 font-bold' : 'text-slate-500'}>
              1. Recipient
            </span>
            <span className="text-slate-400">→</span>
            <span className={step === 2 ? 'text-blue-600 font-bold' : 'text-slate-500'}>
              2. Amount
            </span>
            <span className="text-slate-400">→</span>
            <span className={step === 3 ? 'text-blue-600 font-bold' : 'text-slate-500'}>
              3. Review & Lock
            </span>
          </div>
        )}

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          
          {errorMsg && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 shrink-0" />
              <div className="space-y-1">
                <span>{errorMsg}</span>
                {errorMsg.includes('Insufficient USDC') && (
                  <div>
                    <button
                      onClick={async () => {
                        await requestFaucet(200);
                        setErrorMsg(null);
                      }}
                      className="text-xs font-bold text-blue-600 underline hover:text-blue-700"
                    >
                      + Request 200 USDC from Faucet
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 1: RECIPIENT SELECTION */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  Receiver Wallet Address (0x...)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
                  value={recipientAddress}
                  onChange={(e) => {
                    setRecipientAddress(e.target.value);
                    const matched = SAMPLE_RECIPIENTS.find(
                      (r) => r.walletAddress.toLowerCase() === e.target.value.toLowerCase()
                    );
                    if (matched) {
                      setRecipientName(matched.name);
                      setCurrencyCode(matched.currencyCode as any);
                    }
                  }}
                  className="w-full rounded-xl bg-white border border-slate-300 p-3 text-xs font-mono text-slate-900 focus:outline-none focus:border-blue-600 shadow-xs"
                />
                <p className="text-[11px] text-slate-500">
                  Must be a valid EVM address on Polygon network.
                </p>
              </div>

              {/* Recipient Name optional */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Recipient Name (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Rajesh Kumar (Brother)"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full rounded-xl bg-white border border-slate-300 p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-600 shadow-xs"
                />
              </div>

              {/* Saved Contacts Quick Pick */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-semibold text-slate-600">Or Select Saved Family Member:</label>
                <div className="grid grid-cols-1 gap-2">
                  {SAMPLE_RECIPIENTS.map((rec) => (
                    <button
                      key={rec.id}
                      onClick={() => handleSelectContact(rec)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                        recipientAddress.toLowerCase() === rec.walletAddress.toLowerCase()
                          ? 'border-blue-600 bg-blue-50/80 shadow-xs'
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <span className="text-lg">{rec.flag}</span>
                        <div>
                          <div className="text-xs font-bold text-slate-900">{rec.name}</div>
                          <div className="text-[10px] font-mono text-slate-500">
                            {rec.walletAddress.slice(0, 10)}...{rec.walletAddress.slice(-6)}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-blue-700">{rec.currencyCode}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleStep1Next}
                className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 shadow-sm"
              >
                <span>Continue to Amount</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* STEP 2: AMOUNT & CONVERSION */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Sending To: <strong className="text-slate-900">{recipientName || recipientAddress.slice(0, 8)}...</strong></span>
                <button
                  onClick={() => setStep(1)}
                  className="text-blue-600 font-bold hover:underline"
                >
                  Edit
                </button>
              </div>

              {/* Amount Input */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-slate-700">Amount in USDC</label>
                  <span className="text-slate-500 font-mono">Available: {wallet.usdcBalance} USDC</span>
                </div>
                <div className="relative rounded-xl bg-white border border-slate-300 p-3 flex items-center justify-between focus-within:border-blue-600 shadow-xs">
                  <input
                    type="number"
                    value={amountUsdc}
                    onChange={(e) => setAmountUsdc(Number(e.target.value))}
                    className="bg-transparent text-xl font-black text-slate-900 focus:outline-none w-full"
                  />
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                    USDC
                  </span>
                </div>
              </div>

              {/* Destination Currency Selector */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-slate-700">Select Payout Currency ({Object.keys(forexRates).length} Supported)</label>
                  <span className="text-[10px] text-slate-500 font-mono">1 USD = ₹{inrRatePerUsd} INR</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[180px] overflow-y-auto pr-1">
                  {(Object.keys(forexRates) as Array<keyof typeof forexRates>).map((code) => {
                    const r = forexRates[code];
                    const isSelected = currencyCode === code;
                    return (
                      <button
                        key={code}
                        onClick={() => setCurrencyCode(code)}
                        className={`p-2 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold shadow-xs'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-base">{r.flag}</span>
                          <span className="font-mono font-bold text-[10px] text-slate-500">{code}</span>
                        </div>
                        <div className="text-[11px] font-bold text-slate-900 truncate mt-0.5">
                          {r.country}
                        </div>
                        <div className="text-[10px] text-blue-700 font-semibold font-mono">
                          1 USDC = {r.symbol}{r.rate.toLocaleString()}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Local Payout Box & INR Value */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                <div className="flex justify-between items-center text-xs text-slate-600">
                  <span>Receiver Local Payout ({activeRate.country})</span>
                  <span className="font-bold text-blue-700">{activeRate.flag} {currencyCode}</span>
                </div>
                <div className="text-2xl font-black text-emerald-700">
                  {activeRate.symbol} {localPayout.toLocaleString()} {currencyCode}
                </div>
                <div className="flex items-center justify-between text-xs text-slate-700 pt-2 border-t border-slate-200">
                  <span className="flex items-center space-x-1 font-semibold text-slate-600">
                    <IndianRupee className="h-3.5 w-3.5 text-amber-600" />
                    <span>Equivalent Value in INR:</span>
                  </span>
                  <strong className="font-bold text-slate-900">₹{inrEquivalent.toLocaleString()} INR</strong>
                </div>
              </div>

              {/* Note */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Remittance Note</label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-xl bg-white border border-slate-300 p-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600 shadow-xs"
                />
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50"
                >
                  Back
                </button>
                <button
                  onClick={handleStep2Next}
                  className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 shadow-sm"
                >
                  <span>Preview & Lock Rate</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PREVIEW & CONFIRM */}
          {step === 3 && (
            <div className="space-y-4">
              
              {/* Rate Lock Timer */}
              <div className="flex items-center justify-between rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs text-amber-900">
                <div className="flex items-center space-x-1.5 font-bold">
                  <Clock className="h-4 w-4 text-amber-600" />
                  <span>Exchange Rate Locked</span>
                </div>
                <span className="font-mono font-bold text-amber-700">{rateTimer}s remaining</span>
              </div>

              {/* Full Transaction Breakdown */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3 text-xs">
                <div className="flex justify-between items-center text-slate-600">
                  <span>Recipient:</span>
                  <span className="font-mono font-bold text-slate-900">
                    {recipientName ? `${recipientName} (` : ''}
                    {recipientAddress.slice(0, 6)}...{recipientAddress.slice(-4)}
                    {recipientName ? ')' : ''}
                  </span>
                </div>

                <div className="flex justify-between items-center text-slate-600">
                  <span>Transfer Amount:</span>
                  <span className="font-bold text-slate-900">${amountUsdc.toFixed(2)} USDC</span>
                </div>

                <div className="flex justify-between items-center text-slate-600">
                  <span>Guaranteed FX Rate:</span>
                  <span className="font-bold text-slate-900">
                    1 USDC = {activeRate.symbol}{activeRate.rate} {currencyCode}
                  </span>
                </div>

                <div className="flex justify-between items-center text-slate-600">
                  <span>Polygon Amoy Network Gas:</span>
                  <span className="font-bold text-blue-700">~$0.0015 USD</span>
                </div>

                <div className="flex justify-between items-center text-slate-600">
                  <span>RemitFair Platform Fee:</span>
                  <span className="font-bold text-emerald-700">$0.00 (Free)</span>
                </div>

                <div className="border-t border-slate-200 pt-3 flex justify-between items-center font-bold">
                  <span className="text-slate-700">Receiver Payout:</span>
                  <span className="text-base text-emerald-700">
                    {activeRate.symbol} {localPayout.toLocaleString()} {currencyCode}
                  </span>
                </div>
              </div>

              {/* Traditional Bank Savings Comparison */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 space-y-1 text-xs">
                <div className="flex justify-between items-center text-emerald-900 font-bold">
                  <span>Bank Wire Fee Saved:</span>
                  <span>+${savings.savedAmount} Saved</span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Instead of paying $28.50 in bank fees, Polygon settles in seconds for under $0.01.
                </p>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50"
                >
                  Back
                </button>
                <button
                  onClick={handleConfirmTransfer}
                  className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 shadow-md shadow-blue-600/10"
                >
                  <Send className="h-4 w-4" />
                  <span>Confirm & Send USDC</span>
                </button>
              </div>

            </div>
          )}

          {/* STEP 4: MINING / BLOCKCHAIN EXECUTION */}
          {step === 4 && (
            <div className="py-8 text-center space-y-6">
              <div className="relative mx-auto h-20 w-20 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-blue-200 animate-ping" />
                <div className="h-16 w-16 rounded-full border-4 border-blue-600 border-t-transparent animate-spin" />
                <Zap className="h-8 w-8 text-blue-600 absolute" />
              </div>

              <div className="space-y-2">
                <h4 className="text-base font-bold text-slate-900">Broadcasting to Polygon Amoy</h4>
                <p className="text-xs text-blue-700 font-mono animate-pulse">{miningStatus}</p>
              </div>

              <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
                Your transaction is being mined by Polygon validators and recorded immutably on the testnet ledger.
              </p>
            </div>
          )}

          {/* STEP 5: SUCCESS SCREEN */}
          {step === 5 && completedTx && (
            <div className="space-y-5 text-center py-2">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
                <CheckCircle2 className="h-10 w-10 text-emerald-600" />
              </div>

              <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-900">Remittance Successful!</h3>
                <p className="text-xs text-slate-600">
                  {amountUsdc} USDC successfully sent on Polygon Amoy.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-left text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Amount Sent:</span>
                  <span className="font-bold text-slate-900">${completedTx.amountUsdc} USDC</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Local Payout:</span>
                  <span className="font-bold text-emerald-700">
                    {activeRate.symbol} {completedTx.amountLocal.toLocaleString()} {completedTx.currencyCode}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Block Number:</span>
                  <span className="font-mono text-blue-700">#{completedTx.blockNumber}</span>
                </div>
                <div className="space-y-1 pt-2 border-t border-slate-200">
                  <div className="text-[11px] text-slate-500">Transaction Hash:</div>
                  <div className="flex items-center justify-between rounded-lg bg-white p-2 border border-slate-200">
                    <span className="font-mono text-[11px] text-slate-800 truncate mr-2">
                      {completedTx.txHash}
                    </span>
                    <button
                      onClick={handleCopyHash}
                      className="p-1 text-slate-400 hover:text-slate-800"
                    >
                      {copiedHash ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://amoy.polygonscan.com/tx/${completedTx.txHash}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center space-x-1.5 py-3 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 font-bold text-xs hover:bg-blue-100"
                >
                  <span>View on PolygonScan</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  onClick={handleResetAndClose}
                  className="flex-1 py-3 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800"
                >
                  Done
                </button>
              </div>

            </div>
          )}

        </div>

      </motion.div>
    </div>
  );
};
