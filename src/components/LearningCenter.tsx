import React, { useState } from 'react';
import {
  BookOpen,
  Code2,
  Database,
  Layers,
  Zap,
  Check,
  Copy,
  ExternalLink,
  ShieldCheck,
  Cpu,
  Globe,
  Terminal,
} from 'lucide-react';
import { SUPABASE_SQL_SCHEMA } from '../lib/supabase';

export const LearningCenter: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'theory' | 'code' | 'schema' | 'folder'>('theory');
  const [copiedSql, setCopiedSql] = useState(false);

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <div className="space-y-6 py-6">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center space-x-2">
          <BookOpen className="h-6 w-6 text-blue-600" />
          <h1 className="text-2xl font-bold text-slate-900">Blockchain Remittance Guide</h1>
        </div>
        <p className="text-xs text-slate-600 mt-1">
          Complete breakdown of how blockchain, USDC stablecoins, and Polygon enable zero-markup transfers.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('theory')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'theory'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 bg-slate-100'
          }`}
        >
          <Globe className="h-4 w-4" />
          <span>1. Core Concepts</span>
        </button>

        <button
          onClick={() => setActiveTab('code')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'code'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 bg-slate-100'
          }`}
        >
          <Code2 className="h-4 w-4" />
          <span>2. Smart Contract Integration</span>
        </button>

        <button
          onClick={() => setActiveTab('folder')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'folder'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 bg-slate-100'
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>3. Architecture</span>
        </button>

        <button
          onClick={() => setActiveTab('schema')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'schema'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 bg-slate-100'
          }`}
        >
          <Database className="h-4 w-4" />
          <span>4. SQL Schema</span>
        </button>
      </div>

      {/* TAB 1: THEORY */}
      {activeTab === 'theory' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
              <div className="flex items-center space-x-2 text-blue-700 font-bold text-sm">
                <Zap className="h-4 w-4 text-blue-600" />
                <span>What is USDC Stablecoin?</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                USDC (USD Coin) is a fully backed digital dollar stablecoin created by Circle. Unlike volatile cryptocurrencies, 1 USDC is always redeemable 1:1 for $1.00 USD. This guarantees migrant workers that their hard-earned money will not fluctuate in value during transfer.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
              <div className="flex items-center space-x-2 text-purple-800 font-bold text-sm">
                <Cpu className="h-4 w-4 text-purple-600" />
                <span>Why Polygon Amoy Testnet?</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Polygon Amoy is an EVM-compatible Proof-of-Stake network. While traditional bank wire transfers charge $25–$45, Polygon processes transactions in 2–3 seconds for less than a tenth of a cent (~$0.001 in MATIC gas).
              </p>
            </div>

          </div>

          {/* How Web3 Wallet Signing Works */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
            <h3 className="text-base font-bold text-slate-900">How Web3 Signatures Work</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">1. Local Device Key Signing</div>
                <p className="text-slate-600 leading-relaxed">
                  Your cryptographic keys remain securely stored in your wallet. MetaMask or web3 providers sign payment authorizations locally.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">2. Smart Contract Execution</div>
                <p className="text-slate-600 leading-relaxed">
                  Ethers.js encodes the standard `transfer(address, uint256)` token call and submits it directly to Polygon nodes.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900">3. On-Chain Ledger Audit</div>
                <p className="text-slate-600 leading-relaxed">
                  Polygon block validators verify the signature, deduct gas, update wallet balances, and write immutable audit logs.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CODE EXPLANATION */}
      {activeTab === 'code' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <Terminal className="h-4 w-4 text-blue-600" />
              <span>USDC Smart Contract Interaction via ethers.js</span>
            </h3>
            
            <pre className="rounded-xl bg-slate-900 p-4 text-xs font-mono text-cyan-300 overflow-x-auto border border-slate-800 leading-relaxed">
{`// 1. Connect Browser Provider
import { BrowserProvider, Contract, parseUnits } from 'ethers';

const provider = new BrowserProvider(window.ethereum);
const signer = await provider.getSigner();

// 2. Instantiate USDC Contract on Polygon Amoy
const usdcContract = new Contract(USDC_ADDRESS, ERC20_ABI, signer);

// 3. Convert Amount (USDC uses 6 decimal precision)
const amountWei = parseUnits("100.00", 6);

// 4. Send Transfer Transaction
const tx = await usdcContract.transfer("0xReceiverAddress...", amountWei);

// 5. Wait for 1 Block Confirmation
const receipt = await tx.wait(1);
console.log("Mined Tx Hash:", receipt.hash);`}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 3: FOLDER STRUCTURE */}
      {activeTab === 'folder' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900">Project Directory Architecture</h3>
          <ul className="space-y-2 text-xs font-mono text-slate-700">
            <li className="flex items-center space-x-2">
              <span className="text-blue-600 font-bold">/server.ts</span>
              <span className="text-slate-500">- Express backend serving live Forex rates & transactions</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-blue-600 font-bold">/src/config/blockchain.ts</span>
              <span className="text-slate-500">- Polygon Amoy RPC, USDC Contract address & ERC-20 ABI</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-blue-600 font-bold">/src/lib/ethers.ts</span>
              <span className="text-slate-500">- MetaMask connection, network switching & transfer calls</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-blue-600 font-bold">/src/lib/supabase.ts</span>
              <span className="text-slate-500">- Database client & local persistent transaction store</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-blue-600 font-bold">/src/context/WalletContext.tsx</span>
              <span className="text-slate-500">- Global Web3 state provider (Sandbox + MetaMask)</span>
            </li>
          </ul>
        </div>
      )}

      {/* TAB 4: SQL SCHEMA */}
      {activeTab === 'schema' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-600">
              Run this SQL script inside your database manager or SQL Editor to provision tables with Row Level Security.
            </p>
            <button
              onClick={handleCopySql}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 transition-all shadow-xs"
            >
              {copiedSql ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedSql ? 'Copied SQL!' : 'Copy SQL Schema'}</span>
            </button>
          </div>

          <pre className="rounded-2xl bg-slate-900 p-5 text-xs font-mono text-emerald-400 overflow-x-auto border border-slate-800 leading-relaxed shadow-sm">
            {SUPABASE_SQL_SCHEMA}
          </pre>
        </div>
      )}

    </div>
  );
};
