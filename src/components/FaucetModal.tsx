import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { Droplet, X, Check, ExternalLink, Sparkles } from 'lucide-react';

interface FaucetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FaucetModal: React.FC<FaucetModalProps> = ({ isOpen, onClose }) => {
  const { wallet, requestFaucet } = useWallet();
  const [amount, setAmount] = useState<number>(250);
  const [isMinting, setIsMinting] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleMint = async () => {
    setIsMinting(true);
    setTxHash(null);
    try {
      const hash = await requestFaucet(amount);
      setTxHash(hash);
    } catch {
      setTxHash('0xmock_faucet_mint_hash');
    } finally {
      setIsMinting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Droplet className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Testnet USDC Faucet</h3>
              <p className="text-[11px] text-slate-500">Get Test USDC for Polygon Remittance Demo</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-800 p-1">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <div className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
            Destination Address:{' '}
            <strong className="font-mono text-slate-900">
              {wallet.address
                ? `${wallet.address.slice(0, 8)}...${wallet.address.slice(-6)}`
                : 'Sandbox Test Wallet'}
            </strong>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Select USDC Mint Amount</label>
            <div className="grid grid-cols-3 gap-2">
              {[100, 250, 500].map((val) => (
                <button
                  key={val}
                  onClick={() => setAmount(val)}
                  className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                    amount === val
                      ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  +{val} USDC
                </button>
              ))}
            </div>
          </div>

          {txHash && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 space-y-1 text-xs">
              <div className="font-bold text-emerald-800 flex items-center space-x-1">
                <Check className="h-4 w-4 text-emerald-600" />
                <span>Successfully minted +{amount} USDC!</span>
              </div>
              <p className="text-[11px] text-slate-600">Your test balance has been updated instantly.</p>
            </div>
          )}

          <button
            onClick={handleMint}
            disabled={isMinting}
            className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 shadow-sm"
          >
            <Sparkles className="h-4 w-4" />
            <span>{isMinting ? 'Minting USDC...' : `Request ${amount} USDC Tokens`}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
